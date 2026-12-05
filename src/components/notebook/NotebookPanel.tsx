/**
 * Top-level UI for the Notebook tab.
 *
 * Layout:
 *
 *   ┌───────────────────────────────────────────────────────┐
 *   │ Tabs row   │ Notebook A │ Notebook B │ Notebook C │ + │
 *   ├───────────────────────────────────────────────────────┤
 *   │ Toolbar (Run / Run-all / Restart / + / Open / Save)   │
 *   ├───────────────────────────────────────────────────────┤
 *   │ Cell 1                                                │
 *   │ Cell 2                                                │
 *   │ …                                                     │
 *   └───────────────────────────────────────────────────────┘
 *
 * Multi-notebook semantics (Phase 3 MVP):
 *   * Each open notebook keeps its own in-memory model (cells, outputs,
 *     execution counts).
 *   * **All notebooks share a single kernel** (Pyodide worker). Variables
 *     defined in one notebook are visible in another. This is intentional
 *     for the MVP — per-notebook kernel isolation can come later.
 *   * Autosave to IndexedDB on every model change (debounced 600 ms).
 *   * Open/Save .ipynb buttons read/write nbformat v4.5.
 */

import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  forwardRef,
} from "react";
import type { RuntimeApi } from "../../runtime/runtime";
import {
  panelNotebookRuntime,
  type NotebookRuntime,
} from "../../notebook/NotebookRuntime";
import {
  emptyCodeCell,
  emptyMarkdownCell,
  emptyNotebook,
  type CellModel,
  type CellOutput,
  type NotebookModel,
} from "../../notebook/types";
import {
  jsonStringToNotebook,
  notebookToJsonString,
} from "../../notebook/nbformat";
import {
  buildQuickstartNotebook,
  buildNotebookFromTemplate,
  NOTEBOOK_TEMPLATES,
} from "../../notebook/templates";
import { notebookToMacro } from "../../notebook/notebookToMacro";
import { macroToNotebook } from "../../macros/macroToNotebook";
import {
  clearRecent,
  getRecent,
  listRecent,
  onRecentChange,
  recordRecent,
  removeRecent,
  type RecentEntry,
} from "../../storage/recentStore";
import { Cell } from "./Cell";
import { useConfirm, useMessage } from "../ConfirmDialog";
import { useToast } from "../Toast";
import { t } from "../../i18n/translate";
import { useWorkspace } from "../../runtime/WorkspaceContext";
import {
  acceptFromExtensions,
  saveBytesToFile,
  type SaveFileResult,
} from "../../utils/saveFile";

interface NotebookPanelProps {
  runtime: RuntimeApi;
  /** Kernel to use: successive mounts of the panel share it while the
   *  generation is the same (default 0, see :func:`panelNotebookRuntime`). */
  kernelGeneration?: number;
  theme: "light" | "dark";
  onSetCurrentPanel: (panel: string) => void;
  getSelection: () => string[];
  getCurrentPanel: () => string;
  selectObjects: (ids: string[], panel: string | null) => void;
  onModelChanged: (panel: string | null) => void;
  /**
   * Convert the current notebook to a DataLab macro and open it in
   * the Macro panel. The host wires this to
   * :meth:`MacroPanelHandle.importMacro`.
   */
  onConvertToMacro?: (title: string, code: string) => void;
  /**
   * Notify the host whenever the number of open notebooks changes,
   * so global state (e.g. the "Save HDF5 workspace…" enabled
   * predicate) can react. Fires once on mount with the initial count.
   */
  onCountChanged?: (count: number) => void;
  /** Current placement of this panel (``"tab"`` ⇒ central tab,
   *  ``"floating"`` ⇒ right-side overlay).  Optional; when omitted
   *  the placement toggle button is hidden. */
  placement?: "tab" | "floating";
  /** Toggle the placement.  When omitted, no toggle button is
   *  rendered. */
  onTogglePlacement?: () => void;
  /** The panel is shown (central tab or floating overlay): the kernel is
   *  started when it is first shown, not at load time. */
  active?: boolean;
}

/**
 * Imperative handle exposed by :class:`NotebookPanel` so external
 * UI (the application menu bar) can trigger File-menu actions without
 * the panel needing to be visible.
 */
export interface NotebookPanelHandle {
  newNotebook: () => void;
  newFromQuickstart: () => void;
  /**
   * Open a fresh notebook built from a bundled template, looked up
   * by its id in :const:`NOTEBOOK_TEMPLATES`. Unknown ids are
   * ignored (the call becomes a no-op).
   */
  newFromTemplate: (id: string) => void;
  openFromDisk: () => void;
  saveActiveAsIpynb: () => void;
  renameActive: () => void;
  hasActiveNotebook: () => boolean;
  /** Open *(title, source)* (a DataLab macro) as a fresh notebook. */
  importMacroAsNotebook: (title: string, source: string) => void;
}

const LS_OPEN_NB_IDS = "datalab-web.notebooks.openIds";
const LS_ACTIVE_NB_ID = "datalab-web.notebooks.activeId";
const AUTOSAVE_DELAY_MS = 600;

/**
 * Save *nb* as ``<safeName>.ipynb``. Uses the native "Save as…" picker
 * when available, otherwise downloads to the browser's Downloads folder.
 * Returns the {@link SaveFileResult} so the caller can toast on the
 * download-fallback path.
 */
function saveNotebookAsIpynb(nb: NotebookModel): Promise<SaveFileResult> {
  const text = notebookToJsonString(nb);
  const bytes = new TextEncoder().encode(text);
  const safe = nb.name.replace(/[^-A-Za-z0-9_.() ]+/g, "_") || "notebook";
  return saveBytesToFile(
    bytes,
    `${safe}.ipynb`,
    [
      acceptFromExtensions(
        t("Jupyter notebooks"),
        ["ipynb"],
        "application/x-ipynb+json",
      ),
    ],
    "application/x-ipynb+json;charset=utf-8",
  );
}

export const NotebookPanel = forwardRef<
  NotebookPanelHandle,
  NotebookPanelProps
>(function NotebookPanel(
  {
    runtime,
    kernelGeneration = 0,
    theme,
    onSetCurrentPanel,
    getSelection,
    getCurrentPanel,
    selectObjects,
    onModelChanged,
    onConvertToMacro,
    onCountChanged,
    placement,
    onTogglePlacement,
    active = false,
  },
  ref,
) {
  const confirm = useConfirm();
  const notify = useMessage();
  const pushToast = useToast();
  const { markDirty } = useWorkspace();
  // -- Open notebooks (in-memory) --------------------------------------
  const [notebooks, setNotebooks] = useState<NotebookModel[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeCellId, setActiveCellId] = useState<string | null>(null);
  const [kernelStatus, setKernelStatus] = useState<
    "idle" | "loading" | "running" | "stopping"
  >("idle");
  const [storedList, setStoredList] = useState<RecentEntry[]>([]);
  const [openMenuFor, setOpenMenuFor] = useState<string | null>(null);
  const [newMenuAnchor, setNewMenuAnchor] = useState<{
    left: number;
    top: number;
  } | null>(null);
  // When non-null, the matching tab title is shown as an inline
  // editable input. We use this instead of ``window.prompt`` because
  // the latter is blocked by some embedded browsers (notably VS Code's
  // Simple Browser webview).
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameDraft, setRenameDraft] = useState("");
  // True once the async restore-from-IndexedDB has settled. We must
  // *not* write the open-tabs / active-id to localStorage before that,
  // otherwise the very first render (with empty ``notebooks``) would
  // clobber the persisted state we are about to read back.
  const [restored, setRestored] = useState(false);

  const notebooksRef = useRef(notebooks);
  notebooksRef.current = notebooks;

  // Notify host when the count changes so it can drive workspace-level
  // gating (e.g. enabling "Save HDF5 workspace…" for notebook-only
  // workspaces).
  useEffect(() => {
    onCountChanged?.(notebooks.length);
  }, [notebooks.length, onCountChanged]);

  // Keep the latest host callbacks in a ref so the NotebookRuntime
  // (created once and reused across renders) always reaches *fresh*
  // closures. Capturing them directly at creation time froze the
  // first-render values: when a "Run all" switched panels mid-run
  // (signal → image via ``set_current_panel`` / ``add_image`` / a
  // cross-kind ``calc``), the stale ``onSetCurrentPanel`` /
  // ``selectObjects`` left the host in an inconsistent state where
  // ``treeKind`` was "image" while ``currentId`` still pointed at a 1-D
  // signal — the central viewer then called ``get_image_data`` on it,
  // raising ``IndexError: tuple index out of range`` on the Python side.
  const callbacksRef = useRef({
    getSelection,
    getCurrentPanel,
    onSetCurrentPanel,
    selectObjects,
    onModelChanged,
  });
  callbacksRef.current = {
    getSelection,
    getCurrentPanel,
    onSetCurrentPanel,
    selectObjects,
    onModelChanged,
  };

  // -- One NotebookRuntime instance shared across notebooks ------------
  // Shared with the previous mounts of the panel (same generation):
  // remounting it (e.g. HDF5 import) keeps the kernel, and a new
  // generation (workspace replaced) terminates the previous kernel.
  const ntbRuntimeRef = useRef<NotebookRuntime | null>(null);
  const getNbRuntime = useCallback((): NotebookRuntime => {
    if (!ntbRuntimeRef.current) {
      const r = panelNotebookRuntime(runtime, kernelGeneration);
      r.externalCallbacks = {
        getSelection: () => callbacksRef.current.getSelection(),
        getCurrentPanel: () => callbacksRef.current.getCurrentPanel(),
        setCurrentPanel: (panel) =>
          callbacksRef.current.onSetCurrentPanel(panel),
        selectObjects: (ids, panel) =>
          callbacksRef.current.selectObjects(ids, panel),
        onModelChanged: (panel) => callbacksRef.current.onModelChanged(panel),
        callMethod: async () => {
          throw new Error("call_method bridge not wired in notebook MVP");
        },
      };
      ntbRuntimeRef.current = r;
    }
    return ntbRuntimeRef.current;
  }, [runtime, kernelGeneration]);

  // Restore last-open notebooks on first mount.
  // Guarded with a ref so React 18 StrictMode (which runs effects twice
  // in dev) doesn't race two async restores against each other and
  // accidentally spawn a fresh empty notebook that wins the setState.
  const initStartedRef = useRef(false);
  const activeRef = useRef(true);
  useEffect(() => {
    activeRef.current = true;
    if (initStartedRef.current) {
      return () => {
        activeRef.current = false;
      };
    }
    initStartedRef.current = true;

    void (async () => {
      // Initial hydration must not flag the workspace as dirty:
      // seeding a Quickstart notebook on first boot or restoring
      // open tabs from the IndexedDB cache are not user edits.
      // The single mutating call below uses ``{ silent: true }``.
      // Workspace notebooks live in the Python ``_NOTEBOOKS`` store
      // (and are serialised to the workspace HDF5). IndexedDB is only
      // a roll-over cache surfaced through the "Recent…" menu.
      const recent = await listRecent("notebook").catch(() => []);
      if (!activeRef.current) return;
      setStoredList(recent);

      const metas = await runtime.listNotebooks().catch(() => []);
      if (!activeRef.current) return;
      const restoredNbs: NotebookModel[] = [];
      for (const meta of metas) {
        try {
          const rec = await runtime.getNotebook(meta.id);
          if (!activeRef.current) return;
          let nb: NotebookModel;
          if (rec.content && rec.content.length > 0) {
            nb = jsonStringToNotebook(rec.content, rec.title);
          } else {
            nb = emptyNotebook(rec.title);
          }
          // Force the Python id so saves round-trip without dupes.
          nb.id = rec.id;
          nb.name = rec.title;
          restoredNbs.push(nb);
        } catch (err) {
          console.error("Failed to load notebook", meta, err);
        }
      }

      const openIdsRaw = localStorage.getItem(LS_OPEN_NB_IDS);
      const activeIdRaw = localStorage.getItem(LS_ACTIVE_NB_ID);
      let wantedOpen: string[];
      try {
        wantedOpen = openIdsRaw ? (JSON.parse(openIdsRaw) as string[]) : [];
      } catch {
        wantedOpen = [];
      }
      // Filter to ids we actually loaded; fall back to "all" if the
      // session record is empty/stale.
      const idSet = new Set(restoredNbs.map((n) => n.id));
      const openIds = wantedOpen.filter((id) => idSet.has(id));
      const ordered =
        openIds.length > 0
          ? openIds
              .map((id) => restoredNbs.find((n) => n.id === id))
              .filter((n): n is NotebookModel => Boolean(n))
          : restoredNbs;

      if (ordered.length === 0) {
        // Empty workspace — open one blank notebook (or the bundled
        // Quickstart on first boot) and persist it eagerly so the
        // workspace HDF5 reflects the open tab.
        const isFirstBoot =
          metas.length === 0 && openIdsRaw === null && recent.length === 0;
        let nb: NotebookModel;
        if (isFirstBoot) {
          try {
            nb = buildQuickstartNotebook();
          } catch (err) {
            console.error("Failed to load quickstart template:", err);
            nb = emptyNotebook();
          }
        } else {
          nb = emptyNotebook();
        }
        try {
          const rec = await runtime.createNotebook(
            nb.name,
            notebookToJsonString(nb),
            { silent: true },
          );
          if (!activeRef.current) return;
          nb.id = rec.id;
          // Note: we deliberately do NOT seed the Recent… cache here.
          // Pristine, untouched notebooks must not surface in browser
          // storage (see ``notebook_bugfixes`` Bug 1 contract). The
          // autosave path below will record the entry as soon as the
          // user types something or runs a cell.
        } catch (err) {
          console.error("Failed to create initial notebook:", err);
        }
        ordered.push(nb);
      }

      setNotebooks(ordered);
      const wantedActive = ordered.find((n) => n.id === activeIdRaw);
      const initialActive = wantedActive ?? ordered[0];
      setActiveId(initialActive.id);
      setActiveCellId(initialActive.cells[0]?.id ?? null);
      const stored = await listRecent("notebook").catch(() => []);
      if (!activeRef.current) return;
      setStoredList(stored);
      setRestored(true);
    })();
    return () => {
      activeRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The kernel starts when the panel is first shown, so that the first
  // cell runs fast, and not at load time: each kernel is a Pyodide
  // instance (hundreds of MB), which matters on phones. A cell run from
  // elsewhere starts it on demand.
  useEffect(() => {
    if (!active) return;
    const r = getNbRuntime();
    const preload = r.preload();
    // ``preload`` marks a starting kernel as loading synchronously.
    setKernelStatus(r.getStatus());
    preload
      .then(() => setKernelStatus(r.getStatus()))
      .catch((err) => {
        console.error("Notebook kernel preload failed:", err);
        setKernelStatus(r.getStatus());
      });
  }, [active, getNbRuntime]);

  // Keep "Recent… (n)" exact whenever the cache changes, whoever changed
  // it (e.g. an entry recorded or evicted after the list was read).
  useEffect(() => {
    let cancelled = false;
    const unsubscribe = onRecentChange((kind) => {
      if (kind !== "notebook") return;
      listRecent("notebook")
        .then((entries) => {
          if (!cancelled) setStoredList(entries);
        })
        .catch(() => undefined);
    });
    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  // Persist open-tabs / active id to localStorage. Skip writes until
  // the async restore has finished; otherwise the empty initial state
  // would clobber the very keys we just read.
  useEffect(() => {
    if (!restored) return;
    localStorage.setItem(
      LS_OPEN_NB_IDS,
      JSON.stringify(notebooks.map((n) => n.id)),
    );
  }, [notebooks, restored]);
  useEffect(() => {
    if (!restored) return;
    if (activeId) localStorage.setItem(LS_ACTIVE_NB_ID, activeId);
  }, [activeId, restored]);

  // -- Active notebook ------------------------------------------------
  const activeNotebook = useMemo(
    () => notebooks.find((n) => n.id === activeId) ?? null,
    [notebooks, activeId],
  );

  // -- Autosave (debounced per notebook) -----------------------------
  // A notebook counts as "touched" once the user typed something or
  // ran a cell. We don't bother re-saving pristine empties.
  const isNotebookTouched = useCallback((nb: NotebookModel): boolean => {
    if (nb.cells.length > 1) return true;
    return nb.cells.some(
      (c) =>
        c.source.trim().length > 0 ||
        c.outputs.length > 0 ||
        c.execCount != null,
    );
  }, []);
  const saveTimers = useRef<Map<string, number>>(new Map());
  useEffect(() => {
    const timers = saveTimers.current;
    return () => {
      for (const timer of timers.values()) window.clearTimeout(timer);
      timers.clear();
    };
  }, []);
  const scheduleSave = useCallback(
    (nb: NotebookModel) => {
      if (!isNotebookTouched(nb)) return;
      const prev = saveTimers.current.get(nb.id);
      if (prev) window.clearTimeout(prev);
      const handle = window.setTimeout(() => {
        saveTimers.current.delete(nb.id);
        const json = notebookToJsonString(nb);
        void runtime
          .setNotebookContent(nb.id, json)
          .then(() =>
            recordRecent("notebook", {
              id: nb.id,
              title: nb.name,
              content: json,
            }),
          )
          .then(() => listRecent("notebook"))
          .then(setStoredList)
          .catch((err) => console.error("Notebook autosave failed:", err));
      }, AUTOSAVE_DELAY_MS);
      saveTimers.current.set(nb.id, handle);
    },
    [isNotebookTouched, runtime],
  );

  // -- Mutation helpers ----------------------------------------------
  const updateActiveNotebook = useCallback(
    (patch: (n: NotebookModel) => NotebookModel) => {
      if (!activeRef.current) return;
      markDirty();
      setNotebooks((prev) =>
        prev.map((n) => {
          if (n.id !== activeId) return n;
          const next = patch(n);
          scheduleSave(next);
          return next;
        }),
      );
    },
    [activeId, scheduleSave, markDirty],
  );

  const updateCell = useCallback(
    (cellId: string, patch: (c: CellModel) => CellModel) => {
      updateActiveNotebook((nb) => ({
        ...nb,
        cells: nb.cells.map((c) => (c.id === cellId ? patch(c) : c)),
      }));
    },
    [updateActiveNotebook],
  );

  const handleCellChange = useCallback(
    (id: string, source: string) => {
      updateCell(id, (c) => ({ ...c, source }));
    },
    [updateCell],
  );

  const handleInsertBelow = useCallback(
    (afterId: string | null) => {
      const cell = emptyCodeCell();
      updateActiveNotebook((nb) => {
        const idx =
          afterId == null
            ? nb.cells.length - 1
            : nb.cells.findIndex((c) => c.id === afterId);
        const cells = nb.cells.slice();
        cells.splice(idx + 1, 0, cell);
        return { ...nb, cells };
      });
      setActiveCellId(cell.id);
    },
    [updateActiveNotebook],
  );

  const handleInsertMarkdownBelow = useCallback(
    (afterId: string | null) => {
      const cell = emptyMarkdownCell();
      updateActiveNotebook((nb) => {
        const idx =
          afterId == null
            ? nb.cells.length - 1
            : nb.cells.findIndex((c) => c.id === afterId);
        const cells = nb.cells.slice();
        cells.splice(idx + 1, 0, cell);
        return { ...nb, cells };
      });
      setActiveCellId(cell.id);
    },
    [updateActiveNotebook],
  );

  const handleDeleteCell = useCallback(
    (id: string) => {
      updateActiveNotebook((nb) => {
        const idx = nb.cells.findIndex((c) => c.id === id);
        if (idx < 0) return nb;
        const cells = nb.cells.slice();
        cells.splice(idx, 1);
        if (cells.length === 0) cells.push(emptyCodeCell());
        return { ...nb, cells };
      });
      setActiveCellId((prev) => {
        if (prev !== id) return prev;
        const nb = notebooksRef.current.find((n) => n.id === activeId);
        if (!nb) return null;
        const idx = nb.cells.findIndex((c) => c.id === id);
        const next = nb.cells[idx + 1] ?? nb.cells[idx - 1] ?? null;
        return next ? next.id : null;
      });
    },
    [updateActiveNotebook, activeId],
  );

  const handleConvert = useCallback(
    (id: string) => {
      updateActiveNotebook((nb) => ({
        ...nb,
        cells: nb.cells.map((c) =>
          c.id === id
            ? {
                ...c,
                type: c.type === "code" ? "markdown" : "code",
                outputs: [],
                execCount: null,
                status: "idle" as const,
              }
            : c,
        ),
      }));
    },
    [updateActiveNotebook],
  );

  // --------------------------------------------------------------------
  // Cell execution
  // --------------------------------------------------------------------

  const runCell = useCallback(
    async (id: string) => {
      const nb = notebooksRef.current.find((n) => n.id === activeId);
      const cell = nb?.cells.find((c) => c.id === id);
      if (!cell || cell.type !== "code") return;
      const r = getNbRuntime();
      updateCell(id, (c) => ({
        ...c,
        outputs: [],
        status: "queued",
        execCount: null,
      }));
      const appendOutput = (out: CellOutput) =>
        updateCell(id, (c) => ({ ...c, outputs: [...c.outputs, out] }));
      try {
        await r.executeCell(id, cell.source, {
          onStarted: (execCount) => {
            setKernelStatus("running");
            updateCell(id, (c) => ({ ...c, status: "running", execCount }));
          },
          onStream: (kind, text) => {
            appendOutput({ type: "stream", kind, text });
          },
          onDisplayData: (mime) => {
            appendOutput({ type: "display_data", data: mime });
          },
          onExecuteResult: (mime, execCount) => {
            appendOutput({ type: "execute_result", data: mime, execCount });
          },
          onError: (ename, evalue, traceback) => {
            appendOutput({ type: "error", ename, evalue, traceback });
          },
          onFinished: (status, execCount) => {
            updateCell(id, (c) => ({
              ...c,
              status: status === "ok" ? "ok" : "error",
              execCount: execCount || c.execCount,
            }));
            setKernelStatus(r.getStatus());
          },
        });
      } catch (err) {
        console.error("Cell execution failed:", err);
        appendOutput({
          type: "error",
          ename: "RuntimeError",
          evalue: err instanceof Error ? err.message : String(err),
          traceback: "",
        });
        updateCell(id, (c) => ({ ...c, status: "error" }));
      }
    },
    [activeId, getNbRuntime, updateCell],
  );

  const runAll = useCallback(async () => {
    const nb = notebooksRef.current.find((n) => n.id === activeId);
    if (!nb) return;
    const ids = nb.cells.filter((c) => c.type === "code").map((c) => c.id);
    for (const id of ids) {
      await runCell(id);
    }
  }, [activeId, runCell]);

  const restartKernel = useCallback(async () => {
    const ok = await confirm({
      title: t("Restart kernel?"),
      message: t(
        "Restart the notebook kernel?\n\nThe user namespace (variables defined in previous cells) will be lost. Workspace objects in the Signals and Images panels are unaffected.",
      ),
      confirmLabel: t("Restart"),
      destructive: true,
    });
    if (!ok) return;
    const r = getNbRuntime();
    await r.restart();
    setNotebooks((prev) =>
      prev.map((n) => ({
        ...n,
        cells: n.cells.map((c) => ({
          ...c,
          execCount: null,
          status: "idle",
        })),
      })),
    );
    setKernelStatus(r.getStatus());
  }, [getNbRuntime, confirm]);

  // --------------------------------------------------------------------
  // Notebook tabs (open / new / close / rename) + open from disk / store
  // --------------------------------------------------------------------

  const activateNotebook = useCallback((id: string) => {
    setActiveId(id);
    const nb = notebooksRef.current.find((n) => n.id === id);
    setActiveCellId(nb?.cells[0]?.id ?? null);
  }, []);

  const openOrFocusNotebook = useCallback(
    (nb: NotebookModel) => {
      setNotebooks((prev) => {
        if (prev.some((n) => n.id === nb.id)) return prev;
        return [...prev, nb];
      });
      activateNotebook(nb.id);
    },
    [activateNotebook],
  );

  /**
   * Persist *nb* into the Python ``_NOTEBOOKS`` store and the
   * IndexedDB recent cache, then open it. The returned id matches the
   * Python record (same id is used as ``NotebookModel.id`` so saves
   * round-trip cleanly). Falls back to opening a transient model on
   * persistence failure so the UI remains usable.
   */
  const persistAndOpen = useCallback(
    async (nb: NotebookModel): Promise<void> => {
      const json = notebookToJsonString(nb);
      try {
        const rec = await runtime.createNotebook(nb.name, json);
        nb.id = rec.id;
        nb.name = rec.title;
        await recordRecent("notebook", {
          id: rec.id,
          title: rec.title,
          content: json,
        }).catch(() => undefined);
        setStoredList(await listRecent("notebook").catch(() => []));
      } catch (err) {
        console.error("Failed to persist new notebook:", err);
      }
      openOrFocusNotebook(nb);
    },
    [runtime, openOrFocusNotebook],
  );

  const handleNew = useCallback(() => {
    void persistAndOpen(emptyNotebook());
  }, [persistAndOpen]);

  const handleNewFromQuickstart = useCallback(() => {
    void persistAndOpen(buildQuickstartNotebook());
  }, [persistAndOpen]);

  const handleNewFromTemplate = useCallback(
    (id: string) => {
      const nb = buildNotebookFromTemplate(id);
      if (nb == null) {
        console.warn(`Unknown notebook template id: ${id}`);
        return;
      }
      void persistAndOpen(nb);
    },
    [persistAndOpen],
  );

  const importMacroAsNotebook = useCallback(
    (title: string, source: string) => {
      void persistAndOpen(macroToNotebook(title, source));
    },
    [persistAndOpen],
  );

  const handleConvertToMacro = useCallback(() => {
    if (!activeNotebook || !onConvertToMacro) return;
    const { title, body } = notebookToMacro(activeNotebook);
    onConvertToMacro(title, body);
  }, [activeNotebook, onConvertToMacro]);

  /**
   * Close a notebook tab in the panel **without** deleting the
   * notebook from the workspace. The notebook stays in the Python
   * store and is still listed in the cross-workspace recent cache,
   * so the user can re-open it from "Recent…". When the last tab is
   * closed, a fresh blank notebook is spawned to keep the panel
   * non-empty. A confirmation dialog matches the macro close-tab
   * semantics.
   */
  const handleCloseTab = useCallback(
    async (id: string) => {
      const nb = notebooksRef.current.find((n) => n.id === id);
      const label = nb?.name ?? t("this notebook");
      if (
        !(await confirm({
          title: t("Close notebook"),
          message: t(
            'Close notebook "{label}"? It will stay in the workspace and the recent cache.',
            { label },
          ),
          confirmLabel: t("Close"),
        }))
      ) {
        return;
      }
      setNotebooks((prev) => {
        const next = prev.filter((n) => n.id !== id);
        if (next.length === 0) {
          // Always keep at least one notebook open. Spawn a transient
          // empty model and persist it via the runtime so its id is
          // stable across save/reload cycles.
          const blank = emptyNotebook();
          void persistAndOpen(blank);
          return [blank];
        }
        return next;
      });
      if (activeId === id) {
        setActiveId(() => {
          const list = notebooksRef.current.filter((n) => n.id !== id);
          return list[0]?.id ?? null;
        });
      }
    },
    [activeId, persistAndOpen, confirm],
  );

  const handleRenameActive = useCallback(() => {
    if (!activeNotebook) return;
    setRenameDraft(activeNotebook.name);
    setRenamingId(activeNotebook.id);
  }, [activeNotebook]);

  const commitRename = useCallback(() => {
    const id = renamingId;
    if (id == null) return;
    const trimmed = renameDraft.trim();
    setRenamingId(null);
    if (trimmed === "") return;
    setNotebooks((prev) =>
      prev.map((n) => {
        if (n.id !== id || n.name === trimmed) return n;
        const next = { ...n, name: trimmed };
        // Push the title to Python (workspace HDF5 stores the title)
        // and refresh the recent cache entry so it surfaces the new
        // name in the "Recent…" menu.
        runtime.renameNotebook(id, trimmed).catch((err) => {
          console.error("Failed to rename notebook:", err);
        });
        recordRecent("notebook", {
          id,
          title: trimmed,
          content: notebookToJsonString(next),
        })
          .then(() => listRecent("notebook"))
          .then(setStoredList)
          .catch(() => undefined);
        scheduleSave(next);
        return next;
      }),
    );
  }, [renamingId, renameDraft, runtime, scheduleSave]);

  const cancelRename = useCallback(() => {
    setRenamingId(null);
  }, []);

  // -- File: Save as .ipynb ------------------------------------------
  const handleSaveAs = useCallback(async () => {
    if (!activeNotebook) return;
    const result = await saveNotebookAsIpynb(activeNotebook);
    if (result.outcome === "downloaded") {
      pushToast({
        kind: "success",
        message: t("Saved {name} to your browser's Downloads folder.", {
          name: result.filename,
        }),
      });
    }
  }, [activeNotebook, pushToast]);

  // -- File: Open .ipynb (file picker) -------------------------------
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const handleOpenFromDisk = useCallback(() => {
    fileInputRef.current?.click();
  }, []);
  const handleFilePicked = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const input = event.target;
      const files = input.files;
      if (!files || files.length === 0) {
        input.value = "";
        return;
      }
      const file = files[0];
      let text: string;
      try {
        text = await file.text();
      } catch (err) {
        console.error("Failed to read .ipynb file:", err);
        await notify({
          kind: "error",
          title: t("Open notebook"),
          message: t("Failed to read {name}: {error}", {
            name: file.name,
            error: err instanceof Error ? err.message : String(err),
          }),
        });
        input.value = "";
        return;
      }
      try {
        const nameNoExt = file.name.replace(/\.ipynb$/i, "") || "Untitled";
        const nb = jsonStringToNotebook(text, nameNoExt);
        await persistAndOpen(nb);
      } catch (err) {
        console.error("Failed to parse .ipynb file:", err);
        await notify({
          kind: "error",
          title: t("Open notebook"),
          message: t("Failed to open {name}: {error}", {
            name: file.name,
            error: err instanceof Error ? err.message : String(err),
          }),
        });
      } finally {
        // Always reset so the user can pick the same file again later.
        input.value = "";
      }
    },
    [persistAndOpen, notify],
  );

  // -- Open menu (browser-stored) ------------------------------------
  // Close the menu when the user clicks anywhere outside of it.
  const openMenuRef = useRef<HTMLDivElement | null>(null);
  const newMenuRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (openMenuFor == null) return;
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      const inOpen =
        openMenuRef.current && openMenuRef.current.contains(target);
      const inNew = newMenuRef.current && newMenuRef.current.contains(target);
      if (!inOpen && !inNew) {
        setOpenMenuFor(null);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [openMenuFor]);

  const handleOpenStored = useCallback(
    async (id: string) => {
      // Already open as a workspace tab — just focus it.
      const existing = notebooksRef.current.find((n) => n.id === id);
      if (existing) {
        activateNotebook(id);
        setOpenMenuFor(null);
        return;
      }
      // Not in the current workspace — try to fetch from Python first
      // (we may have a stale recent entry after the workspace was
      // wiped). Fall back to the recent cache content.
      let title: string;
      let content: string;
      try {
        const rec = await runtime.getNotebook(id);
        title = rec.title;
        content = rec.content;
      } catch {
        const cached = await getRecent("notebook", id);
        if (!cached) {
          setOpenMenuFor(null);
          return;
        }
        title = cached.title;
        content = cached.content;
        // Re-import into the current workspace.
        try {
          const rec = await runtime.createNotebook(title, content);
          id = rec.id;
        } catch (err) {
          console.error(
            "Failed to import recent notebook into workspace:",
            err,
          );
        }
      }
      try {
        const nb = content
          ? jsonStringToNotebook(content, title)
          : emptyNotebook(title);
        nb.id = id;
        nb.name = title;
        openOrFocusNotebook(nb);
      } catch (err) {
        console.error("Failed to parse cached notebook:", err);
      }
      setOpenMenuFor(null);
    },
    [activateNotebook, openOrFocusNotebook, runtime],
  );

  const handleDeleteStored = useCallback(
    async (id: string) => {
      const meta = storedList.find((m) => m.id === id);
      if (!meta) return;
      if (
        !(await confirm({
          title: t("Remove from recent"),
          message: t('Remove notebook "{title}" from recent cache?', {
            title: meta.title,
          }),
          confirmLabel: t("Remove"),
          destructive: true,
        }))
      ) {
        return;
      }
      await removeRecent("notebook", id).catch(() => undefined);
      setStoredList(await listRecent("notebook").catch(() => []));
    },
    [storedList, confirm],
  );

  const handleClearStored = useCallback(async () => {
    if (storedList.length === 0) return;
    if (
      !(await confirm({
        title: t("Clear recent cache"),
        message: t("Remove all {count} notebooks from the recent cache?", {
          count: storedList.length,
        }),
        confirmLabel: t("Remove all"),
        destructive: true,
      }))
    ) {
      return;
    }
    await clearRecent("notebook").catch(() => undefined);
    setStoredList(await listRecent("notebook").catch(() => []));
    setOpenMenuFor(null);
  }, [storedList, confirm]);

  // --------------------------------------------------------------------
  // Imperative handle — used by the application MenuBar to drive the
  // File → Notebook actions even when the notebook panel is hidden.
  // --------------------------------------------------------------------
  useImperativeHandle(
    restored ? ref : null,
    () => ({
      newNotebook: handleNew,
      newFromQuickstart: handleNewFromQuickstart,
      newFromTemplate: handleNewFromTemplate,
      openFromDisk: handleOpenFromDisk,
      saveActiveAsIpynb: handleSaveAs,
      renameActive: handleRenameActive,
      hasActiveNotebook: () => activeNotebook != null,
      importMacroAsNotebook,
    }),
    [
      handleNew,
      handleNewFromQuickstart,
      handleNewFromTemplate,
      handleOpenFromDisk,
      handleSaveAs,
      handleRenameActive,
      activeNotebook,
      importMacroAsNotebook,
    ],
  );

  // --------------------------------------------------------------------
  // Render
  // --------------------------------------------------------------------

  const kernelLabel = useMemo(() => {
    switch (kernelStatus) {
      case "loading":
        return t("● Kernel loading…");
      case "running":
        return t("● Kernel running");
      case "stopping":
        return t("● Kernel restarting…");
      default:
        return t("○ Kernel idle");
    }
  }, [kernelStatus]);

  return (
    <div className="nb-panel">
      <input
        ref={fileInputRef}
        type="file"
        accept=".ipynb,application/json"
        style={{ display: "none" }}
        onChange={handleFilePicked}
      />
      <div className="nb-tabs" role="tablist" aria-label={t("Open notebooks")}>
        {notebooks.map((n) => (
          <div
            key={n.id}
            role="tab"
            aria-selected={n.id === activeId}
            className={`nb-tab${n.id === activeId ? " active" : ""}`}
            onClick={() => activateNotebook(n.id)}
            onDoubleClick={() => {
              activateNotebook(n.id);
              setRenameDraft(n.name);
              setRenamingId(n.id);
            }}
            title={t("Double-click to rename")}
          >
            {renamingId === n.id ? (
              <input
                className="nb-tab-rename-input"
                type="text"
                autoFocus
                value={renameDraft}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => setRenameDraft(e.target.value)}
                onBlur={commitRename}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    commitRename();
                  } else if (e.key === "Escape") {
                    e.preventDefault();
                    cancelRename();
                  }
                }}
                aria-label={t("Notebook name")}
              />
            ) : (
              <span className="nb-tab-title">{n.name}</span>
            )}
            <button
              type="button"
              className="nb-tab-close"
              onClick={(e) => {
                e.stopPropagation();
                handleCloseTab(n.id);
              }}
              aria-label={t("Close {name}", { name: n.name })}
              title={t("Close tab")}
            >
              ×
            </button>
          </div>
        ))}
        <div className="nb-tab-new-container" ref={newMenuRef}>
          <button
            type="button"
            className="nb-tab-new"
            onClick={(e) => {
              const rect = (
                e.currentTarget as HTMLButtonElement
              ).getBoundingClientRect();
              setNewMenuAnchor({
                left: rect.left,
                top: rect.bottom + 4,
              });
              setOpenMenuFor((prev) => (prev === "new" ? null : "new"));
            }}
            title={t("New notebook…")}
            aria-haspopup="menu"
            aria-expanded={openMenuFor === "new"}
          >
            +
          </button>
          {openMenuFor === "new" && newMenuAnchor && (
            <div
              className="nb-open-menu nb-new-menu"
              role="menu"
              style={{
                position: "fixed",
                left: newMenuAnchor.left,
                top: newMenuAnchor.top,
              }}
            >
              <div className="nb-open-menu-item">
                <button
                  type="button"
                  className="nb-open-menu-name"
                  role="menuitem"
                  onClick={() => {
                    setOpenMenuFor(null);
                    handleNew();
                  }}
                >
                  <span className="nb-open-menu-name-text">
                    {t("Empty notebook")}
                  </span>
                  <span className="nb-open-menu-name-when">
                    {t("Start from scratch")}
                  </span>
                </button>
              </div>
              {NOTEBOOK_TEMPLATES.map((tpl) => (
                <div key={tpl.id} className="nb-open-menu-item">
                  <button
                    type="button"
                    className="nb-open-menu-name"
                    role="menuitem"
                    onClick={() => {
                      setOpenMenuFor(null);
                      handleNewFromTemplate(tpl.id);
                    }}
                  >
                    <span className="nb-open-menu-name-text">
                      {t(tpl.label)}
                    </span>
                    <span className="nb-open-menu-name-when">
                      {t(tpl.description)}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="nb-toolbar">
        <button
          type="button"
          onClick={() => activeCellId && runCell(activeCellId)}
          disabled={!activeCellId || kernelStatus === "loading"}
          title={t("Run active cell (Ctrl+Enter)")}
        >
          ▶ {t("Run")}
        </button>
        <button
          type="button"
          onClick={runAll}
          disabled={kernelStatus === "loading" || !activeNotebook}
          title={t("Run all cells")}
        >
          ▶▶ {t("Run All")}
        </button>
        <button
          type="button"
          onClick={restartKernel}
          disabled={kernelStatus === "loading"}
          title={t("Restart kernel — loses user namespace")}
        >
          ↻ {t("Restart")}
        </button>
        <span className="nb-toolbar-sep" />
        <button
          type="button"
          onClick={() => handleInsertBelow(activeCellId)}
          disabled={!activeNotebook}
          title={t("Insert code cell below")}
        >
          + {t("Code")}
        </button>
        <button
          type="button"
          onClick={() => handleInsertMarkdownBelow(activeCellId)}
          disabled={!activeNotebook}
          title={t("Insert markdown cell below")}
        >
          + {t("Markdown")}
        </button>
        <button
          type="button"
          onClick={() => activeCellId && handleConvert(activeCellId)}
          disabled={!activeCellId}
          title={t("Convert active cell between code and markdown")}
        >
          ↔ {t("Convert")}
        </button>
        <button
          type="button"
          onClick={() => activeCellId && handleDeleteCell(activeCellId)}
          disabled={!activeCellId}
          title={t("Delete active cell")}
        >
          ✕ {t("Delete")}
        </button>
        <span className="nb-toolbar-sep" />
        <button
          type="button"
          onClick={handleOpenFromDisk}
          title={t("Import .ipynb file from disk")}
        >
          {t("Import…")}
        </button>
        <div className="nb-open-menu-container" ref={openMenuRef}>
          <button
            type="button"
            onClick={() =>
              setOpenMenuFor((prev) => (prev === "stored" ? null : "stored"))
            }
            disabled={storedList.length === 0}
            title={t("Open notebook from recent cache")}
          >
            {t("Recent… ({count})", { count: storedList.length })}
          </button>
          {openMenuFor === "stored" && (
            <div className="nb-open-menu" role="menu">
              {storedList.length === 0 && (
                <div className="nb-open-menu-empty">
                  {t("No notebooks in recent cache.")}
                </div>
              )}
              {storedList.map((m) => {
                const openIds = new Set(notebooks.map((n) => n.id));
                const alreadyOpen = openIds.has(m.id);
                const when = new Date(m.lastSeen).toLocaleString();
                return (
                  <div
                    key={m.id}
                    className={`nb-open-menu-item${
                      alreadyOpen ? " nb-open-menu-item-open" : ""
                    }`}
                  >
                    <button
                      type="button"
                      className="nb-open-menu-name"
                      onClick={() => handleOpenStored(m.id)}
                      title={
                        alreadyOpen
                          ? t(
                              "Already open — click to focus tab (last seen {when})",
                              { when },
                            )
                          : t("Last seen {when}", { when })
                      }
                    >
                      <span className="nb-open-menu-name-text">
                        {m.title}
                        {alreadyOpen ? t(" (open)") : ""}
                      </span>
                      <span className="nb-open-menu-name-when">{when}</span>
                    </button>
                    <button
                      type="button"
                      className="nb-open-menu-delete"
                      onClick={() => handleDeleteStored(m.id)}
                      title={t("Remove from recent cache")}
                      aria-label={t("Remove {title} from recent cache", {
                        title: m.title,
                      })}
                    >
                      ×
                    </button>
                  </div>
                );
              })}
              {storedList.length > 0 && (
                <button
                  type="button"
                  className="nb-open-menu-clear"
                  onClick={handleClearStored}
                >
                  {t("Clear all")}
                </button>
              )}
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={handleSaveAs}
          disabled={!activeNotebook}
          title={t("Export current notebook as .ipynb")}
        >
          {t("Export…")}
        </button>
        {onConvertToMacro && (
          <button
            type="button"
            onClick={handleConvertToMacro}
            disabled={!activeNotebook}
            title={t("Open this notebook as a new DataLab macro")}
          >
            {t("Convert to macro")}
          </button>
        )}
        <span className="nb-toolbar-spacer" />
        <span className="nb-toolbar-status">{kernelLabel}</span>
        {onTogglePlacement && (
          <button
            type="button"
            className="panel-placement-toggle"
            onClick={onTogglePlacement}
            title={
              placement === "floating"
                ? t("Dock this panel as a central tab")
                : t("Detach this panel as a floating overlay")
            }
            aria-label={
              placement === "floating"
                ? t("Dock Notebooks")
                : t("Detach Notebooks")
            }
          >
            {placement === "floating" ? t("↙ Dock") : t("↗ Detach")}
          </button>
        )}
      </div>
      <div className="nb-cells">
        {activeNotebook ? (
          activeNotebook.cells.map((cell) => (
            <Cell
              key={cell.id}
              cell={cell}
              active={cell.id === activeCellId}
              theme={theme}
              onChange={handleCellChange}
              onRun={runCell}
              onActivate={setActiveCellId}
              onInsertBelow={handleInsertBelow}
              onDelete={handleDeleteCell}
              onConvert={handleConvert}
            />
          ))
        ) : (
          <div className="nb-empty">{t("No notebook open.")}</div>
        )}
      </div>
    </div>
  );
});
