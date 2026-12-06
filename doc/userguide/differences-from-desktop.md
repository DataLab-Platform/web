# Differences from desktop DataLab

DataLab-Web shares the **computation engine** (Sigima) with the desktop application and exposes a selection of its **processings**. Compatible Sigima versions use the same algorithms and parameters, but numerical equivalence across hosts depends on the operation, inputs and numerical environment. Some operations declare a replay comparison rule (exact or tolerance-based); others have no declared comparison rule.

## Runtime

| Topic           | Desktop DataLab            | DataLab-Web                                                                                                                         |
| --------------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Python          | System CPython             | Pyodide (CPython compiled to WebAssembly)                                                                                           |
| GUI toolkit     | Qt + PlotPy                | React + TypeScript + Plotly.js                                                                                                      |
| Plotting        | PlotPy (Qt)                | Plotly.js                                                                                                                           |
| Multi-threading | Native threads / processes | Web Workers: computation runtime (default), macros (one worker plus a standby), notebooks (one shared worker), started on first use |
| File system     | Native I/O                 | Browser file picker, OPFS                                                                                                           |
| Persistence     | HDF5 on disk               | HDF5 save / open, IndexedDB cache of recent macros and notebooks                                                                    |
| Memory          | System RAM (64-bit)        | ~2 GB wasm32 heap, optional OPFS on-disk spill                                                                                      |
| Remote control  | XML-RPC, FastAPI Web API   | In-browser proxy, optional postMessage SDK                                                                                          |

The first load downloads Pyodide (~10 MB) and installs Sigima via
`micropip`; expect 30–60 s on a cold cache. Subsequent loads are served
from the browser cache.

## What is intentionally different

- **File dialogs** use browser pickers where supported; otherwise files are opened through an upload control and saved as downloads.
- **No Qt-only widgets**. PlotPy interactive tools (rotation, polygon
  picker…) are not available; equivalent flows are reimplemented with
  Plotly + React when applicable.
- **Plugins are Python only**. DataLab-Web hosts portable `PluginBase` classes through a browser shim of the desktop plugin API. Dialogs must be opened from `async` callbacks with `await param.edit_async(...)`, which DataLab Desktop does not run, and part of the desktop API is not supported. Simple processing plugins can share a class; others need a distinct Web class. See [Plugins](../plugins.md).
- **Macros and notebooks run in Web Workers**. They have their own Pyodide
  instance and communicate with the main runtime through a structured
  proxy (`MacroRuntime`, `proxyBridge`). Long-running computations no
  longer freeze the UI.
- **Web API server is replaced by the in-browser SDK**. Embedding
  DataLab-Web in another web app is done via the
  [`@datalab-platform/web-sdk`](https://github.com/DataLab-Platform/web/tree/main/packages/sdk)
  package and `postMessage`, not HTTP / XML-RPC.

## What is intentionally **not** different

- The **object model** (`SignalObj`, `ImageObj`, ROI, groups) is identical.
- The **processings** come from Sigima, with the same parameters. The menu bar lists a curated selection of them, declared in DataLab-Web (see _Not available in DataLab-Web_ below).
- **Parameter dialogs** are auto-generated from the same guidata `DataSet`
  schemas as in the desktop app.
- **HDF5 workspace files** are interoperable: a workspace saved in desktop DataLab can be opened in DataLab-Web (and vice versa, within the limits of available processings). The layouts are close but not identical: DataLab-Web ignores the desktop History (see _Not available in DataLab-Web_ below), stores its notebooks in a `DataLab_Nb` group that the desktop application ignores, saves groups without their UUID (the desktop application gives them new ones) and records the Sigima version in the `DataLab_Version` entry.

## Not available in DataLab-Web

DataLab-Web exposes a curated subset of the desktop menus. Notable desktop features without an equivalent:

- **History panel.** DataLab-Web has no History panel and ignores the `DataLab_His` group of an HDF5 workspace saved by DataLab Desktop. Saving such a workspace again from DataLab-Web writes a new file without this group: **its desktop History is lost**. Keep the original file if you need it.
- **Edit menu:** _Recompute_, _Select source objects_ and the _Annotations_ submenu, including _Insert object title as annotation label_ (annotations stored with an object are displayed, but cannot be edited, copied, imported or exported).
- **Processing and analysis:** _Replace special values_, the batch actions running all methods of a family (thresholding, denoising, morphology, edge detection, stability analysis), the _Multi-Gaussian_ and _Multi-Lorentzian_ fits, _Extract peak positions_ and _Create signal from markers table_.
- **Settings dialog** (_File → Settings…_).

The processing menus are generated from a catalogue declared in DataLab-Web (`src/runtime/processor.py`): a function added to Sigima appears only once an entry is added to this catalogue.

## Memory and on-disk storage

This is a concept **exclusive to DataLab-Web** with no desktop equivalent. Desktop DataLab runs on 64-bit system CPython and is limited only by the machine's RAM. DataLab-Web runs on Pyodide, a 32-bit (`wasm32`) WebAssembly build whose linear heap is capped at roughly **2 GB** in practice — and, because Emscripten never returns freed memory to the browser, that heap only ever grows during a session (a page reload resets it). Loading several large images (2048²+ float64) can therefore exhaust the tab where the desktop app would not even notice.

To lift that ceiling, DataLab-Web offers an opt-in **on-disk storage mode**, toggled from the **Store data on disk** entry in the menu opened by clicking the menu-bar memory indicator:

- When enabled, the heavy NumPy array of every signal and image is **spilled out of the WebAssembly heap to disk** — specifically to the browser's [Origin Private File System](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system) (OPFS), a sandboxed, origin-scoped, browser-managed filesystem. The object model keeps only metadata resident; each array is paged back in just for the duration of the operation that needs it.
- This allows stored datasets to exceed the heap capacity, subject to disk quota, but each operation must still fit its working data in the heap. Saving an HDF5 workspace or exporting a capsule pages all spilled arrays into memory, so either can fail when the workspace exceeds the available heap. Disk round-trips also add latency.
- The OPFS store is an **ephemeral cache, not a save format**: the HDF5 workspace remains the single durable source of truth, exactly as in RAM mode. The store is cleared if you clear the site's data, and it is independent of the **File → Save to HDF5 file…** action you use to persist your work.
- The toggle is only available in **secure contexts that support OPFS** (modern Chromium / Firefox / Safari over `https://` or `localhost`); when unavailable, it is disabled and the app stays in the default in-memory mode.

The desktop application has no analogue because it never hits a memory wall of this kind: this feature exists purely to work around the browser's WebAssembly memory model.

## Phones and tablets

DataLab-Web also runs in the browser of a phone or a tablet. On a phone or a tablet (Android, iOS or iPadOS) whose touch screen is narrower than 900 px or lower than 500 px, which includes phones in both orientations and small tablets in portrait, it uses a **compact layout**:

- **One panel at a time**, chosen with the tab bar at the bottom of the screen: **Objects** (signals and images tree), **Plot** and **Properties** (object panel: properties, processing, provenance, results). Tapping an object, or creating one with a processing, shows it on the plot.
- **Menus in a drawer**, opened with the **☰** button; menus and submenus unfold under their entry.
- **Dialogs fit the screen**, and their buttons stay visible at the bottom.
- **Touch gestures on plots**: drag with one finger to pan, pinch with two fingers to zoom, double-tap to show the whole data; the toolbar of the plot offers zoom in, zoom out and autoscale.

To keep the interface usable with a finger and the memory used by the tab low, the compact layout leaves out the **Macros** and **Notebooks** panels, the **AI Assistant**, the toolbar, the guided tour, the drag and drop of objects in the tree and the editing of regions of interest with a finger.

Computers keep the usual layout, whatever the size of their window and even with a touch screen. **View → Layout** chooses the layout:

- **Automatic** (default): the compact layout on phones and tablets with a small screen, as described above, the usual layout otherwise.
- **Compact**: the compact layout on any screen, e.g. to try it on a computer. The browser remembers this choice.
- **Desktop**: the usual layout until the page is reloaded. The browser does not remember this choice, because the menus of the usual layout do not fit on the screen of a phone.

`?layout=compact` or `?layout=desktop` in the URL forces a layout for the page load. A DataLab-Web page embedded in a frame keeps the usual layout, unless its URL or its **View → Layout** menu requests the compact one.

On a phone, the first load downloads about 60 MB (Python, the scientific packages and the application) and may take a minute or more on a mobile network; the browser caches them for the next visits.

## Plugins

Built-in Python plugins live under `src/runtime/builtin_plugins/` and are discovered automatically at startup; user plugins are loaded from a local `.py` file via _Plugins → Manage plugins…_. The same dialog also lists the bundled **example plugins** (repo-root `plugins/examples/`, mirroring the desktop layout), which you can load on demand. The browser shim supports `register_computations()` and `action_for()`, but not the full desktop API: desktop welcome tiles are ignored with a warning, and recipe launchers are rejected. A wheel targeting both applications declares a Web entry point in `datalab.web_plugins`. See [Plugins](../plugins.md) for the practical guide and the list of differences.

## Macros and notebooks

See [Notebooks](../notebooks.md) for the architecture and behaviour of the notebook subsystem. Macros follow the same model: a dedicated Pyodide worker, a proxy bridge to the main runtime, structured cell results.

## Performance

Running Python in WebAssembly is not free, but the cost is moderate:
on a typical processing chain (`gaussian_filter` → `moving_median` →
`magnitude_spectrum` → `opening` → `threshold` → `blob_log`, applied to
five 1024×1024 images), DataLab-Web is **~25% slower** than the same
Sigima pipeline on native CPython.

| Backend               | Pure processing time | vs CPython |
| --------------------- | -------------------- | ---------- |
| CPython 3.12 (native) | 7.8 s                | ×1.00      |
| Pyodide in Node.js    | 9.7 s                | ×1.24      |
| Pyodide in Chromium   | 9.8 s                | ×1.27      |

**Key takeaways:**

- The browser and Node.js backends perform almost identically — the
  WebAssembly engine is the dominant factor, not the host.
- Cold-start is the main visible difference: on a cold cache, the benchmark measured ~10 s for a bare Pyodide bootstrap + Sigima install and ~30 s for the complete DataLab-Web application, vs ~2 s for native Python startup. Subsequent operations run at full WASM speed.
- The benchmark does not measure the Plotly.js rendering time, so the visualization overhead is not compared with the desktop PlotPy renderer.

In practice, for the interactive workflows DataLab-Web targets
(load 1–3 objects, apply 1–2 processings, observe), the runtime cost
is dominated by Pyodide cold-start and is invisible once the
application is loaded.

The benchmark suite that produced these numbers lives under
[`tests/benchmark/`](https://github.com/DataLab-Platform/web/tree/main/tests/benchmark)
and can be reproduced with `npm run bench:run`.
