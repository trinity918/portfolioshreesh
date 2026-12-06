const route = (hash, label) => `<a class="route-link" href="#${hash}">${label}<span aria-hidden="true">↗</span></a>`;
const external = (url, label) => `<a class="route-link" href="${url}">${label}<span aria-hidden="true">↗</span></a>`;
const instrument = name => `<div data-instrument="${name}"></div>`;
const github = "https://github.com/trinity918";
const email = "shreesh.patil23@spit.ac.in";
const liveVault = "https://filevault-frontend-260011724405.us-central1.run.app/";

function plate(id, station, title, description, content) {
  return `<article class="dossier" id="${id}" aria-labelledby="title-${id}">
    <header class="plate-heading"><p class="plate-code">${station}</p>
      <h1 id="title-${id}">${title}</h1><p class="plate-intro">${description}</p>
    </header>${content}</article>`;
}

function manifest(items) {
  return `<dl class="manifest">${items.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>`;
}

function metrics(items) {
  return `<dl class="plate-metrics">${items.map(([value, label]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>`;
}

function reading(title, body) {
  return `<section class="plate-reading"><h2>${title}</h2><div>${body}</div></section>`;
}

const profile = plate("about", "Education & profile", "Shreesh Patil",
  "Computer Engineering student, software developer and computational neuroscience research intern in Mumbai, India.",
  manifest([["Institution", "Sardar Patel Institute of Technology (SPIT), Mumbai"], ["Programme", "B.Tech in Computer Engineering"], ["Academic period", "2023–2027"], ["CGPA", "7.95/10"]]) +
  reading("Why these systems?", `<p>I like problems where the interesting part happens between components. In a storage service, that might mean tracing how the same file ends up occupying two blobs. In a brain recording, it means asking whether the relationships between signals can tell us whose recording we are looking at.</p><p>At SPIT, I study computer engineering. My work moves between software infrastructure, artificial intelligence and computational neuroscience. Reproducible experiments and systems I can inspect are a common thread.</p>`) +
  `<div class="plate-routes">${route("research", "Explore EEG research")}${external(github, "GitHub · trinity918")}${external("mailto:" + email, email)}</div>`);

const research = plate("research", "T02 / Research & experience", "EEG connectome fingerprinting",
  "Can the human brain be identified through its unique patterns of functional connectivity?",
  `<nav class="terminal-switch" aria-label="Research and experience"><b aria-current="page">IIT Gandhinagar</b>${route("experience", "Transpure internship")}${route("ongoing-research", "Ongoing research")}</nav>` +
  manifest([["Appointment", "Research Intern · May 2026 – Present"], ["Laboratory", "Integrative Neuroscience & Technology Lab, IIT Gandhinagar"]]) +
  metrics([["24 TB", "EEG data"], ["129", "EEG channels"], ["94.3%", "Subject identification accuracy within the evaluated HBN cohort"]]) +
  reading("Finding a repeatable signature", `<p>A scalp electrode measures a changing electrical signal. I’m interested in what happens when we consider the relationships between those signals. Do patterns of functional connectivity remain consistent enough to distinguish one individual from another?</p><p>I built reproducible preprocessing pipelines in MNE-Python to filter EEG recordings, remove artifacts using independent component analysis (ICA) and re-reference the channels. Processing 24 TB of recordings made repeatability essential. The harder problem was separating individual-specific structure from the noise in a biological signal.</p>`) +
  instrument("research") +
  reading("From channels to identity", `<ol class="procedure-list"><li>Raw EEG</li><li>Preprocessing</li><li>Artifact removal</li><li>Spectral analysis</li><li>Functional connectivity</li><li>Connectome construction</li><li>Subject identification</li></ol><p>Using spectral and functional connectivity features, the fingerprinting pipeline achieved 94.3% subject identification accuracy within the evaluated HBN cohort. The evaluation establishes performance within that cohort.</p>`) +
  `<div class="plate-routes">${route("experience", "Transpure internship")}</div>`);

const experience = plate("experience", "Software engineering experience", "Testing a complete workflow",
  "Software Testing & Development Internship · Transpure · September 2025",
  `<nav class="terminal-switch" aria-label="Research and experience">${route("research", "IIT Gandhinagar")}<b aria-current="page">Transpure internship</b></nav>` +
  reading("Following a form through the backend", `<p>I worked on the Java and Spring Boot backend of an online form generation platform. A form passes through several components before a user sees the result. Understanding where their assumptions meet became as important as implementing the functionality itself.</p><p>I used JUnit and Postman to validate seven end-to-end workflows before deployment. Following each workflow through the system gave me a practical way to reason about reliability across component boundaries.</p>`) +
  instrument("experience") + `<div class="plate-routes">${route("research", "IIT Gandhinagar · EEG research")}</div>`);

const filevault = plate("filevault", "Software engineering project", "FileVault",
  "Secure File Storage & Management System · December 2025 – January 2026",
  reading("Two uploads, one blob", `<p>When identical files arrive under different names, storing both copies wastes space. FileVault uses SHA-256 content hashes to identify matching uploads and eliminate redundant blob storage. File metadata lives in PostgreSQL, where B-tree indexes support O(log n) indexed lookups.</p><p>The platform is a Dockerized, cloud-native full-stack application. It runs on Google Cloud Run with Cloud SQL, Secret Manager and least-privilege IAM. GitHub Actions and Cloud Build automate integration and deployment.</p>`) +
  instrument("filevault") +
  manifest([["Application", "Go, React, TypeScript, PostgreSQL, GORM"], ["Infrastructure", "Docker, Docker Compose, Nginx, Google Cloud Platform"], ["Delivery", "GitHub Actions, Cloud Build"]]) +
  `<div class="plate-routes">${external(liveVault, "Open FileVault live demo")}${route("projects", "All projects")}</div>`);

const sourceProscript = "https://github.com/trinity918/proscript_final";
const demoProscript = "https://drive.google.com/file/d/1n4mCtjODZFh08ghiahxJgHIW2q7YqTQx/view?usp=sharing";
const airavat = "https://airavat-3.vercel.app/";
const proscript = plate("proscript", "Applied AI project", "Proscript",
  "AI-Driven Prescription Assistant · April–June 2025",
  reading("Where did that recommendation come from?", `<p>I built an evidence-first prescription assistant prototype so model outputs could be traced to retrieved material. GPT-4o Vision handles OCR. Seven rule checks and a FAISS retrieval stage draw on an OpenFDA collection of 2,045 drug labels, 3,040 interactions and 346 adverse events.</p><p>The generation stage uses GPT-4o-mini and vLLM-hosted Llama 3.1. Across 20 test cases, the proportion of evidence-backed recommendations increased from 36% to 100%, with fewer hallucinated outputs in the evaluated cases. These figures describe evidence support in a prototype evaluation. Clinical validation has not been established.</p>`) +
  instrument("proscript") + manifest([["Retrieval & API", "Python, FastAPI, FAISS, Sentence-Transformers"], ["Application", "React, Node.js, Express, MongoDB"], ["Model services", "OpenAI, vLLM"]]) +
  `<div class="plate-routes">${external(sourceProscript, "Source repository")}${external(demoProscript, "Watch demonstration")}${route("projects", "All projects")}</div>`);

const argus = plate("argus", "Selected project / Distributed systems", "Argus",
  "Real-Time Market Surveillance Engine",
  reading("What can the tape tell us?", `<p>A large bid appears near the best price, then disappears before a trade reaches it. Argus flags sequences like this across Binance and OKX and preserves the evidence behind each rule-based alert. A reviewer can see what triggered the alert and independently check whether its record has changed.</p><p>Public level-two feeds report aggregate size at each price and omit participant IDs. An add-then-pull sequence can be consistent with spoofing. Establishing who placed an order or why requires attributed order data.</p>`) +
  instrument("argus") +
  reading("Five footprints", manifest([
    ["Spoofing · High", "A large addition near the best price disappears unexecuted. The size threshold adapts to recent resting volume."],
    ["Layering · Critical", "Liquidity added across at least three price levels on the same side is pulled in concert."],
    ["Momentum ignition · High", "An aggressive one-sided burst moves the price, followed by a rapid reversal."],
    ["Quote stuffing · Medium", "Book updates surge while executions remain scarce."],
    ["Wash trading · Low", "Offsetting prints cluster in a narrow price band. Anonymous trades cannot establish common ownership."]
  ])) +
  reading("A record a reviewer can verify", `<p>Argus appends each rule decision before publishing it. Each entry’s SHA-256 hash binds its sequence, timestamp and length-prefixed payload to the previous entry. Periodic checkpoints sign a Merkle root with Ed25519.</p><p>The independent verifier rebuilds the chain and checkpoint roots, then checks signatures against a pinned public key. It locates changed entries, broken ordering and missing checkpointed data. Removing the entire uncheckpointed tail leaves no internal evidence of its former length; an independently retained checkpoint supplies an external anchor for the history it covers.</p><p>The dashboard exposes verification alongside the live WebSocket alert feed. The optional Python Isolation Forest scorer publishes advisory anomalies separately, keeping the signed record specific to reproducible rule decisions.</p>`) +
  reading("Measured on the engine", `<p>On an i7-12650H, the project’s single-core depth-event benchmark measured approximately 543 ns per event, or 1.8 million events per second, with one allocation per operation. The worst-case mixed tape, including bulk snapshots and 50-level bursts, measured 35 µs per event. In the in-process demo, detection latency was typically at or below 5 µs per alert.</p><p>On the same live dual-venue feed, an emission cooldown reduced spoofing and layering alerts from about 1,190 per minute to about one per minute. The detector continued tracking every qualifying pull.</p>`) +
  reading("From replay to deployment", `<p>The same Go state machines run against a deterministic synthetic replay or live feeds. A small bus interface supports both the single-binary in-process demo and a distributed NATS deployment. Venue ingestors scale independently. Detectors shard by symbol, with a single writer for each shard’s audit chain.</p><p>Bicep deploys the stack to Azure Container Apps. Azure Files holds the audit trail, managed identity handles image pulls, and Prometheus metrics expose latency, dropped frames, book resyncs and checkpoint activity. The project’s end-to-end test replays a scripted tape, exercises all five rules, verifies the trail and checks that altering a record causes verification to fail.</p>`) +
  `<div class="plate-routes">${route("projects", "All projects")}</div>`);

const radiance = plate("radiance", "Selected project / Applied AI", "Radiance",
  "Personal Skincare Intelligence Companion",
  reading("Why ingredients matter", `<p>A popular product can still be a poor match for someone’s skin profile or allergies. I developed Radiance to connect the characteristics visible in a facial image with the ingredients in a formulation. The aim is to reduce trial-and-error purchases and make the reasoning behind a recommendation easier to follow across skin tones and types.</p>`) +
  instrument("radiance") +
  reading("From image to shortlist", `<p>MediaPipe extracts facial features. The analysis pipeline uses EfficientNet-B3 and YOLOv8 to produce a skin profile with a predicted skin type and visible concerns. The recommendation engine represents cosmetic formulations with TF-IDF, ranks them by cosine similarity and applies rule-based compatibility and allergy filters.</p><p>The four services share a Python environment and cached models. Streamlit provides the interface, and scikit-learn supports formulation matching.</p>`) +
  reading("Project evaluation", "<p>These figures come from the project evaluation. Hit-Rate@5 measures how often a relevant product appeared among the first five recommendations.</p>") +
  metrics([["88.1%", "Skin type classification accuracy"], ["92.7%", "Skin concern classification accuracy"], ["94%", "Recommendation Hit-Rate@5"]]) +
  `<div class="plate-routes">${route("projects", "All projects")}</div>`);

function fleetEntry(id, model, project, description) {
  const plane=['filevault','proscript','argus','radiance'].includes(id)?`<img alt="" loading="lazy" src="./plates/${id}-airframe.svg">`:'';
  return `<a class="fleet-entry" href="#${id}"><span class="fleet-plane">${plane}${model}</span><span><strong>${project}</strong><small>${description}</small></span><span class="fleet-open" aria-hidden="true">↗</span></a>`;
}
const projects = plate("projects", "Selected work", "Projects",
  "Explore four projects in infrastructure, computer vision and applied AI.",
  `<nav class="fleet-register" aria-label="Project aircraft">${fleetEntry("filevault", "Boeing 777", "FileVault", "Content-addressed storage and cloud deployment")}${fleetEntry("proscript", "Boeing 787", "Proscript", "Retrieval, rule checks and evidence-backed generation")}${fleetEntry("argus", "Airbus A320", "Argus", "Real-time market surveillance and verifiable rule alerts")}${fleetEntry("radiance", "Boeing 747", "Radiance", "Personal skincare recommendations from skin profiles and ingredient compatibility")}</nav>`);

const leadership = plate("leadership", "T04 / Leadership & achievements", "Airavat 3.0",
  "Vice President · IEEE Computer Society, SPIT · September 2025 – September 2026",
  metrics([["1,230+", "Hackathon registrations"], ["700+", "Website visitors"]]) +
  reading("Organizing a national AI hackathon", `<p>As vice president, I led Airavat 3.0. My work covered problem statement curation, sponsorship acquisition, event organization and coordination.</p><p>The problem statements shaped what teams would spend the event building. Sponsorship and coordination shaped the conditions in which they could do it.</p>`) +
  reading("Mumbai Hacks finalist", `<p>I reached the finals of Mumbai Hacks, a Guinness World Record-recognized hackathon, during a 24-hour build.</p>`) +
  `<div class="plate-routes">${external(airavat, "Airavat 3.0 event website")}</div>`);

const hangar = plate("ongoing-research", "Research in progress", "Robust federated learning under encryption",
  "Can a small rounding difference change which client updates a federated model accepts?",
  reading("When two scores nearly tie", `<p>CKKS makes it possible to compute on encrypted values using approximate arithmetic. If two clients receive nearly equal aggregation scores, a small numerical error could change which update a robust filter selects. I’m investigating when that happens and whether the gap between scores can tell us which comparisons need more precision.</p>`) +
  instrument("hangar") +
  reading("Experimental design", `<p>The framework connects cryptographic operations, global aggregation and model evaluation. It compares FedAvg, Krum, Multi-Krum, Trimmed Mean and Bulyan. Simulated conditions include sign flipping, scaling, Gaussian noise, ALIE, label poisoning and backdoor attacks.</p><p>The precision-aware filtering study considers selection margins, error estimates and selective higher-precision recomputation. A second question concerns LoRA and QLoRA: how do low-dimensional adapter updates affect client-update geometry, malicious-client detection and encrypted selection reliability?</p><p>Encrypting trainable adapters instead of all model weights could reduce communication and cryptographic overhead during federated language-model fine-tuning. Measuring that trade-off is part of the ongoing work.</p>`) +
  reading("Client populations", "<p>Natural client boundaries preserve differences between writers, speakers and participants. Controlled IID and Dirichlet-based non-IID partitions provide comparison conditions.</p>") +
  manifest([["FEMNIST", "Writer-level handwritten character classification."], ["Google Speech Commands", "Speaker-level audio classification with BC-ResNet."], ["Sleep-EDF", "Participant-level EEG sleep-stage classification."]]) +
  reading("Proposed extensions", "<p>WildChat-1M would support conversational fine-tuning using hashed-IP-based client proxies. CAP Sleep is proposed for clinical-domain validation across heterogeneous sleep disorders.</p>"));
const skillGroups = [
  ["Proficient", "Java, Python, MySQL, object-oriented programming"],
  ["Comfortable · Languages", "SQL, JavaScript, TypeScript, C++"],
  ["Comfortable · Applications", "Spring Boot, FastAPI, React.js, Node.js, Express.js, REST APIs"],
  ["Comfortable · Data", "PostgreSQL, MongoDB"],
  ["Comfortable · Infrastructure", "Git, GitHub, Docker, Google Cloud Platform, Azure"]
];
const skills = plate("skills", "Engineering practice", "Technical skills",
  "Languages, frameworks and infrastructure, with examples from my projects and research.",
  instrument("skills") + manifest(skillGroups) +
  reading("Used in project work", `<p>In the EEG lab I use MNE-Python for signal processing. Proscript uses FAISS and Sentence-Transformers for retrieval and OpenAI models for OCR and generation. Argus runs streaming detectors in Go, distributes market events over NATS and uses Python for optional anomaly scoring.</p>`) +
  `<div class="plate-routes">${route("research", "EEG research")}${route("proscript", "Proscript")}${route("argus", "Argus")}</div>`);

const contact = plate("contact", "Contact", "Contact Shreesh",
  "Mumbai, India · Computer Engineering / Software Engineering / AI Research",
  manifest([["Email", external("mailto:" + email, email)], ["GitHub", external(github, "github.com/trinity918")], ["Institution", "Sardar Patel Institute of Technology, Mumbai"]]) +
  `<div class="plate-routes">${route("resume", "Read résumé")}</div>`);

const quick = plate("quick", "Portfolio / Quick access", "Recruiter overview",
  "Shreesh Patil · B.Tech in Computer Engineering, SPIT, Mumbai · 2023–2027",
  `<label class="terminal-filter" hidden><span>Find a destination</span><input type="search" id="destination-filter" autocomplete="off" placeholder="Search by subject, project or terminal"><kbd>/</kbd></label><p id="no-destination" role="status" hidden>No matching destinations. Try “research”, “skills” or “projects”.</p><nav class="fleet-register" aria-label="Recruiter directory">${[
    ["about", "T01", "Education & profile", "Sardar Patel Institute of Technology · 7.95/10 CGPA"],
    ["research", "T02", "EEG connectome fingerprinting", "IIT Gandhinagar · 94.3% identification accuracy within the evaluated HBN cohort"],
    ["experience", "T02", "Software engineering experience", "Transpure · Seven end-to-end workflows validated"],
    ["projects", "T03", "Projects", "Cloud storage, applied AI and market surveillance"],
    ["argus", "T03", "Argus", "Real-time market surveillance, NATS and signed audit records"],
    ["radiance", "T03", "Radiance", "Personal Skincare Intelligence Companion"],
    ["leadership", "T04", "Leadership & achievements", "Airavat 3.0 · 1,230+ registrations"],
    ["ongoing-research", "H01", "Ongoing research", "CKKS precision, Byzantine-robust aggregation and federated adapters"],
    ["skills", "ATC", "Technical skills", "Languages, application development and cloud infrastructure"],
    ["resume", "CV", "Printable résumé", "Education, research, experience and project record"],
    ["contact", "ATC", "Contact", email]
  ].map(row => fleetEntry(...row)).join("")}</nav>`);

const resume = plate("resume", "Résumé", "Shreesh Patil",
  "Computer Engineering · Software Engineering · AI Research",
  `<div class="plate-routes"><button type="button" class="route-link print-resume" onclick="window.print()">Print / Save PDF <span aria-hidden="true">↗</span></button>${external("mailto:" + email, email)}${external(github, "github.com/trinity918")}</div>` +
  reading("Education", "<p><b>Sardar Patel Institute of Technology, Mumbai</b><br>B.Tech in Computer Engineering · 2023–2027 · CGPA 7.95/10</p>") +
  reading("Research & experience", "<p><b>IIT Gandhinagar · Research Intern · May 2026 – Present</b><br>Integrative Neuroscience & Technology Lab. Developed reproducible MNE-Python preprocessing pipelines for 24 TB of 129-channel EEG data. Spectral and functional connectivity features yielded 94.3% subject identification accuracy within the evaluated HBN cohort.</p><p><b>Transpure · Software Testing & Development Intern · September 2025</b><br>Worked on a Java and Spring Boot form-generation backend. Validated seven end-to-end workflows using JUnit and Postman.</p>") +
  reading("Selected projects", `<p><b>FileVault · December 2025 – January 2026</b><br>Built a Dockerized file storage system with SHA-256 deduplication, PostgreSQL B-tree-indexed metadata, Cloud Run deployment and automated CI/CD. ${external(liveVault, "Live demo")}</p><p><b>Proscript · April–June 2025</b><br>Evidence-first prescription assistant prototype combining OCR, seven rule checks, FAISS retrieval and language models. Evidence-backed recommendations increased from 36% to 100% across 20 test cases. ${external(sourceProscript, "Source")}</p><p><b>Argus · Real-Time Market Surveillance Engine</b><br>Built a Go and Python system for Binance and OKX feeds with five manipulation-footprint rules, NATS transport and a SHA-256 hash chain with Ed25519-signed Merkle checkpoints. ${route("argus","Case study")}</p>`) +
  reading("Leadership", `<p><b>Vice President · IEEE Computer Society, SPIT · September 2025 – September 2026</b><br>Led Airavat 3.0, a national AI hackathon with 1,230+ registrations and 700+ website visitors. Curated problem statements, acquired sponsorship and coordinated the event. ${external(airavat, "Event website")}</p>`) +
  reading("Radiance", "<p>Built a skincare recommendation platform combining facial image analysis, ingredient matching and allergy filtering. The project evaluation reported 88.1% skin type accuracy, 92.7% skin concern accuracy and 94% recommendation Hit-Rate@5.</p>") +
  reading("Ongoing research", `<p>Investigating the numerical stability of Byzantine-robust aggregation under CKKS approximate arithmetic and the feasibility of encrypted federated adapter fine-tuning. ${route("ongoing-research","Research overview")}</p>`) +
  reading("Technical skills", manifest(skillGroups)));

export function dossiers() {
  return [profile, research, experience, projects, filevault, proscript, argus, radiance, leadership, hangar, skills, contact, quick, resume].join("\n");
}

export const dossierCSS = `
.dossier { width:min(100%,1020px); margin:0 auto; font-family:Arial,Helvetica,sans-serif; color:#20211f; }
.dossier *, .dossier *::before, .dossier *::after { box-sizing:border-box; }
.plate-heading { padding:clamp(26px,5vw,66px) 0 25px; border-bottom:2px solid currentColor; }
.plate-code,.manifest dt,.plate-metrics dt,.fleet-plane { font:600 11px/1.5 ui-monospace,Consolas,monospace; letter-spacing:.08em; text-transform:uppercase; }
.plate-code { margin:0 0 15px; }
.terminal-switch { display:flex; flex-wrap:wrap; align-items:center; gap:12px 24px; padding:12px 0; border-bottom:1px solid #cbcfc8; }
.terminal-switch b { font:600 13px/1.5 ui-monospace,Consolas,monospace; }
.dossier h1 { margin:0; max-width:18ch; font:650 clamp(42px,6.5vw,91px)/.99 Arial,Helvetica,sans-serif; letter-spacing:-.065em; text-wrap:balance; }
.plate-intro { max-width:65ch; font-size:clamp(16px,2vw,22px); line-height:1.45; margin:22px 0 0; }
.manifest { margin:0; }
.manifest > div { display:grid; grid-template-columns:minmax(90px,27%) 1fr; gap:12px; padding:12px 0; border-bottom:1px solid #cbcfc8; align-items:baseline; }
.manifest dd,.manifest dt,.plate-metrics dd,.plate-metrics dt { margin:0; }
.manifest dd { font-size:15px; line-height:1.5; overflow-wrap:anywhere; }
.plate-metrics { display:grid; grid-template-columns:repeat(3,1fr); margin:20px 0; border-block:1px solid #989b93; }
.plate-metrics > div { display:flex; flex-direction:column-reverse; justify-content:flex-end; gap:8px; padding:18px 12px 18px 0; }
.plate-metrics dd { font:500 clamp(28px,5vw,60px)/1 Arial,Helvetica,sans-serif; letter-spacing:-.065em; }
.plate-metrics dt { max-width:28ch; }
.plate-reading { display:grid; grid-template-columns:minmax(110px,27%) 1fr; gap:clamp(15px,2.5vw,34px); padding:clamp(20px,3.5vw,44px) 0; border-bottom:1px solid #cbcfc8; }
.plate-reading h2 { font-size:clamp(17px,2.1vw,28px); line-height:1.16; letter-spacing:-.035em; margin:0; }
.plate-reading p,.procedure-list { max-width:65ch; margin:0 0 1em; line-height:1.65; font-size:16px; }
.plate-reading p:last-child { margin-bottom:0; }
.procedure-list { padding-left:1.5em; }
.plate-routes { display:flex; flex-wrap:wrap; gap:12px 26px; align-items:center; padding:22px 0; }
.route-link { display:inline-flex; gap:10px; align-items:baseline; color:inherit; font:600 14px/1.5 Arial,sans-serif; background:none; border:0; border-bottom:1px solid currentColor; text-decoration:none; padding:3px 0; cursor:pointer; }
.route-link:hover,.fleet-entry:hover strong { text-decoration:underline; text-underline-offset:.22em; }
.dossier a:focus-visible,.dossier button:focus-visible { outline:2px solid currentColor; outline-offset:3px; }
.fleet-entry { display:grid; grid-template-columns:minmax(90px,24%) minmax(0,1fr) 26px; align-items:center; gap:15px; padding:clamp(15px,2.8vw,34px) 0; color:inherit; text-decoration:none; border-bottom:1px solid #b7bbb3; }
.fleet-entry strong { display:block; font-size:clamp(19px,3vw,36px); font-weight:550; letter-spacing:-.045em; }
.fleet-entry small { display:block; margin-top:5px; font-size:14px; line-height:1.5; }
.fleet-open { font-size:23px; }
@media(max-width:620px) {
  .plate-reading { grid-template-columns:1fr; gap:12px; }
  .plate-metrics { grid-template-columns:1fr 1fr; }
  .plate-metrics>div:nth-child(3) { grid-column:span 2; border-top:1px solid #cbcfc8; }
  .plate-metrics dt { max-width:none; }
  .fleet-entry { grid-template-columns:76px minmax(0,1fr) 16px; gap:8px; }
  .manifest > div { grid-template-columns:minmax(76px,29%) 1fr; }
}
@media print {
  .dossier { color:#000; width:100%; }
  .dossier .print-resume { display:none!important; }
  #resume .plate-heading { padding:0 0 8pt; }
  #resume h1 { font-size:30pt; }
  #resume .plate-routes,#resume .plate-reading { padding:6pt 0; }
  #resume .plate-reading { display:block; }
  #resume .plate-intro,#resume .plate-reading p,#resume .manifest dd,#resume .route-link { font-size:10pt; line-height:1.35; }
  #resume .plate-reading h2 { font-size:14pt; margin:0 0 4pt; break-after:avoid; }
  #resume p,#resume .manifest > div { break-inside:avoid; }
  #resume .manifest > div { padding:2pt 0; }
}
`;
