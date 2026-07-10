import type { Update } from "../types";

export const progress1: Update = {
  slug: "progress-1",
  number: "01",
  kicker: "Literature Review & Architecture Design",
  title: "Framing the Problem",
  subtitle: "& designing layered deception",
  status: "Complete",
  date: "Proposal phase",
  lead:
    "The first phase turned a broad cyber-deception idea into a focused research problem: how can a layered honeynet make multi-stage attacker behaviour observable? It produced a literature review that establishes the visibility gap, a set of design requirements, a justified three-layer architecture, and a measurement framework — the conceptual foundation the rest of the project is built on.",
  meta: ["5 research questions", "3 deception layers", "6 literature themes", "3 behavioural metrics"],
  headline: [
    { value: "5", label: "Research Questions", caption: "RQ1–RQ5" },
    { value: "3", label: "Deception Layers", caption: "network · host · data" },
    { value: "6", label: "Literature Themes", caption: "reviewed & synthesised" },
    { value: "3", label: "Behavioural Metrics", caption: "misdirection · delay · engagement" },
  ],
  sections: [
    {
      type: "prose",
      title: "What this phase covered",
      paragraphs: [
        "Cyber deception technologies such as honeypots and honeynets provide controlled environments for observing malicious behaviour. Traditional honeypots are useful for capturing initial interaction, but they typically simulate only isolated services and therefore reveal little about what an attacker does after gaining a foothold.",
        "Progress 1 addressed that limitation conceptually. Rather than presenting a single isolated target, the project proposes a Deception-in-Depth architecture that offers a plausible path from network-facing deception, to internal host and Active Directory deception, and finally to deeper data or API-oriented lures. The deliverables of this phase were a literature review, a derived set of design requirements, a three-layer architecture, and the behavioural metrics used to evaluate it.",
      ],
    },
    {
      type: "detail",
      title: "The problem: a visibility gap",
      intro:
        "The review frames the project as a response to a visibility problem — conventional honeypots are useful sensors, but they rarely sustain the environmental continuity needed to observe multi-stage attacker behaviour.",
      items: [
        {
          title: "Single-layer blindness",
          tag: "Problem",
          body: [
            "Low- and high-interaction honeypots are strong at capturing reconnaissance, brute-force attempts and initial exploitation, but they are structurally weak at observing lateral movement, credential harvesting, collection and exfiltration.",
            "Once an attacker would normally move inward, a single-service honeypot has nothing more to offer — the session simply ends, and the most interesting behaviour is never seen.",
          ],
        },
        {
          title: "Environmental continuity is required",
          tag: "Need",
          body: [
            "Multi-stage observation requires plausible continuation paths. Attackers must encounter a believable progression from exposed services, to internal hosts, and then to higher-value data or cloud resources.",
            "This reframes the design goal: the environment must be more than a set of decoys — it must be a coherent, navigable story that an attacker is willing to keep following.",
          ],
        },
        {
          title: "Evaluation must measure behaviour, not just detection",
          tag: "Lens",
          body: [
            "Detection rate alone cannot show whether deception changed behaviour. The literature motivates moving toward behavioural measures such as misdirection, delay, engagement depth, path expansion, and tactic-level observation.",
            "This directly shapes the project's evaluation method and the metrics defined later in this phase.",
          ],
        },
      ],
    },
    {
      type: "detail",
      title: "Literature themes reviewed",
      intro:
        "Six research areas were reviewed and synthesised. Each contributed a concrete implication for the architecture, so the review reads as a design rationale rather than a list of sources.",
      items: [
        {
          title: "Honeypot & honeynet taxonomy",
          body: [
            "Establishes the strengths and structural blind spots of single-layer sensors and situates the project within existing deception categories.",
            "Design implication: the architecture needs more than an exposed service layer — it needs believable follow-on systems.",
          ],
        },
        {
          title: "Adaptive cyber deception",
          body: [
            "Deception is more convincing when the environment responds to observed attacker actions rather than exposing everything at once.",
            "Design implication: staged / progressive revelation of deeper assets after meaningful interaction.",
          ],
        },
        {
          title: "Military deception principles",
          body: [
            "Misdirection and plausibility are treated as first-class design foundations — the environment should guide, not merely trap.",
            "Design implication: breadcrumbs must be plausible and operationally coherent, not obvious flags.",
          ],
        },
        {
          title: "Host & Active Directory deception",
          body: [
            "Internal identity systems and credentials are central to modern lateral-movement decisions.",
            "Design implication: the host layer includes Active Directory, decoy accounts, credential placement and enterprise-style hosts.",
          ],
        },
        {
          title: "Honeytokens & decoy data",
          body: [
            "Tokens and decoy files work best when they are uniquely attributable and connected to plausible attacker goals.",
            "Design implication: cloud keys, honeyfiles and decoy storage are tagged so their use can reconstruct attacker intent.",
          ],
        },
        {
          title: "MITRE ATT&CK / D3FEND",
          body: [
            "Standard frameworks provide a shared vocabulary connecting observed actions to tactics and defensive deception techniques.",
            "Design implication: telemetry is mapped to tactics such as discovery, credential access, lateral movement and collection.",
          ],
        },
      ],
    },
    {
      type: "table",
      title: "Research questions",
      head: ["RQ", "Question", "What it tests"],
      rows: [
        ["RQ1", "How does layered deception influence attacker navigation?", "Whether attackers move beyond the first honeypot into internal paths."],
        ["RQ2", "To what extent do deception artifacts influence decisions?", "Whether planted credentials / documents drive reuse and access."],
        ["RQ3", "Does staged / layered deception increase engagement?", "Whether progressive exposure yields deeper exploration."],
        ["RQ4", "How does layered deception affect interaction time?", "Whether deception introduces measurable delay / friction."],
        ["RQ5", "What activities are observable across the lifecycle?", "Which behaviours can be captured and mapped to ATT&CK."],
      ],
    },
    {
      type: "detail",
      title: "Design requirements derived from the review",
      intro:
        "The literature review produced practical requirements used to judge whether the architecture can support meaningful observation.",
      items: [
        { title: "Plausible entry points", body: ["The network-facing layer must look worth probing without appearing unrealistically vulnerable or empty — believable banners, exposed ports and initial credentials."] },
        { title: "Internal continuation paths", body: ["The attacker must discover internal hosts, identities, shares and credentials that make lateral movement plausible enough to continue the session."] },
        { title: "High-value end targets", body: ["The data / cloud layer must provide realistic objectives — fake storage, API keys, documents and cloud references that reveal collection and exfiltration intent."] },
        { title: "Cross-layer observability", body: ["Logs cannot remain isolated per service; identities, timestamps and artifact IDs must be preserved so sessions can be reconstructed across layers."] },
        { title: "Progressive revelation", body: ["The system should not reveal every asset at once; each layer becomes more visible as the attacker demonstrates interest and commitment."] },
        { title: "Fidelity vs. safety", body: ["The environment must be realistic enough to sustain interaction while staying isolated, resettable and free of genuine sensitive data."] },
      ],
    },
    {
      type: "detail",
      title: "The three-layer architecture",
      intro:
        "The proposed system is organised into three deception layers supported by virtualization and centralized telemetry. Each layer corresponds to a different stage of attacker activity.",
      items: [
        {
          title: "Layer 1 — Network deception",
          tag: "Recon / Initial Access",
          body: [
            "Attacker-facing services (T-Pot CE: SSH, HTTP, SMB and more) create the first believable contact point.",
            "It captures scanning, probing, banner interpretation, exploit selection and credential attempts — and produces the signals that justify exposing internal lures.",
          ],
        },
        {
          title: "Layer 2 — Host / Active Directory deception",
          tag: "Execution / Lateral Movement",
          body: [
            "A GOAD-based internal enterprise environment provides identity realism: a domain controller, workstations, a file server and planted artifacts.",
            "It is where enumeration, credential harvesting, privilege-path discovery and lateral movement become observable.",
          ],
        },
        {
          title: "Layer 3 — Data / Cloud deception",
          tag: "Collection / Exfiltration",
          body: [
            "Higher-value lures (HoneyLambda, decoy buckets, fake API keys, cloud references) test whether attackers pursue cloud targets and attempt exfiltration-like actions.",
            "It provides a reason to continue beyond host access, closing the multi-stage story.",
          ],
        },
      ],
    },
    {
      type: "detail",
      title: "Behavioural metrics defined",
      intro:
        "Because the environment is composed entirely of deceptive assets, misdirection is operationalised as attacker path deviation and interaction with decoy-induced elements. All metrics are session-based and derived from observable logs.",
      items: [
        {
          title: "Misdirection",
          body: [
            "Decoy Path Engagement Rate (DPER) = actions on decoy elements / total actions.",
            "Path Expansion Factor (PEF) = observed action count / minimal-path action count.",
            "Dead-End Interaction Count (DIC) = actions on assets that cannot lead to meaningful progression.",
          ],
        },
        {
          title: "Delay",
          body: [
            "Additional time attackers spend interacting with deceptive assets — session duration (first to last log), per-layer dwell time, and time-to-abandonment.",
          ],
        },
        {
          title: "Engagement",
          body: [
            "Depth and diversity of attacker actions — action count, number of distinct ATT&CK techniques, and the highest layer reached (1, 2, or 3).",
          ],
        },
      ],
    },
    {
      type: "arch",
      title: "Architecture at a glance",
      intro:
        "The three deception layers stack into a single navigable path, each mapped to a stage of attacker activity and supported by centralized telemetry.",
      layers: [
        { label: "Layer 1 — Network deception", tag: "Recon / Initial Access", color: "cedar", points: ["T-Pot CE", "SSH · HTTP · SMB", "Crafted banners", "Seven Kingdoms portal", "Scan & auth capture"] },
        { label: "Layer 2 — Host / Active Directory", tag: "Execution / Lateral Movement", color: "moss", points: ["GOAD-light AD", "DC01 · DC02", "SRV02 host", "Decoy accounts", "Planted credentials & honeyfiles"] },
        { label: "Layer 3 — Data / Cloud", tag: "Collection / Exfiltration", color: "ink", points: ["HoneyLambda", "Decoy API keys / buckets", "Cloud references", "CloudWatch telemetry"] },
      ],
    },
    {
      type: "cards",
      title: "Experimental scenarios",
      items: [
        { title: "Scenario A — Network only", body: "Only network honeypots are exposed. Purpose: establish baseline attacker behaviour." },
        { title: "Scenario B — Network + host", body: "Internal hosts and decoy credentials are introduced. Purpose: observe exploration and lateral-movement attempts." },
        { title: "Scenario C — Full layered", body: "Data-level decoys such as cloud credentials are added. Purpose: observe progression toward higher-value assets." },
      ],
    },
    {
      type: "table",
      title: "MITRE ATT&CK coverage by layer",
      head: ["Layer", "Tactic", "Example technique", "Observable evidence"],
      rows: [
        ["L1 Network", "Reconnaissance", "T1595 / T1046 Scanning", "Port scans, banner grabs"],
        ["L1 Network", "Credential Access", "T1110 Brute Force", "Failed login attempts"],
        ["L2 Host / AD", "Privilege Escalation", "T1068", "Process creation, token abuse"],
        ["L2 Host / AD", "Lateral Movement", "T1021 Remote Services", "SMB / RDP auth logs"],
        ["L2 Host / AD", "Persistence", "T1053 Scheduled Task", "Task creation"],
        ["L3 Data / Cloud", "Collection", "T1530 Data from Cloud Storage", "Object listing attempts"],
        ["L3 Data / Cloud", "Exfiltration", "T1567 Over Web Services", "API usage anomalies"],
      ],
    },
    {
      type: "detail",
      title: "Scope, threat model & guardrails",
      items: [
        { title: "Threat model", body: ["The environment targets opportunistic attackers and practitioners performing scanning, authentication attempts, host exploration, credential reuse and data access — not highly targeted APT campaigns."] },
        { title: "Anti-patterns explicitly avoided", body: ["Overtly fake assets, single-step total compromise, over-hardened systems, unobservable deception, and any real external credentials — each of which would collapse the behavioural metrics or create ethical risk."] },
        { title: "Feasibility choices", body: ["A limited VM count, established open-source tools, snapshot-based reset and a behavioural (not detection) focus keep the project deliverable within the capstone timeframe."] },
      ],
    },
    {
      type: "prose",
      title: "Conclusions — what Progress 1 established",
      emphasis: true,
      paragraphs: [
        "A clear research gap: existing work discusses deception techniques and adaptive honeynets, but there is limited controlled evaluation of how layered deception changes attacker navigation across network, host and data/cloud stages.",
        "A justified system architecture: the three-layer design responds directly to the need for environmental continuity and post-compromise observation.",
        "A measurement direction: evaluation shifts from alert generation toward behavioural evidence — how attackers navigate, what lures they follow, and how deeply they engage. This foundation drives every later phase.",
      ],
    },
  ],
};
