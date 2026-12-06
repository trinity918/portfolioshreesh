# Design decisions

Three independent agents participated as creative director, spatial UX architect and technical art director. They submitted their first proposals before seeing one another’s work. The orchestrator shared those proposals for cross-review, requested structural revisions, then assigned implementation ownership. Each reviewer subsequently inspected the running site in Chromium.

## Divergence, criticism and revision

| Reviewer | Initial structure | Cross-review and resulting shift |
| --- | --- | --- |
| A · Creative | A sectional architectural exhibit. A selected roof lifts to expose the work inside. | A challenged B’s compulsory concourse travel and C’s three identical stops. B and C warned that successive roof reveals would repeat and erase location. A revised the idea into a dual-scale drawing desk with a locator and a subject-specific inspection plate. |
| B · Spatial | A continuous concourse with a branching signal journey at research and a branching cargo path at FileVault. | B challenged A’s repeated transitions and C’s click count for contact and leadership. A and C identified serial walking and competing indexes as sources of friction. B revised the structure into a two-ended transfer map. A visitor can enter through either an object or a question, reaching the same permanent destination link. |
| C · Technical | Three inspection stations below each building, selected by the runway. | C challenged the equal weight assigned to every gate and the delay introduced by a required walk. A and B identified the risk of repetitive station panels. C replaced the fixed sequence with a comparison instrument in which visitors change a system’s representation or input and observe the result. |

The initial concepts shared an interest in section cuts. Their differences concerned the unit of navigation: a building, a journey, or a sequence of inspection stations. The revisions further separated exhibit composition, retrieval of information, and comparison of system behavior.

## Pareto synthesis

The ratings below record design judgments before implementation. High, medium and low describe the fit to this specific brief.

| Revised concept | Originality | Visual sophistication | Spatial coherence | Narrative | Interaction | Feasibility | Performance | Accessibility | Recruiter usability |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A · Dual-scale desk | High | High | High | High | High | Medium | Medium | Medium | Medium |
| B · Two entry paths | Medium | Medium | High | High | High | High | High | High | High |
| C · Comparison instrument | High | High | Medium | High | High | High | High | High | Medium |

A supplied the artistic identity: a single architectural model on a gridded drawing sheet. B supplied the navigation contract: map, directory, history and recruiter search all resolve to the same content. C’s outlier idea became the core of the technical exhibits. The EEG network and matrix share pairwise weights, and changing the link threshold changes the displayed relationships. FileVault exposes the difference between a new blob and an additional reference.

A persistent second miniature map would occupy too much reading space on small screens. Section codes, a single-step return and the terminal index provide orientation instead. The opening remains immediately interactive. No walking prerequisite, ambient soundtrack, artificial completion percentages or long opening sequence was retained.

## Implementation choice

The empty repository allowed a static publishing pipeline. Procedurally generated three-dimensional coordinates, distinct wing plans and engine configurations, projected surfaces and depth ordering create a consistent architectural rendering. SVG supports direct links on the geometry and crisp zooming. An unconstrained orbit would require a different surface visibility pipeline. The delivered camera uses a fixed axonometric angle, zoom and selected-location reframing. The same aircraft generator produces the project inspection illustrations.

Content exists in the initial HTML. Local illustration assets, native controls and short event-driven transitions avoid a continuous rendering loop. No user material is sent to an external AI service. Proscript is described strictly as a prototype, EEG results retain their HBN cohort qualifier, and the hangar illustrates development stages without introducing a fictional ongoing project.

## Rendered review and two refinement cycles

1. **First integrated render.** A physically hovered and selected the Boeing 777 and found that the A320 was obscured. B navigated from the mobile recruiter directory to research and back, identifying the mobile heading layout and the need to expose Transpure earlier. C exercised research steps, keyboard selection and the threshold control, and found that reduced-size diagrams needed an inspection option. Changes moved the A320 to the west apron, differentiated the project terminal canopy, fixed header scoping and mobile word breaks, added the research/experience switch and added diagram enlargement.
2. **Follow-up inspection.** The runway still ended abruptly at the drawing viewport. The airport received an inset model base, finished runway ends and larger mobile gate markers. Hangar callouts now open and focus the relevant component description. The crane gained vertical clearance, the fleet register gained generated aircraft plates, and the skip link keeps the current destination. Instrument illustrations without interactive internals moved to lazy-loaded SVG files. The final local browser suite rechecked all destinations, stages, responsive widths, accessibility fallbacks and print isolation.

The three agents completed independent first-render reviews. Two agents reached their session usage limits during follow-up work. The orchestrator completed the final integrated regression run and screenshot inspection.


## Full-screen airfield revision

The landing view now uses the airport as the entire viewport. The original exhibition plinth was replaced by a continuous apron, ground-service roads, cargo buildings and fuel tanks. The HUD occupies the edges, and all six gates carry destination names. A taxiing 787 and service convoy follow the projected ground axes. Traffic can be paused and follows reduced-motion preferences.

Clicking geometry or its label anchors the camera on that object before opening its dossier over the airfield. Desktop retains a view of the terminal beside the dossier. Mobile retains a strip of the destination above the reading surface. A separately addressable directory and recruiter view preserve direct navigation. Desktop and mobile pointer hit-testing caught a title collision with the control tower; repositioning the desktop identity block cleared the gate.

## Personal brand and research revision

Shreesh Patil is the site identity. The initials SP identify the header and favicon; the browser and sharing metadata carry the full name. The Boeing 747 opens Radiance, while the manufacturing building opens the ongoing encrypted federated-learning study. The assembly stages represent research questions, framework, adapter and precision studies, evaluation, and proposed work. The five stages describe the design rather than a completion schedule.
