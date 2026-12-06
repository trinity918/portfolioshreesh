# QA report

Production build and integrated browser checks passed on Windows using Node.js 26.13.1 and headless Chrome. All three design reviewers used the rendered site during QA. Their findings and the two refinement cycles are recorded in [DESIGN_DECISIONS.md](DESIGN_DECISIONS.md).

| Check | Observed result |
| --- | --- |
| Production build | `npm run build` succeeded. The static output contains 43 files totaling 1,897,508 bytes. HTML is 96,527 bytes gzipped. |
| Source validation | Nine JavaScript source and test modules passed `node --check`. Zero duplicate HTML IDs and zero missing local asset references. The implementation uses native JavaScript ES modules. |
| Navigation | All six directory links and ten distinct map destinations opened the intended hash route. All 14 dossiers were reachable. No unresolved internal fragment links. |
| Map controls | Zoom increased scale; wireframe toggled; reset restored the model. A reviewer physically hovered the Boeing 777, saw its FileVault annotation, clicked it and reached the correct case study. |
| Instruments | All 39 stage controls selected and revealed the matching figure. Selecting a wing opened its assembly stage. Keyboard selection of the engine displayed its encrypted-adapter study description. Changing the EEG threshold updated its readout. Reviewers also checked the repeated-upload diagram and native arrow-key navigation. |
| Keyboard and recruiter | Slash opened Quick access; searching Transpure returned one destination; Enter opened experience. Escape returned to the airfield. The skip link focused the current dossier heading. Browser Back restored the recruiter destination in independent review. |
| Responsive layouts | Rendered checks at 320, 390, 620, 768, 1024 and 1440 CSS pixels. Checked the overview and dossier widths for horizontal page overflow. Zoomable scientific plates provide a separately scrollable region. |
| Reduced motion | Emulated reduced motion and verified that the map transition duration dropped below one millisecond. The selection handler also bypasses the timed camera transition in this mode. |
| JavaScript disabled | Fresh navigation with script execution disabled exposed all 14 static articles. A native research-stage label still changed the displayed figure. |
| Résumé | Print-media emulation exposed one H1, “Shreesh Patil,” with the résumé content. Site navigation and other dossiers were excluded. |
| Runtime errors | Zero JavaScript exceptions or console errors during the integrated browser run. |
| Local performance | One loopback desktop load recorded first contentful paint at 580 ms and DOM content ready at 580 ms. These measurements describe this machine and local server. |

## External destinations

HTTP GET checks returned 200 for the GitHub profile, Proscript repository, Google Drive demonstration page and Airavat website. HTTP success verifies page availability only. The supplied FileVault Cloud Run endpoint returned **HTTP 500**. Its original address is preserved in the portfolio for when that service is restored. The local FileVault case study works independently.

## Evidence and coverage limits

[Desktop overview](.qa/desktop.png) · [Mobile overview](.qa/mobile.png) · [Research terminal](.qa/research.png) · [Assembly floor](.qa/hangar.png) · [Machine-readable results](.qa/browser-results.json)

The mobile tests used viewport emulation. Physical touch devices, Safari, Firefox, screen-reader hardware and public-host network performance were outside this run. Browser print preview was tested through print-media emulation. The site is ready for static deployment and was tested locally.


## Full-screen airfield checks

The revised build passed the complete route and instrument suite. Browser hit-tests selected the actual Projects label on desktop and the Research + internships label on a 390-pixel mobile viewport. Both reached the intended dossier after the camera move. The landing airfield matched viewport height. The taxiing aircraft changed position across sampled frames and its pause control stopped the animation. Updated screenshots are linked above.
## Personal brand and research update

The branded local entry point is shreesh-patil.html. The generic index also serves the portfolio. The latest suite checked the Shreesh Patil Open Graph title and the Radiance browser title. It exercised the Boeing 747 project route, all four Radiance services and the ongoing-research assembly. [Radiance screenshot](.qa/radiance.png).

## Argus project update

The A320 opens Argus. The browser suite checked its title, route and all five architecture views. The production assets and current portfolio source contain no references to the retired project. Engine benchmarks and exchange behavior in the case study are attributed to the supplied project material. This QA run tested the portfolio. [Argus screenshot](.qa/argus.png).
