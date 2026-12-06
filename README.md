# Shreesh Patil

An interactive engineering portfolio for Shreesh Patil. Select a building on the airport model, inspect a parked aircraft, or open Quick access to find a qualification directly.

## Run locally

Use Node.js 20 or later. The build and application have no package dependencies.

```sh
npm start
```

Open http://127.0.0.1:4173/shreesh-patil.html. The server builds the site on startup. After editing a source file, run `npm run build` and refresh. On Windows, `npm.cmd` also works when PowerShell restricts execution of npm.ps1.

## Production deployment

```sh
npm run build
```

Upload the **contents of dist/** to a static web host. For a Git-connected host, use `npm run build` as the build command and `dist` as the publish directory. The build supports hosting below a subpath. Hash routes work without rewrite rules. Enable gzip or Brotli compression on the host. The Node server is for local previews.

## Navigation

- Select a terminal label, its building, or a project aircraft. Tab and Enter also operate the map.
- The directory lists all six destinations. Quick access includes research, experience, skills and the printable résumé. Press **/** to search and **Enter** to open the first match. **Escape** returns to the airfield.
- Map controls toggle wireframe, change magnification and restore the initial view. Moving the pointer across a magnified map changes its focal point.
- Use the inspection tabs to compare a duplicate upload with a first upload, follow an EEG signal through seven stages, or explore the assembly floor. Keyboard arrow keys operate the native radio groups.
- The hangar’s fuselage, wing and engine callouts open their assembly stages. On smaller screens, **Enlarge diagram** exposes a horizontally scrollable full-size drawing.
- Print the résumé from `#resume`. The reading edition includes every dossier when scripting is disabled. Its inspection tabs work with CSS and native HTML controls.

## Source guide

| Source | Responsibility |
| --- | --- |
| `airport.mjs` | Procedural XYZ geometry for buildings, bridges, vehicles, tower and four aircraft families. Projects solids into an axonometric SVG drawing. |
| `dossiers.mjs` | Biographical material, research, work history, fleet, skills, contact, recruiter index and résumé. |
| `instruments.mjs` / `instrument-ui.js` | Scientific and engineering diagrams, native stage selection, network thresholds and hangar component inspection. |
| `shell.mjs` / `style.css` | Airport overview, generated connectome illustration, departure board, identity and responsive layout. |
| `client.js` | Deep links, focus management, camera transitions, filtering and shortcuts. |
| `build.mjs` | Generates HTML, CSS, client scripts, favicon and local illustration assets. Standalone diagrams use native lazy loading. |
| `qa/browser.mjs` | Repeatable Chromium checks and screenshot capture. |

Illustrations are generated from project source. Aircraft are stylized family-level representations. EEG traces, networks and image-analysis examples are synthetic. The research and project outcomes are the supplied portfolio facts. The assembly interaction explains ongoing research into encrypted federated learning.

## Reproduce browser QA

Use Node.js 22 or later for the test driver’s built-in WebSocket client. Start the site, then start a separate headless Chromium instance using a temporary profile and a loopback debug port. For example, on Windows:

```powershell
$profilePath = Join-Path $env:TEMP 'patil-browser-check'
Start-Process -FilePath 'C:/Program Files/Google/Chrome/Application/chrome.exe' -WindowStyle Hidden -ArgumentList @('--headless=new','--remote-debugging-port=9478',('--user-data-dir=' + $profilePath),'about:blank')
node qa/browser.mjs
```

The driver creates and closes its own tab. Override `TEST_URL` or `CDP_URL` for different local ports. Screenshots and test measurements are written to `.qa/`. Close the temporary browser after testing.

See [Design decisions](DESIGN_DECISIONS.md) and the [QA report](QA_REPORT.md).


The landing view fills the screen with a monochrome airfield. Select a building or its destination label to zoom into the terminal and open its dossier. On narrow screens, swipe the apron horizontally to reach the outer gates. The traffic control pauses the taxiing aircraft and service convoy. Reduced-motion preferences disable their animation.
