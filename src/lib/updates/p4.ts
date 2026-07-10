import type { Update } from "../types";

export const progress4: Update = {
  slug: "progress-4",
  number: "04",
  kicker: "Analysis Outputs & Finalization",
  title: "Analysis Outputs",
  subtitle: "& reproducible pipeline",
  status: "Complete",
  date: "Jul 2026",
  lead:
    "The final phase converted raw evidence into structured, schema-consistent datasets and a reproducible analysis pipeline, then derived the metrics, ATT&CK mapping and attacker-path visualization used across this report. The result is an auditable evidence bundle in which every claim can be traced back to source data.",
  meta: ["4 structured datasets", "Appendix B/C schema", "deterministic pipeline", "audit-ready bundle"],
  headline: [
    { value: "4", label: "Structured Datasets", caption: "+ SQLite mirror" },
    { value: "22", label: "Normalized Events", caption: "9 steps + 13 backend hits" },
    { value: "12", label: "Deception Artifacts", caption: "2 dead-ends tagged" },
    { value: "7", label: "Interaction Edges", caption: "cross-layer path" },
  ],
  sections: [
    {
      type: "prose",
      title: "What we did",
      paragraphs: [
        "Progress 4 focused on converting raw evidence into interpretable analysis outputs. Instead of adding new deception features, the phase consolidated what already worked and demonstrated it through a controlled, end-to-end path with traceable evidence.",
        "A lightweight Python pipeline normalizes the Progress-3 evidence bundle into the proposal's Appendix B/C schema, computes the behavioural metrics, and regenerates the attacker-path diagram — all deterministically from source evidence.",
      ],
    },
    {
      type: "table",
      title: "Structured telemetry datasets (Appendix B/C)",
      head: ["Dataset", "Rows", "Content"],
      rows: [
        ["session_log.csv", "1", "Session p3walk · 37 s · L1→L2→L3 · depth 3"],
        ["event_log.csv", "22", "9 walkthrough steps + 13 T-Pot backend hits"],
        ["artifact_log.csv", "12", "Deception artifacts (2 non-progressing dead-ends)"],
        ["edge_log.csv", "7", "Cross-layer attacker navigation edges"],
      ],
      note: "All four are mirrored to telemetry.sqlite for ad-hoc querying. Filenames follow the fixed project convention.",
    },
    {
      type: "figures",
      title: "Attacker-path diagram",
      cols: 1,
      intro:
        "Generated from the edge log — the layer-coloured cross-layer path used throughout this report.",
      items: [
        { src: "/figures/fig00_attack_path_diagram.png", alt: "Cross-layer attacker path diagram", caption: "Fig. — External portal → T-Pot → SRV02 legacy_archive → fallback URL → HoneyLambda (200) → CloudWatch." },
      ],
    },
    {
      type: "detail",
      title: "The telemetry pipeline",
      intro:
        "The pipeline implements the proposal's telemetry-processing design as executable code (standard library only), so downstream metrics, ATT&CK mapping and visualization all consume the same validated datasets.",
      items: [
        {
          title: "Ingestion & normalization",
          body: [
            "Raw sources — the reconstructed timeline, the T-Pot Elasticsearch export, the SRV02 artifact keyword hits and the extracted HoneyLambda URL — are parsed and converted into a consistent event schema.",
            "Normalization lets events from heterogeneous sources (web, SMB, cloud) be analysed with one structure.",
          ],
        },
        {
          title: "Session grouping & artifact tagging",
          body: [
            "Events are grouped into the controlled-walkthrough session, and each event is tagged with the deception artifact it touched (portal, share, backup script, fallback URL, HoneyLambda, and so on).",
            "Artifact tagging is what makes the Decoy Path Engagement Rate and Dead-End Interaction Count computable from data.",
          ],
        },
        {
          title: "Interaction-edge generation & export",
          body: [
            "Normalized events are converted into directed interaction edges with a depth level, reconstructing the attacker's navigation as a path rather than isolated events.",
            "Outputs are exported to four CSV datasets plus a SQLite mirror, and the whole run is reproducible with a single command.",
          ],
        },
      ],
    },
    {
      type: "detail",
      title: "Analysis outputs produced",
      intro: "The pipeline and evidence bundle produced the analyst-facing outputs used throughout the report.",
      items: [
        { title: "Reconstructed timeline", body: ["A chronological cross-layer sequence (9 steps) with per-step ATT&CK mapping, exported as CSV and Markdown."] },
        { title: "Attacker-path diagram", body: ["A layer-coloured diagram generated from the edge log (Mermaid source plus SVG/PNG) showing external portal → T-Pot → SRV02 → fallback URL → HoneyLambda → CloudWatch."] },
        { title: "Behavioural metric summary", body: ["DPER (0.778), PEF (3.0), DIC (2), delay and engagement — computed from the datasets and written to JSON and Markdown."] },
        { title: "MITRE ATT&CK mapping", body: ["Six techniques spanning reconnaissance, discovery, collection, credential-adjacent review and web-based continuation."] },
        { title: "Evidence bundle", body: ["Raw and processed evidence, six screenshots (fig00–fig05), a file manifest and SHA-256 checksums for auditability."] },
        { title: "Threat analysis report", body: ["An analyst-facing post-interaction write-up demonstrating practical utility, with an explicit caveat that the activity was controlled."] },
      ],
    },
    {
      type: "table",
      title: "Research questions — final status",
      head: ["RQ", "Question", "Outcome"],
      rows: [
        ["RQ1", "Navigation", "Confirmed — traversal L1→L2→L3 following designed lures (edge log)."],
        ["RQ2", "Artifact influence", "Confirmed — artifact chain drove progression (DPER 0.778)."],
        ["RQ3", "Staged engagement", "Confirmed — depth 3 reached across 9 steps."],
        ["RQ4", "Delay / friction", "Confirmed — PEF 3.0 with 2 dead-end detours."],
        ["RQ5", "Lifecycle observation", "Confirmed — 6 ATT&CK techniques across the lifecycle."],
      ],
    },
    {
      type: "detail",
      title: "Reproducibility & auditability",
      items: [
        {
          title: "Deterministic, single-command analysis",
          body: [
            "The entire analysis re-derives every dataset, metric and figure from the source evidence, so nothing in the report is hand-entered or unverifiable.",
            "This is consistent with professional security-reporting practice, where claims should be traceable to underlying evidence.",
          ],
        },
        {
          title: "Documented assumptions",
          body: [
            "Where a metric needs a baseline — for example the minimal-path count used by the Path Expansion Factor — the assumption is explicit and configurable rather than hidden.",
          ],
        },
      ],
    },
    {
      type: "figures",
      title: "Telemetry evidence",
      cols: 1,
      intro:
        "Cross-layer telemetry captured during the walkthrough — Windows host auditing and cloud/serverless logs.",
      items: [
        { src: "/figures/powershell_log.png", alt: "PowerShell Operational / Security log", caption: "Windows Security auditing (event IDs 5140/5145/4663/4624) evidencing SMB share and object access on the internal host." },
        { src: "/figures/layer3_cloudwatch.png", alt: "Layer-3 HoneyLambda CloudWatch telemetry", caption: "HoneyLambda CloudWatch telemetry: invocation_received → response_sent (status 200), with marker, source IP, method, path and query." },
      ],
    },
    {
      type: "detail",
      title: "Evidence bundle structure",
      intro:
        "The Progress-3 bundle is organised so any figure or metric can be traced to its source.",
      items: [
        { title: "01_external", body: ["T-Pot marker responses, deception-portal response, and the Elasticsearch export (raw + pretty) with marker hits."] },
        { title: "02_srv02", body: ["SMB share list, recursive archive listing, downloaded artifacts, keyword hits, and the extracted HoneyLambda URL."] },
        { title: "03_honeylambda", body: ["HoneyLambda marker URL & HTTP response, plus the CloudWatch logs archive and index."] },
        { title: "04_timeline", body: ["final_timeline.csv/.md, metric_summary.md, and the attack_path diagram (mmd / svg / png)."] },
        { title: "06_screenshots · 07_final_package", body: ["Six figures (fig00–fig05), a file manifest and SHA-256 checksums for full auditability."] },
      ],
    },
    {
      type: "prose",
      title: "Overall project conclusions",
      emphasis: true,
      paragraphs: [
        "The project successfully moved from a conceptual Deception-in-Depth proposal to a working, layered honeynet, and then to a controlled experiment with fully reconstructable cross-layer evidence.",
        "Its central claim holds in a controlled, descriptive sense: a layered honeynet is useful not only when it logs interaction, but when its telemetry can be reconstructed into an analyst-readable, ATT&CK-mapped sequence. The strongest result is not a specific delay in minutes, but an observable chain of decisions that can be explained and mapped to a recognised framework.",
        "The contribution is a reproducible, manageable and academically defensible methodology for observing attacker progression across multiple deception layers — with realistic scope: descriptive rather than statistical, controlled rather than a claim about all attackers.",
      ],
    },
  ],
};
