import { describe, it, expect, vi } from "vitest";
import {
  buildStaticActions,
  buildHelpActions,
  buildFeatureActions,
  buildInteractiveFitActions,
  buildSignalCreationActions,
  buildImageCreationActions,
  buildPluginActions,
  buildViewActions,
  buildLayoutActions,
  buildPlotResultsAction,
  excludeExplicitPluginFeatures,
  isFeatureActionEnabled,
} from "../../../src/actions/registry";
import { buildMenuTree } from "../../../src/actions/buildMenu";
import type { ActionState } from "../../../src/actions/types";
import type {
  PluginMenuAction,
  PluginRecord,
  PluginToolSummary,
} from "../../../src/runtime/runtime";

function makeState(over: Partial<ActionState> = {}): ActionState {
  return {
    status: "ready",
    busy: false,
    selectedIds: [],
    currentId: null,
    hasObjects: false,
    hasMacros: false,
    hasNotebooks: false,
    hasMetadataClipboard: false,
    selectionHasRoi: false,
    selectedGroupCount: 0,
    ...over,
  };
}

function makeStaticCallbacks() {
  return {
    onNewGroup: vi.fn(),
    onDeleteSelection: vi.fn(),
    onDeleteAllObjects: vi.fn(),
    onEditProperties: vi.fn(),
    onOpenFile: vi.fn(),
    onOpenDirectory: vi.fn(),
    onSaveFile: vi.fn(),
    onSaveToDirectory: vi.fn(),
    onNewWorkspace: vi.fn(),
    onOpenWorkspaceHdf5: vi.fn(),
    onSaveWorkspaceHdf5: vi.fn(),
    onImportHdf5: vi.fn(),
    onImportTextWizard: vi.fn(),
    onRenameCurrent: vi.fn(),
    onDuplicateSelection: vi.fn(),
    onMoveSelectionUp: vi.fn(),
    onMoveSelectionDown: vi.fn(),
    onCopyTitles: vi.fn(),
    onCopyMetadata: vi.fn(),
    onPasteMetadata: vi.fn(),
    onAddMetadata: vi.fn(),
    onImportMetadata: vi.fn(),
    onExportMetadata: vi.fn(),
    onDeleteMetadata: vi.fn(),
    panel: "signal" as const,
  };
}

describe("buildStaticActions", () => {
  it("offers a new workspace even when the current workspace is empty", () => {
    const callbacks = makeStaticCallbacks();
    const action = buildStaticActions(callbacks).find(
      (item) => item.id === "file.new_workspace",
    );
    expect(action).toBeDefined();
    expect(action!.menuPath).toBe("File/New workspace");
    expect(action!.enabled(makeState())).toBe(true);
    expect(action!.enabled(makeState({ busy: true }))).toBe(false);
    action!.run();
    expect(callbacks.onNewWorkspace).toHaveBeenCalledOnce();
  });

  it("uses the current panel kind in the File menu wording", () => {
    const sigActions = buildStaticActions(makeStaticCallbacks());
    const open = sigActions.find((a) => a.id === "file.open");
    expect(open?.label).toBe("Open signal…");

    const imgActions = buildStaticActions({
      ...makeStaticCallbacks(),
      panel: "image",
    });
    expect(imgActions.find((a) => a.id === "file.open")?.label).toBe(
      "Open image…",
    );
  });

  it("disables ``file.save`` until an object is selected", () => {
    const actions = buildStaticActions(makeStaticCallbacks());
    const save = actions.find((a) => a.id === "file.save")!;
    expect(save.enabled(makeState())).toBe(false);
    expect(save.enabled(makeState({ currentId: "abc" }))).toBe(true);
  });

  it("disables ``edit.delete`` when nothing is selected", () => {
    const actions = buildStaticActions(makeStaticCallbacks());
    const del = actions.find((a) => a.id === "edit.delete")!;
    expect(del.enabled(makeState())).toBe(false);
    expect(del.enabled(makeState({ selectedIds: ["x"] }))).toBe(true);
  });

  it("enables ``edit.rename`` only for a single object or a single group", () => {
    const actions = buildStaticActions(makeStaticCallbacks());
    const rename = actions.find((a) => a.id === "edit.rename")!;
    // Nothing selected — disabled.
    expect(rename.enabled(makeState())).toBe(false);
    // Exactly one object (no group) — enabled.
    expect(rename.enabled(makeState({ selectedIds: ["a"] }))).toBe(true);
    // Several objects selected — disabled (mirrors desktop exactly_one).
    expect(rename.enabled(makeState({ selectedIds: ["a", "b"] }))).toBe(false);
    // A single group (its children populate ``selectedIds``) — enabled.
    expect(
      rename.enabled(
        makeState({ selectedIds: ["a", "b"], selectedGroupCount: 1 }),
      ),
    ).toBe(true);
    // Two groups selected — disabled.
    expect(
      rename.enabled(
        makeState({ selectedIds: ["a", "b"], selectedGroupCount: 2 }),
      ),
    ).toBe(false);
  });

  it("enables ``file.save_workspace_h5`` for any persistable content", () => {
    const actions = buildStaticActions(makeStaticCallbacks());
    const save = actions.find((a) => a.id === "file.save_workspace_h5")!;
    // Empty workspace — disabled.
    expect(save.enabled(makeState())).toBe(false);
    // Any of the three persistable kinds is enough to enable.
    expect(save.enabled(makeState({ hasObjects: true }))).toBe(true);
    expect(save.enabled(makeState({ hasMacros: true }))).toBe(true);
    expect(save.enabled(makeState({ hasNotebooks: true }))).toBe(true);
  });

  it("delegates ``edit.new_group`` to the supplied callback", () => {
    const cb = makeStaticCallbacks();
    const actions = buildStaticActions(cb);
    actions.find((a) => a.id === "edit.new_group")!.run();
    expect(cb.onNewGroup).toHaveBeenCalledOnce();
  });

  it("disables every action when the runtime is busy", () => {
    const actions = buildStaticActions(makeStaticCallbacks());
    const busy = makeState({ busy: true, currentId: "x" });
    expect(actions.find((a) => a.id === "file.open")!.enabled(busy)).toBe(
      false,
    );
    expect(actions.find((a) => a.id === "edit.new_group")!.enabled(busy)).toBe(
      false,
    );
  });
});

describe("buildHelpActions", () => {
  it("exposes the expected help entries, always enabled", () => {
    const actions = buildHelpActions({
      onShowAbout: vi.fn(),
      onShowShortcuts: vi.fn(),
      onShowEnvironment: vi.fn(),
      onShowConsole: vi.fn(),
      onOpenUserGuide: vi.fn(),
      onOpenWelcome: vi.fn(),
      onStartTour: vi.fn(),
      onShowReleaseNotes: vi.fn(),
    });
    // Assert the stable set of entries (robust to reordering) rather
    // than a brittle total count that breaks on any new help item.
    expect(actions.map((a) => a.id)).toEqual(
      expect.arrayContaining([
        "help.welcome",
        "help.tour",
        "help.userguide",
        "help.releaseNotes",
        "help.documentation",
        "help.shortcuts",
        "help.environment",
        "help.console",
        "help.about",
      ]),
    );
    for (const a of actions) {
      expect(a.enabled(makeState({ status: "loading" }))).toBe(true);
    }
  });
});

describe("buildPlotResultsAction", () => {
  it("sits under the Analysis menu and needs at least one selection", () => {
    const onPlotResults = vi.fn();
    const action = buildPlotResultsAction("signal", onPlotResults);
    expect(action.id).toBe("analysis.signal.plot_results");
    expect(action.menuPath.startsWith("Analysis/")).toBe(true);
    expect(action.beginGroup).toBe(true);
    // Disabled with no selection, enabled once something is selected.
    expect(action.enabled(makeState())).toBe(false);
    expect(action.enabled(makeState({ selectedIds: ["s1"] }))).toBe(true);
    // Disabled while busy or not ready.
    expect(action.enabled(makeState({ selectedIds: ["s1"], busy: true }))).toBe(
      false,
    );
    expect(
      action.enabled(makeState({ selectedIds: ["s1"], status: "loading" })),
    ).toBe(false);
    action.run();
    expect(onPlotResults).toHaveBeenCalledTimes(1);
  });

  it("namespaces its id per panel kind", () => {
    expect(buildPlotResultsAction("image", vi.fn()).id).toBe(
      "analysis.image.plot_results",
    );
  });
});

describe("buildPluginActions", () => {
  it("dispatches computation placements and preserves literal menu segments", () => {
    const onTrigger = vi.fn();
    const onApplyFeature = vi.fn();
    const entry: PluginMenuAction = {
      action_type: "feature",
      action_id: "generated",
      title: "Sample processing",
      menu_path: ["Generated & portable/demo"],
      select_condition: "at_least_one",
      separator_before: false,
      icon: null,
      tip: null,
      origin: "org.example.issue94",
      object_kind: "signal",
      feature_id: "org.example.issue94:sample-processing",
      pattern: "1_to_1",
      has_params: false,
      replace_implicit: true,
    };
    const callbacks = {
      onTrigger,
      onApplyFeature,
      onRunAnalysis: vi.fn(),
      onOpenApplications: vi.fn(),
      onOpenApplicationRecipe: vi.fn(),
      onOpenApplicationExample: vi.fn(),
      onLaunchApplicationTool: vi.fn(),
      onOpenManager: vi.fn(),
      onReloadAll: vi.fn(),
    };
    const actions = buildPluginActions([entry], [], "signal", callbacks);
    const action = actions.find((item) => item.id === "plugin.generated")!;
    expect(action.enabled(makeState())).toBe(false);
    expect(action.enabled(makeState({ currentId: "s1" }))).toBe(true);
    action.run();
    expect(onApplyFeature).toHaveBeenCalledWith(
      "org.example.issue94:sample-processing",
    );
    expect(onTrigger).not.toHaveBeenCalled();

    const menu = buildMenuTree(actions).find(
      (node) => node.label === "Plugins",
    );
    const submenu = menu?.children?.find(
      (node) => node.label === "Generated & portable/demo",
    );
    expect(submenu?.children?.[0].displayLabel).toBe("Sample processing");
    expect(
      excludeExplicitPluginFeatures(
        [{ id: entry.feature_id }, { id: "normalize" }],
        [
          entry,
          {
            ...entry,
            action_id: "other-plugin",
            feature_id: "normalize",
            replace_implicit: false,
          },
        ],
        "signal",
      ),
    ).toEqual([{ id: "normalize" }]);
    expect(
      excludeExplicitPluginFeatures(
        [{ id: entry.feature_id }],
        [entry],
        "image",
      ),
    ).toEqual([{ id: entry.feature_id }]);
  });

  it("routes analysis placements through the analysis handler", () => {
    const onRunAnalysis = vi.fn();
    const entry: PluginMenuAction = {
      action_type: "feature",
      action_id: "analysis",
      title: "Mean…",
      menu_path: ["Measurements"],
      select_condition: "at_least_one",
      separator_before: false,
      icon: null,
      tip: null,
      origin: "org.example.analysis",
      object_kind: "image",
      feature_id: "org.example.analysis:mean",
      pattern: "1_to_0",
      has_params: true,
      replace_implicit: true,
    };
    const actions = buildPluginActions([entry], [], "image", {
      onTrigger: vi.fn(),
      onApplyFeature: vi.fn(),
      onRunAnalysis,
      onOpenApplications: vi.fn(),
      onOpenApplicationRecipe: vi.fn(),
      onOpenApplicationExample: vi.fn(),
      onLaunchApplicationTool: vi.fn(),
      onOpenManager: vi.fn(),
      onReloadAll: vi.fn(),
    });
    const action = actions.find((item) => item.id === "plugin.analysis")!;
    expect(action.enabled(makeState())).toBe(false);
    expect(action.enabled(makeState({ currentId: "i1" }))).toBe(true);
    action.run();
    expect(onRunAnalysis).toHaveBeenCalledWith(
      "org.example.analysis:mean",
      true,
    );
  });

  it("uses the built-in selection rules for aggregation placements", () => {
    const onApplyFeature = vi.fn();
    const entry: PluginMenuAction = {
      action_type: "feature",
      action_id: "average",
      title: "Average",
      menu_path: ["Operations"],
      select_condition: "at_least_two",
      separator_before: false,
      icon: null,
      tip: null,
      origin: "org.example.average",
      object_kind: "signal",
      feature_id: "org.example.average:average",
      pattern: "n_to_1",
      has_params: false,
      replace_implicit: true,
    };
    const [action] = buildPluginActions([entry], [], "signal", {
      onTrigger: vi.fn(),
      onApplyFeature,
      onRunAnalysis: vi.fn(),
      onOpenApplications: vi.fn(),
      onOpenApplicationRecipe: vi.fn(),
      onOpenApplicationExample: vi.fn(),
      onLaunchApplicationTool: vi.fn(),
      onOpenManager: vi.fn(),
      onReloadAll: vi.fn(),
    });

    expect(action.enabled(makeState({ currentId: "s1" }))).toBe(false);
    expect(action.enabled(makeState({ selectedIds: ["s1", "s2"] }))).toBe(true);
    action.run();
    expect(onApplyFeature).toHaveBeenCalledWith("org.example.average:average");
  });

  it("projects application recipes, examples and tools under the plugin menu", () => {
    const onOpenApplicationRecipe = vi.fn();
    const onOpenApplicationExample = vi.fn();
    const onLaunchApplicationTool = vi.fn();
    const record: PluginRecord = {
      name: "application",
      record_id: "application",
      filename: "/plugins/application.whl",
      module: "application.web",
      source: "bundled-wheel",
      artifact_id: null,
      artifact_filename: null,
      plugin_id: "org.example.application",
      distribution: "application",
      version: "1.0.0",
      sha256: null,
      trust: "verified",
      entry_point: "application.web:ApplicationPlugin",
      enabled: true,
      loaded: true,
      error: null,
      warnings: [],
      info: {
        id: "org.example.application",
        name: "Example & Application / Shared",
        version: "1.0.0",
        description: "Example application",
        icon: null,
        capabilities: ["application"],
        documentation_url: null,
      },
      recipes: [
        {
          id: "org.example.application:analyze",
          version: "1.0.0",
          title: "Analyze / campaign",
          description: "Analyze the selected campaign",
          inputs: [],
          has_params: false,
        },
      ],
      examples: [
        {
          id: "quickstart",
          title: "Open quickstart",
          description: "Open an example",
          recipe_ids: ["org.example.application:analyze"],
          expected_checks: [],
        },
      ],
      tools: [
        {
          id: "placed",
          title: "Placed by the plugin…",
          description: "",
          kind: "launcher",
          object_type: "signal",
          selection: "none",
          menu: false,
        },
        {
          id: "generator",
          title: "Signal generator…",
          description: "",
          kind: "instrument",
          object_type: "signal",
          selection: "none",
          menu: true,
        },
        // A payload without ``menu`` (older runtime) keeps the tool listed
        {
          id: "inspect",
          title: "Inspect signals…",
          description: "",
          kind: "launcher",
          object_type: "signal",
          selection: "at_least_one",
        } as PluginToolSummary,
        {
          id: "frames",
          title: "Frame editor…",
          description: "",
          kind: "launcher",
          object_type: "image",
          selection: "none",
          menu: true,
        },
      ],
      operations: {
        can_enable: true,
        can_disable: true,
        can_remove: false,
        can_reload: true,
      },
    };
    const actions = buildPluginActions([], [record], "signal", {
      onTrigger: vi.fn(),
      onApplyFeature: vi.fn(),
      onRunAnalysis: vi.fn(),
      onOpenApplications: vi.fn(),
      onOpenApplicationRecipe,
      onOpenApplicationExample,
      onLaunchApplicationTool,
      onOpenManager: vi.fn(),
      onReloadAll: vi.fn(),
    });

    expect(
      actions.find((action) => action.id === "plugins.applications"),
    ).toMatchObject({
      menuPath: "Applications",
      label: "Applications…",
      iconUrl: expect.stringContaining("data:image/svg+xml"),
    });
    const recipe = actions.find((action) =>
      action.id.startsWith("plugin.application.recipe."),
    )!;
    const example = actions.find((action) =>
      action.id.startsWith("plugin.application.example."),
    )!;
    expect(recipe.menuPath).toBe(
      "Plugins/Example & Application / Shared/Analyze / campaign",
    );
    expect(example.menuPath).toBe(
      "Plugins/Example & Application / Shared/Open quickstart",
    );
    const pluginFolder = buildMenuTree(actions)
      .find((node) => node.label === "Plugins")
      ?.children?.find(
        (node) => node.label === "Example & Application / Shared",
      );
    expect(pluginFolder?.children?.map((node) => node.displayLabel)).toEqual([
      "Analyze / campaign",
      "Open quickstart",
      "Signal generator…",
      "Inspect signals…",
    ]);
    recipe.run();
    example.run();
    expect(onOpenApplicationRecipe).toHaveBeenCalledWith(
      "org.example.application",
      "org.example.application:analyze",
    );
    expect(onOpenApplicationExample).toHaveBeenCalledWith(
      "org.example.application",
      "quickstart",
    );

    // Only the tools of the active panel are listed, after a separator;
    // ``menu: false`` tools are placed by the plugin itself
    const tools = actions.filter((action) =>
      action.id.startsWith("plugin.application.tool."),
    );
    expect(tools.map((action) => action.menuPath)).toEqual([
      "Plugins/Example & Application / Shared/Signal generator…",
      "Plugins/Example & Application / Shared/Inspect signals…",
    ]);
    expect(tools.map((action) => action.beginGroup)).toEqual([true, false]);
    const state = makeState();
    const [generator, inspect] = tools;
    expect(generator.enabled(state)).toBe(true);
    expect(inspect.enabled(state)).toBe(false);
    expect(inspect.enabled({ ...state, selectedIds: ["s1"] })).toBe(true);
    expect(inspect.enabled({ ...state, currentId: "s1" })).toBe(true);
    inspect.run();
    expect(onLaunchApplicationTool).toHaveBeenCalledWith(
      "org.example.application",
      "inspect",
    );
  });
});

describe("buildFeatureActions", () => {
  it("maps Sigima feature descriptors to action descriptors", () => {
    const onApply = vi.fn();
    const actions = buildFeatureActions(
      [
        {
          id: "normalize",
          label: "Normalize",
          menu_path: "Processing/Normalize",
          pattern: "1_to_1",
          icon: null,
          has_params: false,
          operand_label: "",
          object_kind: "signal",
          output_kind: "signal",
        },
      ],
      onApply,
    );
    expect(actions).toHaveLength(1);
    expect(actions[0].id).toBe("feature.normalize");
    expect(actions[0].menuPath).toBe("Processing/Normalize");
    actions[0].run();
    expect(onApply).toHaveBeenCalledWith("normalize");
  });

  it("requires a selection or current object for 1-to-1 features", () => {
    const [act] = buildFeatureActions(
      [
        {
          id: "x",
          label: "X",
          menu_path: "M/X",
          pattern: "1_to_1",
          icon: null,
          has_params: false,
          operand_label: "",
          object_kind: "signal",
          output_kind: "signal",
        },
      ],
      vi.fn(),
    );
    expect(act.enabled(makeState())).toBe(false);
    expect(act.enabled(makeState({ currentId: "abc" }))).toBe(true);
  });
});

describe("isFeatureActionEnabled", () => {
  it("disables every pattern while the runtime is busy or not ready", () => {
    const busy = makeState({ busy: true, currentId: "a", hasObjects: true });
    const loading = makeState({ status: "loading", currentId: "a" });
    for (const p of ["1_to_1", "2_to_1", "n_to_1"] as const) {
      expect(isFeatureActionEnabled(p, busy)).toBe(false);
      expect(isFeatureActionEnabled(p, loading)).toBe(false);
    }
  });

  it("requires a second object for 2-to-1 features", () => {
    const sel = makeState({ currentId: "a", selectedIds: ["a"] });
    expect(isFeatureActionEnabled("2_to_1", sel)).toBe(false);
    expect(isFeatureActionEnabled("2_to_1", { ...sel, hasObjects: true })).toBe(
      true,
    );
  });

  it("enables 1-to-1 as soon as something is selected", () => {
    const sel = makeState({ currentId: "a" });
    expect(isFeatureActionEnabled("1_to_1", sel)).toBe(true);
  });

  it("requires at least two selected objects for n-to-1 features", () => {
    // A single selection (current or one selected id) is not enough:
    // aggregations like Sum/Average/Product need two or more objects.
    expect(
      isFeatureActionEnabled("n_to_1", makeState({ currentId: "a" })),
    ).toBe(false);
    expect(
      isFeatureActionEnabled("n_to_1", makeState({ selectedIds: ["a"] })),
    ).toBe(false);
    expect(
      isFeatureActionEnabled("n_to_1", makeState({ selectedIds: ["a", "b"] })),
    ).toBe(true);
  });
});

describe("buildInteractiveFitActions", () => {
  it("creates a separator before the first item only", () => {
    const actions = buildInteractiveFitActions(
      [
        { id: "linear", label: "Linear", needs_degree: false },
        { id: "poly", label: "Polynomial", needs_degree: true },
      ],
      vi.fn(),
    );
    expect(actions[0].beginGroup).toBe(true);
    expect(actions[1].beginGroup).toBe(false);
  });
});

describe("buildSignalCreationActions / buildImageCreationActions", () => {
  it("preserves the catalogue order and separator flags", () => {
    const sigActions = buildSignalCreationActions(
      [
        {
          value: "gauss",
          label: "Gaussian",
          icon: "g.svg",
          separator_before: false,
        },
        { value: "sine", label: "Sine", icon: "s.svg", separator_before: true },
      ],
      vi.fn(),
    );
    expect(sigActions.map((a) => a.id)).toEqual([
      "create.signal.gauss",
      "create.signal.sine",
    ]);
    expect(sigActions[1].beginGroup).toBe(true);
  });

  it("calls onCreate with the type value", () => {
    const onCreate = vi.fn();
    const [act] = buildImageCreationActions(
      [
        {
          value: "ramp",
          label: "Ramp",
          icon: "r.svg",
          separator_before: false,
        },
      ],
      onCreate,
    );
    act.run();
    expect(onCreate).toHaveBeenCalledWith("ramp");
  });
});

describe("buildLayoutActions", () => {
  it("offers the automatic, compact and desktop layouts as radio choices", () => {
    const onSetPreference = vi.fn();
    const actions = buildLayoutActions({
      preference: "auto",
      onSetPreference,
    });
    expect(actions.map((a) => [a.menuPath, a.checkable, a.checked])).toEqual([
      ["View/Layout/Automatic", "radio", true],
      ["View/Layout/Compact", "radio", false],
      ["View/Layout/Desktop", "radio", false],
    ]);
    actions[0].run();
    expect(onSetPreference).not.toHaveBeenCalled();
    actions[2].run();
    expect(onSetPreference).toHaveBeenCalledWith("desktop");
  });
});

describe("buildViewActions", () => {
  function makeViewCallbacks(
    over: Partial<Parameters<typeof buildViewActions>[0]> = {},
  ) {
    return {
      showToolbar: true,
      onToggleToolbar: vi.fn(),
      showResultsOverlay: false,
      onToggleResultsOverlay: vi.fn(),
      showGraphicalTitles: true,
      onToggleGraphicalTitles: vi.fn(),
      signalLayoutMode: "overlay" as const,
      signalLayoutAvailable: true,
      onSetSignalLayoutMode: vi.fn(),
      signalAxisGroupsAvailable: true,
      onOrganizeSignalAxes: vi.fn(),
      onOpenSeparateView: vi.fn(),
      hasSelection: true,
      notebookFloating: false,
      onToggleNotebookFloating: vi.fn(),
      macroFloating: false,
      onToggleMacroFloating: vi.fn(),
      locale: "en",
      availableLocales: [
        { code: "en", label: "English" },
        { code: "fr", label: "Français" },
      ],
      onSetLocale: vi.fn(),
      ...over,
    };
  }

  it("exposes popout, view preferences, signal layouts and languages", () => {
    const actions = buildViewActions(makeViewCallbacks());
    expect(actions.map((a) => a.id)).toEqual([
      "view.open_separate_view",
      "view.show_toolbar",
      "view.results_overlay",
      "view.show_graphical_titles",
      "view.signal_layout.overlay",
      "view.signal_layout.vertical",
      "view.signal_layout.horizontal",
      "view.signal_axes.organize",
      "view.notebook_floating",
      "view.macro_floating",
      "view.language.en",
      "view.language.fr",
    ]);
  });

  it("registers mutually exclusive signal layout radio actions", () => {
    const cb = makeViewCallbacks({ signalLayoutMode: "vertical" });
    const actions = buildViewActions(cb);
    const layoutActions = actions.filter((action) =>
      action.id.startsWith("view.signal_layout."),
    );
    expect(layoutActions.map((action) => action.checkable)).toEqual([
      "radio",
      "radio",
      "radio",
    ]);
    expect(layoutActions.map((action) => action.checked)).toEqual([
      false,
      true,
      false,
    ]);

    layoutActions[1].run();
    expect(cb.onSetSignalLayoutMode).not.toHaveBeenCalled();
    layoutActions[2].run();
    expect(cb.onSetSignalLayoutMode).toHaveBeenCalledWith("horizontal");
  });

  it("enables signal layout choices only in the signal panel", () => {
    const enabled = buildViewActions(makeViewCallbacks()).find(
      (action) => action.id === "view.signal_layout.overlay",
    )!;
    const disabled = buildViewActions(
      makeViewCallbacks({ signalLayoutAvailable: false }),
    ).find((action) => action.id === "view.signal_layout.overlay")!;
    expect(enabled.enabled(makeState())).toBe(true);
    expect(disabled.enabled(makeState())).toBe(false);
  });

  it("opens axis organization only for a multi-signal view", () => {
    const cb = makeViewCallbacks();
    const enabled = buildViewActions(cb).find(
      (action) => action.id === "view.signal_axes.organize",
    )!;
    const disabled = buildViewActions(
      makeViewCallbacks({ signalAxisGroupsAvailable: false }),
    ).find((action) => action.id === "view.signal_axes.organize")!;
    expect(enabled.enabled(makeState())).toBe(true);
    expect(disabled.enabled(makeState())).toBe(false);
    enabled.run();
    expect(cb.onOrganizeSignalAxes).toHaveBeenCalledOnce();
  });

  it("marks the active locale and switches to another on demand", () => {
    const cb = makeViewCallbacks({ locale: "en" });
    const actions = buildViewActions(cb);
    const en = actions.find((a) => a.id === "view.language.en")!;
    const fr = actions.find((a) => a.id === "view.language.fr")!;
    expect(en.label).toMatch(/^\u2713 /);
    expect(fr.label).not.toMatch(/^\u2713/);
    // Selecting the active locale is a no-op; selecting another switches.
    en.run();
    expect(cb.onSetLocale).not.toHaveBeenCalled();
    fr.run();
    expect(cb.onSetLocale).toHaveBeenCalledWith("fr");
  });

  it("prefixes the active toggle with a checkmark glyph", () => {
    const offActions = buildViewActions(
      makeViewCallbacks({
        showResultsOverlay: false,
        showGraphicalTitles: false,
      }),
    );
    const onActions = buildViewActions(
      makeViewCallbacks({
        showResultsOverlay: true,
        showGraphicalTitles: true,
      }),
    );
    expect(
      offActions.find((a) => a.id === "view.results_overlay")!.label,
    ).not.toMatch(/^\u2713/);
    expect(
      onActions.find((a) => a.id === "view.results_overlay")!.label,
    ).toMatch(/^\u2713 /);
    expect(
      onActions.find((a) => a.id === "view.show_graphical_titles")!.label,
    ).toMatch(/^\u2713 /);
  });

  it("disables the popout when nothing is selected", () => {
    const actions = buildViewActions(
      makeViewCallbacks({ hasSelection: false }),
    );
    const popout = actions.find((a) => a.id === "view.open_separate_view")!;
    expect(popout.enabled(makeState({ currentId: null }))).toBe(false);
    expect(
      popout.enabled(makeState({ currentId: "x", selectedIds: ["x"] })),
    ).toBe(false);
  });

  it("disables the popout when the runtime is busy", () => {
    const actions = buildViewActions(makeViewCallbacks());
    const popout = actions.find((a) => a.id === "view.open_separate_view")!;
    expect(
      popout.enabled(
        makeState({ busy: true, currentId: "x", selectedIds: ["x"] }),
      ),
    ).toBe(false);
  });

  it("enables the popout when there is a current object and a selection", () => {
    const actions = buildViewActions(makeViewCallbacks({ hasSelection: true }));
    const popout = actions.find((a) => a.id === "view.open_separate_view")!;
    expect(
      popout.enabled(makeState({ currentId: "x", selectedIds: ["x"] })),
    ).toBe(true);
  });

  it("toggles trigger their callbacks", () => {
    const cb = makeViewCallbacks();
    const actions = buildViewActions(cb);
    actions.find((a) => a.id === "view.results_overlay")!.run();
    actions.find((a) => a.id === "view.show_graphical_titles")!.run();
    actions.find((a) => a.id === "view.open_separate_view")!.run();
    expect(cb.onToggleResultsOverlay).toHaveBeenCalledOnce();
    expect(cb.onToggleGraphicalTitles).toHaveBeenCalledOnce();
    expect(cb.onOpenSeparateView).toHaveBeenCalledOnce();
  });
});
