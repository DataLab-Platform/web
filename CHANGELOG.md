# Changelog

All notable changes to **DataLab-Web** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Each pull request that introduces a user-visible change should add an entry to the `[Unreleased]` section; the release script promotes that section to a versioned heading at tag time.

## [Unreleased]

### Fixed

- **AI Assistant:** pressing Enter to confirm text composed with an input method (IME), such as Japanese, Chinese or Korean, no longer sends an unfinished prompt. Outside composition, Enter and Ctrl+Enter still send, and Shift+Enter inserts a newline (fixes [Issue #162](https://github.com/DataLab-Platform/web/issues/162)).

## [0.13.0] - 2026-12-07

### Added in 0.13.0

- **Phones and tablets:** on a phone or a tablet (Android, iOS, iPadOS) with a small screen (narrower than 900 px or lower than 500 px), DataLab-Web uses a compact layout. It shows one panel at a time (objects, plot, properties) with a tab bar, the menus in a drawer and dialogs that fit the screen; plots pan with one finger and zoom with a pinch. The Macros and Notebooks panels, the AI Assistant and the guided tour are not shown in this layout, and the Python of the Macros and Notebooks panels is not started, which saves about 1.9 GB of memory. Computers keep the usual layout, whatever the size of their window and even with a touch screen. **View → Layout** chooses the Automatic, Compact or Desktop layout, and `?layout=compact` or `?layout=desktop` in the URL forces either layout for the page load (closes [Issue #149](https://github.com/DataLab-Platform/web/issues/149)).
- **Embedded JavaScript SDK 1.1:** hosts can open data files, save workspaces, run built-in scientific tools on the selection, observe workspace changes and synchronize the theme (closes [Issue #144](https://github.com/DataLab-Platform/web/issues/144)).

### Fixed in 0.13.0

- **Narrow plot area:** in a window a little smaller than full HD, e.g. on a 1366 × 768 laptop or with a 125 % display scale, the **Plot**, **Macros** and **Notebooks** tabs were drawn over the side panel tabs, and the plot toolbar hid the plot title when hovering the plot. The tabs now shrink and show only their icons when the central area is narrow, and the plot title moves to the left or under the toolbar, which keeps its essential buttons on one row (fixes [Issue #152](https://github.com/DataLab-Platform/web/issues/152)).
- **Opening over plain HTTP:** opened over plain HTTP from an address other than `localhost`, e.g. a build opened from a phone on the local network or a deployment without HTTPS, DataLab-Web never became ready and showed _Failed to initialise Sigima — Cannot read properties of undefined (reading 'digest')_. It now starts there, with a notice explaining that storing data on disk, installing plugin wheels and saving the AI assistant API key need HTTPS (fixes [Issue #151](https://github.com/DataLab-Platform/web/issues/151)).
- **Menus — submenus:** clicking or tapping a submenu entry, such as **Processing → Fourier analysis**, closed the whole menu, so that touch screens could not reach the actions of a submenu; tapping another menu while a menu was open also closed it. A tap or a click now opens the submenu, and a second tap closes it (see [Issue #149](https://github.com/DataLab-Platform/web/issues/149)).
- **Workspace order:** reopening an HDF5 workspace now preserves the order of its groups and objects (fixes [Issue #141](https://github.com/DataLab-Platform/web/issues/141)).
- **Image comparison:** the grid now fits complete rasters into the available panel area without stretching them; the Spatial view keeps its calibrated axes.
- **Embedded JavaScript SDK:** `selectObjects()` and `setCurrentPanel()` could resolve without changing the UI when their callbacks were not wired. The iframe bridge now wires these actions and reports an error if the UI is unavailable (fixes [Issue #143](https://github.com/DataLab-Platform/web/issues/143)).

### Changed in 0.13.0

- **Processing and TIFF import — Sigima 1.4.2:** supported grayscale TIFF stacks open as separate images in file order without changing pixel values. Image normalization preserves fractional intensities and rejects normalization by a zero maximum or sum. 2D peak detection keeps the strongest nearby peaks. Physical signal regions of interest include both endpoints and select samples correctly even when X values are decreasing or non-monotonic, including in **Replace X by other signal's Y**. These changes can affect results; incompatible recorded operations are not replayed with the new rules, and stored data is unchanged. See the [Sigima 1.4.2 release notes](https://github.com/DataLab-Platform/Sigima/releases/tag/v1.4.2) for details.

### Security in 0.13.0

- **Plain-HTTP sessions:** the notice now warns against entering API keys or registry publishing tokens on a page served over HTTP. The development-server key endpoint also refuses non-local clients, even if they forge a `localhost` Host header.
- **HTML sanitization:** DataLab-Web now uses DOMPurify 3.5.1, which fixes two bypasses of its `SAFE_FOR_TEMPLATES` option. DataLab-Web does not use this option, so it was not affected.
- **Development tools:** the development dependencies (ESLint and its transitive `cross-spawn`, `minimatch`, `ws` and `zod`) are updated to fix command injection on Windows and denial of service vulnerabilities; they are not part of the published application.

## [0.12.2] - 2026-11-26

### Fixed in 0.12.2

- **DataLab logo:** on systems without the Century Gothic font, such as a fresh Windows 11 installation without Microsoft Office, the logo of the welcome screen and of the About dialog was displayed with another font. It now looks the same on every system (fixes [Issue #137](https://github.com/DataLab-Platform/web/issues/137)).

## [0.12.1] - 2026-11-18

### Changed in 0.12.1

- **Camera characterization:** the bundled plugin is now 0.3.0. Camera results display LSB; photon transfer distinguishes measured saturation from a lower bound, and the dark ramp shows which pixels contribute to the summary. Recipe versions are unchanged.

### Fixed in 0.12.1

- **Provenance of application methods:** the Provenance panel now shows the method, plugin, parameters, inputs and other outputs of a recipe result. The provenance of a subsequent processing links back to that method (fixes [Issue #131](https://github.com/DataLab-Platform/web/issues/131)).
- **JavaScript SDK and Angular integration:** changing an iframe URL while connecting could report an obsolete connection failure or accept a response from an earlier client. Pending connections are now cancelled when replaced, and only the current connection updates the Angular example's state (fixes [Issue #128](https://github.com/DataLab-Platform/web/issues/128)).

## [0.12.0] - 2026-11-16

### Added in 0.12.0

- **New workspace:** **File → New workspace** starts a clean, untitled workspace without reloading DataLab-Web. Unsaved changes and running Python code are confirmed before they are discarded or stopped; saved files and recent macros and notebooks are kept (closes [Issue #102](https://github.com/DataLab-Platform/web/issues/102)).
- **X-ray Radiography & NDT application:** DataLab-Web bundles the X-ray Radiography & NDT plugin: radiographic display, magnifications of several object planes, detector corrections, physical quantities, enhancement filters, image quality (SNR, CNR, duplex IQI) and NDT measurements (tangential wall thickness, indication detection), with simulated and real-data examples and a radiography simulator.
- **Plugin analyses:** plugins can register analyses with `register_1_to_0`, as in DataLab Desktop: the menu lists them at their menu path (in the **Analysis** menu without one), and their result tables are attached to the object.
- **Plugin instruments — restore defaults:** the window of a plugin instrument, e.g. the camera, oscilloscope or radiography simulators, has a new **Restore defaults** button, which sets the settings of the instrument back to their default values and refreshes the view ([#110](https://github.com/DataLab-Platform/web/issues/110)).
- **Replace special values:** **Processing → Level adjustment → Replace special values…** replaces the NaN, +Inf and −Inf values of signals and images, each with its own strategy (zero, constant, minimum, maximum, mean or median; interpolation, fill or deletion for signals; statistics of the neighboring pixels for images), as in DataLab Desktop (closes [Issue #122](https://github.com/DataLab-Platform/web/issues/122)).

### Fixed in 0.12.0

- **Documentation:** the user guide and SDK documentation now describe storage and transfer limits, plugin reload, notebook operations and cross-host comparison more accurately; the plugin link in the in-app guide works again (fixes [Issue #116](https://github.com/DataLab-Platform/web/issues/116)).
- **Desktop-generated plugins:** a processing plugin created by DataLab Desktop could load without adding its menu action. Compatible plugins now expose and run their registered processings and analyses, including after reload; unsupported Desktop recipe launchers are reported, and ignored welcome tiles are identified in the plugin manager (fixes [Issue #94](https://github.com/DataLab-Platform/web/issues/94)).
- **Application recipes — optional inputs:** a recipe could not be started when its proposed inputs left an optional slot empty, even when those inputs were valid. The input dialog now lets you confirm valid bindings without assigning an optional input ([#113](https://github.com/DataLab-Platform/web/issues/113)).
- **Image display of DataLab Desktop workspaces:** images opened from a DataLab Desktop workspace, or prepared by a plugin, were shown with the default colormap and range, because DataLab-Web ignored the colormap, its inversion and the LUT range stored by DataLab Desktop. They are now shown as in DataLab Desktop, and the colormap and range chosen in DataLab-Web are saved in the workspace so that DataLab Desktop shows them too.
- **Notebooks and macros — actions while Python starts:** while the notebook kernel or the macro worker was still starting, a notebook cell could run in the kernel of the next workspace when another workspace or example was opened meanwhile, running two cells left the first one queued forever with its outputs shown under the second one, and **Stop** did not cancel a macro waiting to start. Cells now run one at a time and are cancelled when their workspace is replaced, and **Stop** cancels a waiting macro ([#107](https://github.com/DataLab-Platform/web/issues/107)).
- **Guided tour — File menu:** the tour said that the browser stores recent workspaces, although it only keeps recent macros and notebooks: signals and images are lost unless the workspace is saved. The tour now says so ([#119](https://github.com/DataLab-Platform/web/issues/119)).
- **Plugin tools — `menu=False`:** a plugin declaring a tool with `PluginTool(..., menu=False)`, as DataLab Desktop allows, failed to load. As in DataLab Desktop, such a tool is now left out of the plugin's submenu of the _Plugins_ menu, the plugin placing it itself, and is still listed in the Applications dialog ([#119](https://github.com/DataLab-Platform/web/issues/119)).
- **Angular integration example:** the frame component bound its URL to the iframe as a plain string, which Angular refuses for an iframe `src`. It now marks the URL as trusted only after checking that it targets one of the trusted DataLab-Web origins listed in the component, so a crafted URL cannot load another page ([#119](https://github.com/DataLab-Platform/web/issues/119)).

### Changed in 0.12.0

- **Processing — Sigima 1.4.1:** the browser uses the published Sigima 1.4.1 release, so these operations now give the same results as in DataLab Desktop 1.4.1 (fixes [Issue #121](https://github.com/DataLab-Platform/web/issues/121)):
  - **X-Y mode** uses only the common interval of the two signals (non-overlapping signals are refused), keeps only the samples within the region of interest of the first signal, takes the labels and units of the Y axes, refuses signals with different X units and pairs signals sharing the same X grid without interpolation; **Replace X by other signal's Y** also keeps only the samples within the region of interest;
  - **quadratic interpolation and resampling** pass through the samples;
  - the **enclosing circle** contains all the selected pixel centers, in physical coordinates; on signed integer images with a wide range of values, the enclosing circle, contour detection and 2D peak detection no longer give wrong results;
  - the **pulse features** of a negative pulse report the signed offset; the **flat-field correction** of an integer image gives floating-point values, and fails explicitly when a pixel to be corrected has a zero flat-field value;
  - the **magnitude spectrum and power spectral density of images in decibel** no longer depend on the unit of the image; the **Absolute value** option of the **Gaussian frequency filter** is applied; the **cardinal sine** signal uses the definition `sin(u)/u`.

  Calls of these operations recorded with Sigima 1.4.0 in workspaces or capsules are reported as not verifiable instead of being replayed with different results; stored data is not changed.

- **JavaScript SDK — typed arrays are copied by default:** `addSignal`, `addImage` and `call` no longer detach (empty) the typed arrays of the host page: they are copied, so the page can keep using them, and two arrays sharing one buffer (e.g. X and Y views of the same buffer) no longer fail with a `DataCloneError`. The new `transferArrays: true` client option keeps the zero-copy transfer for large data: the arrays are then detached once sent, and a shared buffer is transferred once ([#119](https://github.com/DataLab-Platform/web/issues/119)).

## [0.11.1] - 2026-11-12

### Fixed in 0.11.1

- **Notebooks and macros — background Python workers:** opening a workspace, a capsule or an application example started a new notebook kernel while the previous one kept running in the background, so that a long session piled up hidden Python instances and used more and more memory. The Python workers of the previous workspace are now stopped, and those in which no code ran yet are kept as they are, so that opening several workspaces or examples in a row no longer restarts Python each time ([#100](https://github.com/DataLab-Platform/web/issues/100)).
- **Notebooks — Restart kernel:** **Restart kernel** did not restart an idle kernel: the variables of the previous cells were kept, although the cell counters were reset. The kernel is now always restarted with an empty namespace ([#100](https://github.com/DataLab-Platform/web/issues/100)).
- **Notebooks and macros — slow or busy networks:** when the download of Python or of a Python package failed (e.g. several Python workers loading the same files on a first start), the notebook kernel or the macro worker could stay loading forever. Failed downloads are now retried, and a worker that fails or stalls while starting is replaced by a fresh one ([#100](https://github.com/DataLab-Platform/web/issues/100)).
- **Remote control — `reset_all`:** resetting the workspace from a page embedding DataLab-Web (`reset_all`) logged errors about the deleted objects, because the plot was refreshed for the objects that were selected before the reset. The selection of deleted objects is now dropped first ([#100](https://github.com/DataLab-Platform/web/issues/100)).
- **Macros and notebooks — Recent… counter:** once the recent cache was full, adding a macro dropped the oldest entry from the cache, but the **Recent… (n)** button still counted it and its menu still listed it. The counters of the Macros and Notebooks panels now follow every change of the cache ([#100](https://github.com/DataLab-Platform/web/issues/100)).
- **Signal plot:** the application no longer goes blank when you leave a signal that shows an analysis result drawn on the plot (such as a full width at half-maximum), for example to open the Images panel.
- **User guide links:** the links to the Plugins and Notebooks guides on the Differences from desktop page now work both on GitHub and in the in-app user guide ([#96](https://github.com/DataLab-Platform/web/issues/96)).
- **Documentation:** the README, the user guide, the developer guides and the SDK guide now match the application ([#93](https://github.com/DataLab-Platform/web/issues/93)): limits of plugin compatibility with DataLab Desktop, curated processing menus, desktop features not available in DataLab-Web (the History of a desktop workspace is lost when it is saved again from DataLab-Web), actual menu and button labels, and the `model-changed` event of the SDK. The README demo animation is displayed again, and the Angular integration example now refreshes its object count (it listened to an event that is never sent).

## [0.11.0] - 2026-11-07

### Added in 0.11.0

- **Instrument window — New group option:** a **New group** option, next to **Acquire**, lets you choose whether each acquisition goes to a new group, as before, or to the current group of the panel. With the option off, the next acquisitions accumulate in the group of the previous one, until you select another group; a new group is still created when the panel has no current group. Each instrument sets the default state of the option, and your choice is remembered for each instrument.

### Fixed in 0.11.0

- **Plugin instruments:** instrument plugins can now prepare and release their resources through `open()` and `close()`. A failed opening is reported and retried on the next request; closing a window or unloading its plugin releases the instrument.
- **Security — opened notebooks:** an opened `.ipynb` file can no longer change the look of DataLab-Web, cover it or contact a remote server. Its markdown cells and its HTML and SVG outputs are now displayed in their own isolated block: their styles no longer apply to the rest of the interface, and content positioned over the whole window stays inside the block, so it cannot hide commands or imitate a DataLab-Web dialog. Form fields are removed, and nothing is loaded from the network (remote images, style sheets, fonts or backgrounds), which prevents a notebook from tracking its opening. Images embedded in the notebook and the tables and styling of Sigima results are displayed as before.
- **Unsaved changes:** several edits did not mark the workspace as modified, so closing or reloading the page discarded them without warning: editing signal or image values in the _Data_ array editor, duplicating objects, moving an object up or down, pasting or importing a region of interest, changing the resampling method of an image, plotting analysis results, committing an interactive fit, importing nodes from an HDF5 file and running a plugin menu action. They now mark the workspace as modified, like the other edits.
- **On-disk storage — failed writes:** when the browser refused to write an object to disk (storage quota exceeded, write error), the object lost its data: it had already been removed from memory. The object now stays in memory with its data, and the error is reported. An interrupted write no longer replaces the previous on-disk copy either.
- **On-disk storage — incomplete transfers:** an object whose data the browser wrote to disk only partly was considered stored and removed from memory, so that it was later read back with missing values; a partial read also gave missing values without error. Incomplete writes now fail like other write errors, so that the object keeps its data in memory, and incomplete reads are reported as errors.
- **On-disk storage — several tabs:** with DataLab-Web open in two tabs in on-disk storage mode, switching one tab back to memory storage or replacing its workspace deleted the data stored on disk by the other tab, whose objects could then no longer be displayed or processed. Each tab now keeps its data in its own storage area; the areas of closed tabs are reclaimed when the on-disk mode is next enabled.
- **On-disk storage — enabling the mode:** when **Store data on disk** (in the menu of the memory indicator) could not be enabled (storage refused by the browser, as in the private windows of some browsers, or data that could not be written), DataLab-Web was left halfway: the toggle still showed memory storage, some objects were kept on disk, later operations were reported as failed although they had been applied, and a further attempt reported the mode as enabled while nothing was stored on disk. A failed attempt now leaves every object in memory, as before, and the mode can be enabled again once the cause is fixed.
- **On-disk storage — operations reported as failed:** in on-disk storage mode, when the browser refused to write the result of an operation to disk (storage quota exceeded, write error), the operation was reported as failed although it had been applied, so that running it again applied it twice. The operation now succeeds: the objects that could not be written stay in memory with their data, a warning reports the storage error once, and these objects are stored on disk by a later operation when possible.
- **HDF5 import — complex and integer data:** single-precision complex signals (`complex64`) lost their imaginary part, and unsigned 32-bit images were clipped to 2 147 483 647. Complex data is now imported as complex objects and integer data keeps its values exactly (images with large values become 64-bit floating-point images); a warning now reports integers beyond 2⁵³, which cannot be represented exactly. Previews show the real part of complex data.
- **HDF5 browser — broken links:** files containing a link to a missing object or to a missing file (e.g. synchrotron master files without their detector files) could not be opened at all. Broken links are now skipped and the rest of the file can be browsed and imported.
- **HDF5 browser — link cycles:** files containing a group linked into itself or into one of its subgroups were browsed down to a hundred phantom levels, or took too long to open. Such links back to a parent group are now skipped; other aliases are still shown at each of their paths.
- **HDF5 browser — large files:** opening an HDF5 file no longer reads every dataset entirely, including those that cannot be imported (e.g. 3D cubes): datasets are described from a small sample, and their data is read only when previewed or imported. Large files open faster and with much less memory.
- **Embedding — message origins:** the JavaScript SDK accepted responses and events from any document loaded in the DataLab-Web iframe, and DataLab-Web sent its events to host windows whatever document they showed. The SDK now only accepts messages from the configured `targetOrigin`, and DataLab-Web sends its responses and events to the origin from which each host window made its requests.
- **Object list — readability of object references:** in the signal and image lists, the identifier of each object (`#…`) and the links to other objects or groups in titles were hard to read on selected rows, in the light and dark themes: on the current object, the links had the color of the title, so that only their underline told them apart, and the links vanished under the mouse pointer. Selected rows and groups now use a lighter selection color, on which titles, identifiers and links stay readable; links keep their own color and are always underlined, also under the pointer and when reached with the keyboard, and the current object is marked by a bar on its left edge.
- **Image viewer — pixel positions:** images were drawn half a pixel off their coordinates: the first pixel started at the image origin instead of being centered on it, as in Sigima and DataLab desktop. Regions of interest, analysis results, the profile crosshair and the statistics rectangle therefore appeared shifted by half a pixel relative to the computed pixels, and the value shown when hovering the image could be that of the neighbouring pixel. Each pixel is now centered on its coordinates in the image viewer, the multi-image views and the processing preview, so overlays, read-outs, cross-sections and statistics match the computations exactly. The default regions of interest and areas to erase are centered on the image, and the preview of _Create ROI grid…_ now shows the same whole-pixel cells as the created regions of interest. Cross-sections and statistics also work on images with non-uniform coordinates.
- **Image viewer — blurred pixels when zooming in:** since version 0.6.1, zooming in on an image showed blurred pixels, each one fading into its neighbours, so that close values could not be told apart. Zoomed-in pixels are now drawn as sharp squares (nearest pixel, as in DataLab desktop) in the image viewer, the _Spatial_ multi-image view and the processing preview, in every browser and in the images exported from the plot. Zoomed-out images are displayed as before.
- **AI Assistant — Save to Macros:** since version 0.10.0, clicking **Save to Macros** under a macro proposed by the AI Assistant showed "Saved ✓", but the macro did not appear in the Macros panel; each click added another hidden macro to the workspace. The saved macro now opens in the Macros panel, which is brought to the front, including from a conversation reopened from the history.
- **AI Assistant — macros written as text:** asked to write a macro, the assistant could answer with the code in its reply, without any **Save to Macros** button, in particular for curves its creation tools cannot produce (super-Gaussian, Lorentzian, polynomial…), which it was told to create without a macro. The assistant now proposes such macros through its macro tool, without running them unless asked (the approval dialog says so, and approving such a macro never auto-approves a macro that runs), and a **Save to Macros** button is also offered under each Python code block of its replies; the macros saved from a reply with several code blocks are numbered after the request they answer (e.g. _Plot two curves (2)_), so they can be told apart in the Macros panel.
- **AI Assistant — macro output:** the assistant received an empty result when reading back the output of the last macro it ran.

### Changed in 0.11.0

- **Bundled applications:** Camera and Pulse have been updated to 0.2.1. Application links pinned to version 0.2.0 must be updated to 0.2.1 because links require an exact plugin version.
- **Plugin compatibility:** portable plugin wheels requiring DataLab 1.4 can now be installed when their other dependencies are available. The host remains a browser subset and does not provide Qt-dependent Desktop APIs.
- **Processing and capsules:** the browser uses the published Sigima 1.4.0 and DataLab-Capsule 0.2.0 releases.
- **Data locality:** the README now states precisely what stays local: processing never requires sending data anywhere, and the network services that can be enabled (AI assistant provider, capsule registry) are named.
- **Image regions of interest and coordinates:** image computations now follow Sigima 1.4. A region of interest selects the pixels whose centers lie inside its shape, boundary included: a rectangle whose bounds lie on pixel centers now includes one more row and column, and polygon vertices are no longer rounded to whole pixels. ROI grids are made of whole pixels, the center of an image (e.g. the default center of a radial profile) is the center of its pixel grid, and flips and rotations move regions of interest, annotations and analysis results with the pixels. Regions of interest saved earlier are not converted: they select pixels according to these rules when they are used again.
- **Image profiles in physical coordinates:** line, segment, average and radial profiles are now defined in the physical coordinates of the image, like regions of interest and analysis results, instead of pixel indices (Sigima 1.4). The profile dialog places its shape on the pixel centers used by the computation, and the X axis of the resulting signals holds physical coordinates or distances with the unit of the image axes. The radial profile is circular on images with rectangular pixels or non-uniform coordinates; segment and radial profiles are refused when the X and Y units of the image differ, and coordinates outside the image are refused instead of being moved to its edge. Scripts and macros must use the new parameter names (`y`/`x`, `x1`/`y1`/`x2`/`y2`, `xc`/`yc`); profile computations recorded in earlier workspaces are reported as not verifiable instead of being replayed. On images without calibration, results are unchanged.
- **Releases:** each GitHub release now provides a `SHA256SUMS` checksums file and build provenance attestations for the app and SDK tarballs, which can be checked with `gh attestation verify`, and the online version is deployed from the static bundle of the released app tarball, so it is exactly the released version. Release candidates (`vX.Y.Z-rcN`) are published as GitHub pre-releases.

## [0.10.0] - 2026-10-20

### Added in 0.10.0

- **Brightness and contrast:** a Fiji-style image processing now combines a live histogram with synchronized minimum, maximum, brightness and contrast controls, deterministic Auto and Reset actions, ROI-aware remapping, and optional live preview. One input window is initialized from the first selected image and applied to the full selection; every result retains its source image's output range.
- **Optional processing previews:** compatible signal and image processings
  can now render a temporary result while their parameters are edited. The
  preview is disabled by default, reuses the already-loaded computation worker
  without changing the workspace, supports bounded numeric sliders and
  image-profile geometry, and is discarded on Cancel or Escape. For a single
  source, OK reuses a completed current preview once; stale, running and
  multi-selection previews fall back to normal processing.
- **Add metadata:** _Edit > Metadata > Add metadata…_ can now extract the value from the formatted text with a regular expression, for example an exposure time or a shot number read from object titles. Objects without a match are left unchanged unless you ask for an error, a scale factor converts numeric values (e.g. milliseconds to seconds), and a live preview shows the resulting values. Keys may contain dots and hyphens, as used by plugin keys, and a **Known keys** list copies a key already present on the selected objects. Invalid settings are reported and the dialog reopens with your entries.
- **Application tools:** applications can now offer tools, listed in a **Tools** section of the Applications window and in their _Plugins_ submenu, and enabled only when the selection suits them. Instrument tools open a window with a live view next to their settings, and add each acquisition to a new group. The bundled Camera and Pulse applications use it for a scientific camera simulator and an oscilloscope simulator, whose acquisitions are ready for their methods.
- **Workspace provenance:** DataLab-Web records how each result was obtained (processing or analysis, all its parameters, the exact content of the objects used, regions of interest, the X alignment applied to signals on different grids, the global options read by the computation, software versions), in RAM and on-disk storage modes alike. Every Sigima operation is identified, signals and images of every numeric type (float32, complex…) are covered, and an analysis that finds nothing is recorded as such. The record is saved with the HDF5 workspace and read back by DataLab-Web and DataLab Desktop, which record the same scenario identically. Workspaces saved by earlier versions keep their processing history as stored, without inventing anything.
- **Workspace capsules:** _File > Workspace capsule…_ exports the workspace with a description of its provenance (a `.dlcapsule` file), optionally as a revision of the capsule it was opened from (also after the workspace was saved and opened again), with the workspace included or referenced by an address. A received capsule can be inspected without being opened: its integrity is checked from its files, apart from the verification reports and reviews supplied with it, whose verdicts remain their authors' claims. Once opened, each recorded processing or analysis of a qualified Sigima operation (all of them but the phase spectrum) can be recomputed in the browser and every result compared with the stored one, exactly or within the tolerance declared for the operation (an input whose regions of interest alone changed since, e.g. regions created by a detection, is recomputed on a copy carrying the recorded ones); the verdict, the reason of a refusal and the detail of each result found different are shown as translated text, with the same codes as DataLab Desktop; reviews of a revision can be written and revisions compared, with scientific, presentation, storage, environment and attachment changes listed apart. DataLab Desktop offers the same dialog, and both editions rely on the same checks of DataLab-Capsule, so a capsule gets the same answers in either edition.
- **Capsule attachments:** light files (a protocol, notes, a small table) can be attached to a capsule, are listed with their size and fingerprint, and are saved only on request, never opened. A child revision does not copy its parent's attachments; the export says so.
- **Capsule registry (optional):** a _Registry_ tab connects to a DataLab-Capsule registry to publish a capsule's description, attachments and reviews, list revisions and retrieve one. Everything it returns is checked in the browser; without a registry address nothing changes.
- **Provenance of a result:** a _Provenance_ tab in the side panel shows, for the selected object, the recorded execution that produced its current content, its parameters and inputs, and, step by step on demand, how each input was itself produced, as it was at the time (e.g. the sigma actually used, even if the input was filtered again since). _Check data_ compares the object, its direct inputs and the earlier steps shown with their recorded states without computing (arrays stored on disk are reported as not checked rather than loaded; a deleted input is reported at once), _Verify computation_ recomputes the selected step separately without changing the workspace, and _Go to object_ selects the object that holds an input today (it may have changed since the computation). Deleted, modified or unavailable inputs are reported as such; nothing unknown is invented. Each step names the software that recorded it (DataLab Web or DataLab Desktop).
- **Processing restored from the provenance:** the _Processing_ tab restores the recorded call of the selected result, including operations combining several objects (difference of two signals, average of several images…), with every input in order and its role, whether the workspace was saved by DataLab-Web or by DataLab Desktop. When the processing cannot be applied again (e.g. an input was deleted), the tab says why.
- **Appending a workspace (API):** `openWorkspaceHdf5(…, replace = false)` and `openWorkspaceCapsule(…, replace = false)` return a `provenance_notice` when the file held provenance, which is not imported (the current record is kept, appended objects never inherit the provenance of another object, and their later processing is recorded); `workspaceHasProvenance(bytes)` tells beforehand. The interface itself always opens workspaces replacing the current one.
- **User guide:** a _Provenance and capsules_ page follows the usual path (process and save, see where a result comes from, check and verify it, exchange a capsule with DataLab Desktop) and states what provenance does not do. The user guide is now loaded when first opened, which keeps its pages out of the initial download.

### Changed in 0.10.0

- **Processing catalogue:** the pattern of each processing (one or several inputs, operand) and the panel receiving its result now come from the Sigima operation declarations, shared with DataLab Desktop, instead of being guessed from function signatures.
- **Applications:** each method now shows the inputs it expects and a live status telling whether the current selection can be analyzed, and why not. _Run on selection…_ runs a ready method directly and asks for the input assignment only when it is ambiguous or invalid; the assignment dialog describes each input, flags objects lacking required metadata, and checks the chosen objects before _Continue_. Examples are listed under the methods they are designed for: _Try with this example_ opens the example and runs the method with prefilled parameters. One example may serve several methods, and examples designed for no method are listed as datasets.
- **Applications window:** the strip between the application list and the application page hides the list, or shows it again; the window shrinks or grows accordingly and remembers this choice. The application page now scrolls on its own, so the list and the run status stay in view.
- **Application methods:** the methods and datasets of an application now form an accordion. One section is open at a time (the deep-linked method, or else the first one), and a colored dot shows whether each method can run on the current selection without opening it.
- **Application metadata:** when required metadata are missing, the status of a method points to _Edit > Metadata > Add metadata…_, whose **Known keys** list now also offers the keys expected by application methods. The status is updated as soon as objects are modified, and long keys no longer widen parameter dialogs.
- **Welcome page:** the "NEW" badge on the release notes entry has been removed.
- **Histogram range editors:** generic parameter intervals now respect linked numeric constraints and read-only states. Brightness and contrast retains its specialized controls, including exact float64 window editing outside the source image's observed range.
- **Guidata compatibility:** browser runtimes now require guidata 3.16 and use the native async DataSet backend and JSON Schema exporter introduced in guidata 3.15. The former backend backport has been removed; a focused compatibility patch preserves the `FloatArrayItem` sizing and numeric-parity hints required by browser editors.
- **Licence:** the BSD 3-Clause licence of DataLab-Web is now stated in a `LICENSE` file at the root of the repository, and included in the application and SDK tarballs of each release.

### Fixed in 0.10.0

- **Older workspaces in disk storage mode:** verifying an old processing record now gives its normal explicit refusal instead of an error, without loading arrays or running a calculation. Added objects that reuse a deleted object's identifier are not loaded as its former inputs or references.
- **Capsule exports and revisions:** the dialog keeps an export active through inspection, revision recording and refresh. Tabs cannot interrupt a running operation, and a late initial read no longer hides newly exported revisions when selecting capsules to compare.
- **Refusals across the worker:** when a two-signal operation is refused (for example an operand that does not cover the source grid), the reason and its code are now always shown, including in worker mode, and nothing is computed.
- **Plugin and macro dialogs:** fields enabled by another option, and values computed from other fields, now update while the dialog is open; they previously stayed frozen until the dialog was closed.
- **Parameter forms:** a checkbox that has only its own text, as in DataLab Desktop, no longer shows its internal field name as a label.
- **Saving the workspace:** _File > Save to HDF5 file…_ now asks for the file before preparing the workspace, and when the browser refuses to write the chosen file (for example a policy of a managed computer), the workspace is downloaded instead of the save failing with an unhandled error.
- **Side panel tabs:** in a narrow side panel, the tabs no longer overflow it (they covered the central area and could shift the layout): inactive tabs show their icon only, with their name as a tooltip.
- **Capsule size limits:** the workspace file supplied for a capsule that references it is now refused before being read when it exceeds the browser limit (256 MiB), like the capsule itself. Exporting a capsule that the browser could not open again (workspace, archive or manifest over its limits) is refused with the reason instead of producing the file.
- **Security — opened notebooks:** HTML and SVG outputs stored in an opened `.ipynb` file are now sanitized before being displayed. A crafted notebook could previously run scripts in DataLab-Web as soon as it was opened, without running any cell. Tables and styling of Sigima results are displayed as before.
- **Store data on disk:** with **Store data on disk** enabled, selected signals and images are displayed with their actual data again, instead of an empty one-point curve or a blank pixel. Processing dialogs initialized from the selected object (e.g. _Brightness and contrast_, _Radial profile_, _Zero padding_, _Resampling_), the _Processing_ tab, application methods (their readiness status and their run), application tools and plugin menu actions now work on the actual data instead of placeholder zeros.
- **Store data on disk — macros and disk space:** an object replaced by a macro (`proxy.set_object`) keeps its new data instead of reverting to its former content the next time it is read, and the objects added by macros, plugins, imports or application runs are moved to disk like the others. Deleting a group, resetting the workspace or opening an application example now frees the disk space of the deleted objects.
- **Macros:** objects added, replaced or deleted by a macro, and groups created by a macro, are now applied in order with the other operations of the workspace and mark it as modified.
- **Side panel tabs:** as in DataLab Desktop, selecting another object now shows its _Properties_; the _Creation_ or _Results_ tab is shown once for the object just created or analyzed, instead of being forced again on every object selected afterwards. _Go to object_ in the _Provenance_ tab keeps the _Provenance_ tab, so that the provenance of an input can be followed step by step.
- **French translation:** parts of the interface stayed in English when French was selected: the side panel (status and buttons of the editing forms, _Results_ tab, detached panel) and the _Add metadata_ and _Paste metadata_ dialogs (labels, descriptions and preview). They are now translated.

## [0.9.0] - 2026-08-11

### Added in 0.9.0

- **Environment report:** Help now exposes a copyable diagnostic snapshot with
  the DataLab-Web build, browser capabilities, Pyodide runtime, and installed
  Python distributions, without including workspace data.
- **Synthetic radiograph spike:** the bundled NDT demo now contains a
  deterministic thickness-varying background, detector noise and artifacts,
  compact and linear indications with varied geometry and contrast, and a
  declared overlap. Versioned JSON ground truth is preserved in the image
  metadata for algorithm-development tests. The data is explicitly synthetic;
  it does not validate radiographic realism, inspection performance, or
  standards compliance.
- **Validated Applications deep links:** documentation and product pages may
  open the bundled Camera quickstart or Pulse 500-shot demo by declaring the
  exact plugin, plugin version, recipe, recipe version, and example in the
  URL. DataLab-Web compares the request with the compatibility manifest loaded
  from its own bundle before replacing the workspace; unknown, unverified, or
  mismatched workflows show an explicit error and never trigger an implicit
  Python package installation.
- **Explicit Camera plugin bundle:** the Web runtime now ships the independent
  Camera characterization package as a versioned, SHA-256-checked wheel and
  can open its packaged HDF5 quickstart through the existing browser byte-I/O
  path. Its 96 x 128 dark frames now expose readout banding, amplifier glow,
  and defects, while its flat frames remain uniform-field acquisitions with
  vignetting, dust shadows, PRNU, and shot noise. Its shared recipe commits
  signals, images, anchored metrics, and
  provenance transactionally; a Chromium/Pyodide gate verifies a visible
  response curve, PRNU map, result table, and bounded demo-workspace memory.
  The separately reviewed manifest reports `verified` for the pinned
  DataLab-Web 0.9.0 / Pyodide 0.26.4 compatibility matrix.
- **Explicit Pulse plugin bundle:** the runtime now ships the independent Pulse
  characterization package as a versioned, SHA-256-checked wheel. Its shared
  recipe transactionally commits amplitude, raw-mean, aligned-mean, metrics,
  and provenance outputs for selected signals. A deterministic 500-shot
  Chromium/Pyodide gate verifies all visible outputs, six explainable status
  classes, 489 aligned shots, exact retained-array growth, and bounded WASM
  memory before the pinned compatibility manifest reports `verified`.

### Fixed in 0.9.0

- **Pyodide startup with scikit-image:** the runtime now loads Pillow
  explicitly before importing Sigima, avoiding a startup failure when
  Pyodide's scikit-image package omits Pillow from its dependency metadata.
- **Signal memory accounting:** the memory indicator no longer counts a
  signal's Y array twice through its equivalent `data` property, so retained
  workspace bytes now reflect the actual X/Y storage.

## [0.8.0] - 2026-08-07

### Added in 0.8.0

- **Demo workspace deep links**: the application can now be opened with a workspace already loaded, via the `?preload=` URL parameter (e.g. `…/web/?preload=demos/ndt.h5`). The workspace is fetched at startup once the runtime is ready; only same-origin files are accepted, so a link cannot make the app load data from a third-party server. Three demo workspaces (spectroscopy, photonics/laser, non-destructive testing) are shipped under `demos/` and back the "try it in your browser" links of the documentation's new use-case pages.
- **Startup panel selection**: the `?panel=signal` / `?panel=image` URL parameter opens the application directly on the requested panel. In addition, after a `?preload=` deep link the application automatically switches to the only non-empty panel, so a workspace containing only images no longer lands on an empty Signal panel.
- **Mixed signal axis groups**: selected signals may now be organized so related curves share one axis while other curves remain on separate vertical or horizontal axes. Compatible X axes stay synchronized, and each selection's organization is restored locally when the same workspace objects are selected again.

## [0.7.0] - 2026-08-03

### Added in 0.7.0

- **Multi-signal plot layouts**: several selected signals can now be displayed as an overlay, as vertically stacked plots with a shared X axis, or as horizontal side-by-side plots. The arrangement is available from the **View** menu and is remembered across sessions.

### Changed in 0.7.0

- **Gaussian, Lorentzian and Voigt interactive fits**: amplitude now consistently means signed peak height above the baseline, in the signal's Y units. Committed fit curves store versioned Sigima parameters, and both the main Pyodide runtime and computation workers require Sigima 1.1.6 or later so an older area-based model cannot be loaded silently.
- **Large-signal rendering**: dense curves now use viewport-aware level-of-detail rendering that keeps interaction responsive from 10,000 to 1,000,000 samples while preserving extrema, NaN gaps and endpoints; zooming in restores the exact samples for the visible range.
- **Large-workspace responsiveness**: plots avoid redundant redraws, multi-image spatial views rasterise each image to the available display budget, and object properties load bounded previews before fetching full arrays on demand. Cached summaries and atomic selection snapshots also reduce repeated Pyodide transfers when navigating between objects.
- **Startup performance**: the initial interface now defers the Pyodide runtime, Plotly views and code editors until needed, while preloading the primary plot during runtime startup. A build-time size budget protects the smaller initial JavaScript bundle from regressions.

### Fixed in 0.7.0

- **Interactive fit commits**: piecewise exponential fits and the other interactive fit types now store validated Sigima metadata, so committed fit curves can be re-evaluated reliably.
- **Object tree navigation**: creating, importing or processing an object now expands its group when necessary and scrolls the new object into view.
- **Plot title editing**: unreliable direct editing inside Plotly charts is now disabled, preventing temporary title changes that were lost or left the chart out of sync; object and axis titles remain editable from their standard property controls.
- **Multi-image spatial zoom**: zooming into the current image now restores its native pixels instead of remaining limited to the 512-pixel multi-image preview resolution.
- **Signal level-of-detail rendering**: dense curves now keep their display point budget aligned with the final plot width after panels resize, avoiding unnecessary points while preserving narrow extrema.
- **Signal, image and HDF5 imports**: importing an object now switches to its matching panel before selecting it, avoiding transient internal errors when an image was imported while the Signals panel was active.

## [0.6.3] - 2026-07-18

### Changed in 0.6.3

- **Image contrast**: images now open with outlier-eliminated contrast by default — the highest and lowest 1% of pixel values (2% total) are excluded from the initial colour range — instead of stretching the full raw min/max, which could wash out the image when a few extreme pixels were present. This matches DataLab desktop's default behavior. The **Auto** button in the contrast panel now resets to this same range rather than the raw data extrema; the contrast sliders still let you reach the full range if needed.
- **Save file / Save signal / Save image…**: on Chromium-based browsers (Chrome, Edge, …), this now opens the native "Save as…" dialog so you choose the destination folder, filename and extension directly — the browser equivalent of DataLab desktop's save dialog — instead of only prompting for a file extension and downloading silently. The same native dialog is now used for exporting metadata, ROIs, HDF5 workspaces, macros, notebooks and AI assistant conversations. On browsers without this API (Firefox, Safari), saving still falls back to downloading into the browser's Downloads folder, but a brief on-screen notification now confirms the file name and destination so it is no longer unclear whether (and where) the file was saved.
- **Save to directory…**: on browsers without a folder-picker API, you are now warned beforehand that each file will be downloaded individually into the Downloads folder, instead of silently falling back to that behavior.
- **Image toolbar**: the grid toggle and the resampling selector are now aligned and sized consistently with the colormap and invert controls.

### Fixed in 0.6.3

- **Saving and opening TIFF images**: saving (or opening) an image in TIFF format no longer fails with an internal `No module named 'tifffile'` error. The library required for TIFF support is now installed alongside the rest of the scientific stack at startup, so `.tif`/`.tiff` files can be written and read like any other image format.
- **Command palette search**: short queries no longer flood the results with unrelated commands. Typing `rota` (looking for _Rotation_) used to also match entries like _Import annotations_, _Polynomial calibration_ or _Horizontal projection_, because the search accepted any command whose letters appeared in order, however scattered. The search now keeps only commands that either contain the query as-is or match it word-by-word (initials), so results stay relevant while still finding commands like `fft` or `fan` → _Fourier analysis_.
- **HDF5 files converted from HDF4**: opening an HDF5 file produced by `h4toh5convert` no longer breaks the Properties panel (with a `could not be cloned` error) nor the display of imported signals and images. Such files carry HDF5 object-reference attributes (e.g. `DIMENSION_LIST`) that could not be transferred out of the computation worker; these attributes are now shown as plain text instead, so the data imports and displays normally.
- **Opening plain HDF5 files**: opening a regular (non-DataLab-workspace) HDF5 file no longer fails with an internal `ArrayBuffer already detached` error before the HDF5 browser could open. Such files now open in the HDF5 browser as expected, so you can pick which datasets to import.

## [0.6.2] - 2026-06-26

### Added in 0.6.2

- **Cancellable batch processing**: when you apply a processing to several selected signals or images at once, it now runs object by object through the progress dialog, whose **Cancel** button (or the **Esc** key) stops it at the next object — keeping the results already computed. Single-object operations and aggregations (which are a single computation) are not interruptible.
- **Busy indicator for long computations**: a single processing that takes more than a moment (e.g. a moving median on a large image) now shows a "Computing…" dialog with an animated bar, instead of only greying the interface.
- **Test data loading in Test Data plugin**: the bundled _Test Data_ plugin now offers menu actions to load a set of standard test signals and images (sine, Gaussian, dot matrix, …) directly, making it easy to explore processing features without importing external files.

### Changed in 0.6.2

- The Pyodide runtime now runs in a background worker **by default**, keeping the interface responsive while computations run. The previous in-thread runtime remains available as a fallback via `?runtime=main` (see [doc/troubleshooting.md](doc/troubleshooting.md)).

## [0.6.1] - 2026-06-26

### Added in 0.6.1

- **AI assistant from the welcome screen**: the welcome screen now offers an **Ask the AI assistant** entry that opens (and expands) the built-in assistant panel directly, so you can start chatting to inspect, create and process your data without hunting for the panel.
- **Image grid toggle**: the image viewer gained a grid toggle whose state is remembered across single-image and multi-image spatial views.

### Changed in 0.6.1

- Macros are no longer silently bulk-restored from the cache on a cold start: like notebooks, they are now reachable through the **Recent…** menus, and pristine template macros are no longer cached. The cold-start banner now points to the **Recent…** menus accordingly.
- Reduced the horizontal clutter of the menu bar and top UI for a cleaner layout.

### Fixed in 0.6.1

- Image regions of interest now update live while you move or resize them with the mouse, instead of only refreshing when the drag ends.
- Reworked image panning and zooming: box-zoom now sticks on release, panning works reliably on image traces (including fixing an inverted vertical pan and keeping square pixels), and the multi-image spatial overlay re-fetches the selected images' coordinates so it updates correctly.

## [0.6.0] - 2026-06-24

### Added in 0.6.0

- **Command palette**: a VSCode-style searchable overlay (opened with **Ctrl/Cmd+K** or the menu-bar button) lists every menu command by its localised path, with fuzzy search and full keyboard navigation, so any action can be found and run without hunting through the menus.
- **Toolbar**: a quick-access toolbar above the plot exposes the most common actions (metadata editing, ROI management, …) as buttons, mirroring DataLab desktop's toolbar.
- **Non-modal ROI editor**: region-of-interest editing now happens in a docked panel that keeps the plot fully visible, replacing the old full-screen modal dialogs that hid the data. It offers a compact ROI list, a single form editing the selected ROI, **draw** buttons that arm the matching plot tool (rectangle, circle, polygon, segment) — usable even when no ROI exists yet — and live two-way sync between the form and the plot overlay.
- **ROI clipboard**: ROIs can now be copied, pasted, imported and exported, making it easy to reuse the same regions across several signals or images.
- **Image profile extraction**: horizontal and vertical line profiles can be extracted interactively from the image viewer, with a freeze state that pins the current profile while you keep exploring the image.
- **Image spatial overlay multi-view**: a spatial overlay view places several images in a shared coordinate system and automatically switches to spatial mode when a geometry tool is used, preserving the current multi-selection after distributing images on a grid or resetting their positions.
- **Processing error dialog**: when a processing or analysis call fails, a copy-pasteable modal now surfaces the full traceback and the context of the failed request instead of failing silently; the traceback is still logged to the browser console.
- **Example plugins**: the _Plugins → Manage plugins…_ dialog now offers a set of bundled example plugins (ported from DataLab desktop) that you can load on demand to explore the plugin API — menus, submenus, message/question/parameter dialogs and a custom image processing.

### Changed in 0.6.0

- Signal ROIs now draw dashed boundary lines marking the region extent, making the selected interval easier to read on the curve.
- The image **Erase area** action moved into the **Processing** menu with a clearer icon, and several ROI-related labels were reworded for clarity.
- The signal plot legend was repositioned and restyled for better readability.
- Edit actions now target the appropriate group selection when operating on objects inside groups.
- The **Plugins** menu now lists plugin-contributed actions first and groups the **Manage plugins…** / **Reload all plugins** entries (now shown with icons) at the end, mirroring DataLab desktop.

## [0.5.0] - 2026-06-12

### Added in 0.5.0

- **Large-image level-of-detail (LOD) rendering**: the single-image viewer now rasterises only the visible viewport at a stride matched to the current zoom, so panning and zooming very large images (4096²+) stays responsive instead of re-rendering the full array on every interaction. Profiles, statistics, histograms and hover read-outs continue to read the full-resolution data, so accuracy is unchanged.
- **Memory indicator and reclamation**: the menu bar shows live memory usage — both the Pyodide WebAssembly heap and the data currently held by the workspace. Clicking the indicator opens a menu gathering the memory-related actions: a **Store data on disk** toggle and a one-click **Free memory** action to reclaim memory that is no longer in use.
- **Metadata editing menu**: a new **Edit → Metadata** submenu groups the metadata actions and adds a **Copy titles** action (mirroring DataLab desktop's "Copy titles to clipboard").
- **Delete all**: a new action removes every group and object at once, behind a confirmation prompt.
- **On-disk storage mode**: a **Store data on disk** toggle (in the menu opened from the menu-bar memory indicator) spills heavy signal/image arrays to the browser's Origin Private File System (OPFS) instead of keeping them in the WebAssembly heap, so the working set is bounded by disk quota rather than the ~2 GB wasm32 memory ceiling. The HDF5 workspace remains the durable source of truth; the on-disk store is an ephemeral cache. Available only in secure contexts that support OPFS; the default stays in-memory.
- **Optional worker-hosted runtime** (developer-facing, opt-in via `?runtime=worker`): the Pyodide runtime can run in a Dedicated Web Worker behind a typed `RuntimeApi` façade, moving computation off the UI thread and enabling synchronous OPFS spills (binary payloads cross the worker boundary zero-copy). The default remains the in-thread runtime, so end-user behaviour is unchanged.
- **"Plot results" action**: a new menu action **Analysis → Plot results** (available for both signals and images) aggregates scalar, statistical, or geometrical results (such as FWHM, centroid, or bounding boxes) from all selected items and plots them automatically as a new 1D signal curve, replicating DataLab desktop's behavior.
- **70 default scientific colormaps**: migrated the application from 8 basic color scales to 70 exact default scientific colormaps. Smooth maps are defined using collinearity-reduced stops to keep the bundle size small (under 24 KB) and are lazily expanded into cached 256-entry RGB lookup tables at runtime.
- **Directory root group naming**: when using the **Open from directory…** feature, files residing directly in the top-level folder are now grouped in a group named after that picked folder (functional parity with DataLab desktop's path-basename fallback) instead of under a generic `(root)` label.
- **Multi-selection group processing**: aligned processing target routing on multi-selection with DataLab desktop. Processing operations on objects within groups now organize the outputs into dedicated, logically linked result groups instead of dropping them flat into the same source group.
- **Multi-selection ROI extraction**: aligned region-of-interest extraction on multiple selected signals or images, allowing users to apply the current object's ROI to all selected objects and grouping the outputs cleanly.
- **Blob detection grouping**: grouped blob detection under the **Analysis** submenu to mirror the DataLab desktop menu organization.

### Changed in 0.5.0

- Menu and toolbar icons are now embedded directly in the bundle instead of being fetched as separate files, so they appear instantly on first paint without a brief flicker and without extra network round-trips.
- **Optimized bundle splitting and lazy-loading**: reduced the initial app bundle footprint from 2.05 MB to ~414 kB gzipped. Heavier vendor dependencies (Plotly, CodeMirror, and React) are now split into dedicated cacheable chunks, and code-editor panels (Macro and Notebook panels) are lazy-loaded after first boot.
- **Fast binary signal serialization**: large signal data arrays are now serialized using raw binary buffers via zero-copy views (`Float64Array`) instead of JSON stringification across the JS/Pyodide boundary, dramatically reducing serialization processing overhead.
- **Offscreen rendering and OPFS paging latency**: parallelized OPFS page-in disk operations via concurrent promises and optimized offscreen canvas paint loops (avoiding redundant pixel-level color allocations), ensuring responsive performance during heavy viewport updates.

### Fixed in 0.5.0

- Changing a displayed object's properties (title, axis labels/units…) from a macro, notebook, remote-control call or the AI assistant now refreshes the central plot immediately, instead of updating only the object tree and leaving stale axis titles/units on the graph.
- Fixed spurious `get_image_data failed` console errors when a script or notebook creates a signal and then an image in quick succession (e.g. the **Signal & image processing** notebook template): a panel refresh could briefly leave the image viewer pointed at a signal object. The processing results were unaffected; only the stray errors are gone.
- Running a notebook that switches between the signal and image panels mid-run (e.g. **Run all** on a template that creates a signal and then an image) no longer leaves the central viewer pointed at the wrong object kind or raises stray errors.
- Editing an image's properties (title, labels, units…) no longer triggers a console error; image metadata edits now refresh the image view correctly instead of attempting to read it as a signal.
- In **Store data on disk** mode, the object tree now reports each object's real size (number of points, width × height) instead of showing "1 pt" for every object whose data has been spilled to disk.
- Region-of-interest extraction (signal and image) and the image **Erase area** action now produce fully resolved result titles, instead of leaving unresolved placeholders such as `extract_roi({0})`.
- Deleting an image group no longer fails with an "Unknown group" error.
- Auto-generated parameter dialogs now show the correct heading, taken from the dataset's own title.
- Updated the Microsoft Edge "slow load" hint: it now points at Edge's secure-mode site settings and explains how to allow DataLab-Web to run at full speed.
- **Dynamic active-state grayout**: implemented full active-state tracking (`active_state` parameter) across all generated guidata forms, dynamically graying out inactive or conditionally disabled parameter fields in real time.
- **Computed read-only field rendering**: fixed styling and visibility of computed or read-only guidata parameters (such as the dynamic "Operation" field in the Arithmetic dialog), displaying them as clear, immutable fields in the side panel.
- **Complete French translation parity**: added dynamic menu and analysis feature keys from Sigima into the locales extraction registry and fully translated them to French, bringing translation parity with DataLab Qt.
- **Cursor drag mode on image stats**: activating the image statistics tool now automatically forces the Plotly cursor dragmode to rectangular selection (`drawrect`), removing the need to manually switch modes to define the ROI.
- **Radial profile processing flow**: aligned the image radial profile dialog, profile center parameters, interactive behavior and auto-titles with the desktop application.
- **Simultaneous 1-to-0 analyses**: 1-to-0 analyses (such as FWHM, centroid, etc.) now run on all selected signals concurrently instead of just the last selected one, drawing merged geometry overlays on the plot and formatting result tables to match DataLab desktop's columns (e.g., contracting segment analyses to single dX columns).
- **Multi-selection action enablement**: actions like **Remove all ROIs** and **Clear results** are now unlocked when any of the selected objects meet the criteria, operating across the entire selection.
- **Multi-image grid loop guard**: resolved React key collisions and infinite render loops occurring on the multi-image grid panel when list groups had duplicate object IDs.
- **Active tab color**: aligned the background color of selected Signals/Images tabs with the panel background color for a fully integrated visual design.

## [0.4.0] - 2026-06-01

### Added in 0.4.0

- **Internationalisation framework**: the UI now renders in the user's regional language (auto-detected, with a language selector in the menu bar and a `?lang=` URL override). English is the source language and French is the first translated locale.
- **Spreadsheet array editor**: signal and image raw data (signal X/Y values, image pixel matrices) can now be edited directly from the properties panel through a spreadsheet-style array editor dialog, with an enriched array preview.

### Changed in 0.4.0

- Inactive and computed parameter fields are now displayed read-only in the properties panel, matching DataLab Qt's behaviour.

### Fixed in 0.4.0

- Non-uniform images now render with their exact pixel coordinates (correct extent and hover Z values) instead of being collapsed onto a uniform grid.
- Picture-in-Picture floating windows and their `pagehide` listener are now properly cleaned up when the side panel is closed.
- Pending annotation writeback is cancelled when a signal plot is unmounted, avoiding writes to stale objects.
- Legacy AI Assistant API keys are migrated to encrypted storage without creating duplicate entries.

### Security

- guidata field labels and descriptions are now sanitised before being injected as HTML in auto-generated parameter forms.
- The HDF5 browser tree now guards against unbounded recursion depth when exploring deeply nested files.

## [0.3.0] - 2026-05-23

### Added in 0.3.0

- In-app **Release notes** dialog (Help menu and Welcome page), backed by this changelog bundled at build time, with a "NEW" badge on the Welcome page until the user opens it for the current version.
- **AI Assistant** extensions: streaming responses with live typing, per-turn token usage, message-history capping, base-URL presets with connection testing, outgoing-message sanitisation, and a dedicated toggle in the menu bar.
- **Open from directory…** action that imports every non-empty subfolder as a new group.
- **Image plot** offscreen-canvas rendering with custom hover tooltip, eliminating the multi-second freeze on 2048²+ images.
- **Floating panels** for the Notebook and Macro editors on top of a generic draggable & resizable overlay reused by the AI Assistant.
- **Welcome page** with guided tour; Create/Open file rows open a Signal/Image picker.
- **Generic cancellable progress dialog** for long-running multi-step operations.
- **Static macro linting** integrated into the macro panel.
- **Edge slow-loading hint** shown while Pyodide bootstraps.
- **Persistent console status indicator** with error tracking.
- Bundled notebook templates and quickstart publishing examples.
- `proxy.get_current_object_uuid()` exposed to macros.
- Multi-object drag-and-drop in the object tree; clickable hex short IDs in titles; HTML markup rendered in DataSet field descriptions.
- HDF5 menu labels clarified (browse vs. open workspace); silent option for programmatic workspace loads.

### Changed in 0.3.0

- Processing result titles substitute source object IDs.
- Markdown view strips inline images; AI system prompt instructs models not to embed binary payloads.
- New icons and view-switcher refactor; Prettier + Ruff pre-commit setup with format-check enforced in CI.

### Fixed in 0.3.0

- Macro editor cursor jumping to start on each keystroke in Firefox; splitter drag direction.
- Auto-select newly added/processed objects from macros and notebooks.
- HDF5 browser dialog cleanup compatible with React StrictMode.
- Editor views disposed on theme change; `float_array` fields keep `np.ndarray` type; large array values kept out of the property form draft.
- Favicon now uses a local icon file.

## [0.2.0] - 2026-05-22

### Added in 0.2.0

- **AI Assistant** with provider integrations, vision capture, conversation persistence (with input history), encrypted-at-rest API keys, stop/rename/markdown-export controls and an LLM-driven macro tool gated by user approval.
- **Light / dark theme** switcher with persisted preference.
- Benchmark scripts and chain runner comparing DataLab Qt and the Pyodide engine.
- Release helper script for version bumping and tagging.

### Changed in 0.2.0

- **AI panel header** uses icons instead of text buttons.
- **Side panel** memoises form re-initialisation when inputs are unchanged.
- Removed shortcut hints from menu items.

### Fixed in 0.2.0

- Detection analyses produce ROIs around detected features and lazily install OpenCV when needed.
- Side panel preserves edited Processing values after Apply.
- Confirmation dialog before deleting selected objects.
- Image plot margins and legend positioning with analysis-results overlay.
- Test data plugin image actions repaired.

## [0.1.0] - 2026-04-08

### Added in 0.1.0

- Initial public release of DataLab-Web.
- Browser-native React + TypeScript UI driving the **Sigima** computation engine through Pyodide.
- Signal and image panels with object tree, properties editor, ROI editing and metadata/annotation tools.
- Plotly-based curve and image rendering with results overlay.
- Auto-generated parameter dialogs from guidata DataSet schemas.
- HDF5 browser and workspace open/save.
- Notebook and macro editors with secondary Pyodide workers.
- Plugin system, in-app User guide drawer and guided tour.
- Welcome page surfacing the most common startup actions.
- Remote-control / proxy bridges for host page integration.

[Unreleased]: https://github.com/DataLab-Platform/web/compare/v0.13.0...HEAD
[0.13.0]: https://github.com/DataLab-Platform/web/compare/v0.12.2...v0.13.0
[0.12.2]: https://github.com/DataLab-Platform/web/compare/v0.12.1...v0.12.2
[0.12.1]: https://github.com/DataLab-Platform/web/compare/v0.12.0...v0.12.1
[0.12.0]: https://github.com/DataLab-Platform/web/compare/v0.11.1...v0.12.0
[0.11.1]: https://github.com/DataLab-Platform/web/compare/v0.11.0...v0.11.1
[0.11.0]: https://github.com/DataLab-Platform/web/compare/v0.10.0...v0.11.0
[0.10.0]: https://github.com/DataLab-Platform/web/compare/v0.9.0...v0.10.0
[0.9.0]: https://github.com/DataLab-Platform/web/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/DataLab-Platform/web/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/DataLab-Platform/web/compare/v0.6.3...v0.7.0
[0.6.3]: https://github.com/DataLab-Platform/web/compare/v0.6.2...v0.6.3
[0.6.2]: https://github.com/DataLab-Platform/web/compare/v0.6.1...v0.6.2
[0.6.1]: https://github.com/DataLab-Platform/web/compare/v0.6.0...v0.6.1
[0.6.0]: https://github.com/DataLab-Platform/web/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/DataLab-Platform/web/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/DataLab-Platform/web/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/DataLab-Platform/web/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/DataLab-Platform/web/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/DataLab-Platform/web/releases/tag/v0.1.0
