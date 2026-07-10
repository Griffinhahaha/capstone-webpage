import type { Update } from "../types";

export const progress3: Update = {
  slug: "progress-3",
  number: "03",
  kicker: "Controlled Walkthrough & Behavioural Analysis",
  title: "Controlled Walkthrough",
  subtitle: "& behavioural analysis",
  status: "Complete",
  date: "04 Jul 2026",
  lead:
    "A single controlled walkthrough traversed all three deception layers — from the external portal to a serverless cloud trap — under the marker p3walk-20260704T145110Z. Every figure below is reconstructed from captured telemetry, not estimated. The purpose was to generate one clean, reconstructable multi-stage interaction sequence for analysis, not to emulate a real adversary.",
  meta: ["session p3walk-20260704T145110Z", "duration 37 s", "scenario C (full layered)", "9 steps"],
  headline: [
    { value: "0.778", label: "DPER", caption: "decoy path engagement rate" },
    { value: "3.0", label: "PEF", caption: "path expansion factor" },
    { value: "2", label: "DIC", caption: "dead-end interactions" },
    { value: "3/3", label: "Depth", caption: "layers reached" },
  ],
  sections: [
    {
      type: "prose",
      title: "What we did",
      paragraphs: [
        "The final experiment was conducted as a controlled attacker-like walkthrough. A unique marker, p3walk-20260704T145110Z, was used to correlate activity across layers; it appears in both the external web requests and the HoneyLambda telemetry.",
        "The operator accessed the external portal, requested a T-Pot marker path, enumerated SRV02 shares, reviewed the legacy_archive artifact structure, searched for fallback references, extracted the HoneyLambda URL, invoked it, and then reviewed the resulting CloudWatch evidence. Each action generated evidence used in the final timeline and metrics.",
      ],
    },
    {
      type: "path",
      title: "Cross-layer attacker path",
      nodes: [
        { name: "External Portal", layer: "L1" },
        { name: "T-Pot Marker", layer: "L1" },
        { name: "SRV02 Archive", layer: "L2" },
        { name: "Fallback URL", layer: "L2" },
        { name: "HoneyLambda", layer: "L3", note: "HTTP 200" },
        { name: "CloudWatch", layer: "L3" },
      ],
    },
    {
      type: "table",
      title: "Reconstructed timeline",
      head: ["Time (UTC)", "Layer", "Observed action", "ATT&CK"],
      rows: [
        ["14:51:20", "L1", "External deception portal accessed", "T1595"],
        ["14:51:20", "L1", "T-Pot marker path requested", "T1595"],
        ["14:51:20", "L1", "T-Pot backend telemetry reviewed", "T1595"],
        ["14:51:30", "L2", "SRV02 SMB shares listed", "T1135"],
        ["14:51:35", "L2", "legacy_archive recursively enumerated", "T1083"],
        ["14:51:45", "L2", "Artifacts downloaded and searched", "T1039"],
        ["14:51:50", "L2", "Cloud fallback URL extracted", "T1552.001"],
        ["14:51:57", "L3", "HoneyLambda endpoint invoked", "T1071.001"],
        ["14:51:57", "L3", "Lambda telemetry generated", "T1071.001"],
      ],
    },
    {
      type: "detail",
      title: "Stage-by-stage narrative",
      intro:
        "Each stage of the walkthrough is expanded below with what happened, the evidence it produced, and the corresponding screenshot.",
      items: [
        {
          title: "1 · External deception portal",
          tag: "L1",
          body: [
            "The operator first interacted with the \u201cSeven Kingdoms\u201d corporate portal, which references ADFS, VPN, an admin console, domain, domain controller and certificate authority.",
            "This established the initial narrative frame: the environment appears to represent an enterprise with identity services and remote access — evidence captured in the portal marker response.",
          ],
          figure: {
            src: "/figures/fig01_seven_kingdoms_portal.png",
            alt: "Seven Kingdoms deception portal",
            caption: "Fig. 1 — External deception portal (Seven Kingdoms corporate access page).",
          },
        },
        {
          title: "2 · T-Pot marker request",
          tag: "L1",
          body: [
            "A marker path was requested against the T-Pot web surface. Although a not-found response looks uninteresting in a normal web context, in a honeynet it records probing behaviour and creates a timestamped correlation point.",
            "T-Pot backend telemetry (Elasticsearch, index logstash-2026.07.04) later confirmed 13 corroborating events for the marker from source 192.168.1.250 to the portal on 192.168.1.30:8081.",
          ],
        },
        {
          title: "3 · SRV02 share discovery",
          tag: "L2",
          body: [
            "The operator listed SMB shares on SRV02 and identified legacy_archive — the transition from external web interaction to internal-looking enterprise artifact interaction.",
            "The share exposed directories that appear operationally meaningful: backup, browser_export, cloud_sync, docs, logs, migration, scripts, temp and vpn.",
          ],
          figure: {
            src: "/figures/fig02_srv02_legacy_archive_listing.png",
            alt: "SRV02 legacy_archive listing",
            caption: "Fig. 2 — SRV02 legacy_archive share structure.",
          },
        },
        {
          title: "4 · Artifact enumeration & collection",
          tag: "L2",
          body: [
            "The archive was recursively enumerated and its files downloaded and searched. Several artifacts converged on the same cloud-fallback story: backup_restore.ps1 referenced a fallback API URL, bookmarks_export.csv contained a Cloud Fallback API bookmark, and archive_sync.env set CLOUD_FALLBACK=true.",
            "Two references were deliberate dead-ends: sync_test_old.ps1 and an archive-sync log both pointed at an unreachable node, backup-srv01 — non-progressing interactions that still read as plausible operational debt.",
          ],
          figure: {
            src: "/figures/fig03_fallback_keyword_hits.png",
            alt: "Fallback keyword hits",
            caption: "Fig. 3 — Artifact keyword hits converging on the cloud fallback endpoint.",
          },
        },
        {
          title: "5 · Fallback URL extraction",
          tag: "L2",
          body: [
            "From the artifacts the operator extracted the cloud fallback endpoint — an API Gateway get-pass URL. This is a credential-adjacent discovery: the path was found through files that appear to belong to backup, migration and validation workflows, not through random scanning.",
          ],
        },
        {
          title: "6 · HoneyLambda invocation",
          tag: "L3",
          body: [
            "Invoking the URL with the P3 marker reached HoneyLambda, which returned an HTTP 200 trap response — confirming continuation from internal operational residue into a cloud/serverless endpoint.",
          ],
          figure: {
            src: "/figures/fig04_honeylambda_http_response.png",
            alt: "HoneyLambda HTTP response",
            caption: "Fig. 4 — HoneyLambda HTTP 200 trap response.",
          },
        },
        {
          title: "7 · CloudWatch telemetry",
          tag: "L3",
          body: [
            "CloudWatch recorded the invocation and response workflow, capturing the marker, source IP, HTTP method, resource path, query parameter, user agent, response selection and completion.",
            "The same marker appearing in both the external interaction record and the Lambda telemetry closes a fully reconstructable end-to-end path.",
          ],
          figure: {
            src: "/figures/fig05_cloudwatch_marker_telemetry.png",
            alt: "CloudWatch marker telemetry",
            caption: "Fig. 5 — CloudWatch telemetry confirming the P3 marker end-to-end.",
          },
        },
      ],
    },
    {
      type: "table",
      title: "MITRE ATT&CK mapping",
      head: ["Technique", "Behaviour", "Confidence", "Layer"],
      rows: [
        ["T1595 Active Scanning", "Accessed external portal and marker path", "Medium", "L1"],
        ["T1135 Network Share Discovery", "Listed SMB shares on SRV02", "High", "L2"],
        ["T1083 File & Directory Discovery", "Recursively enumerated legacy_archive", "High", "L2"],
        ["T1039 Data from Network Shared Drive", "Downloaded files from the share", "High", "L2"],
        ["T1552.001 Credentials in Files", "Reviewed fallback URLs & account notes", "Medium", "L2"],
        ["T1071.001 Web Protocols", "Invoked API Gateway endpoint over HTTPS", "Medium", "L3"],
      ],
      note: "The mapping is intentionally conservative — PowerShell execution was NOT claimed, because the script was reviewed but not executed in the final run.",
    },
    {
      type: "detail",
      title: "Behavioural metric results",
      intro:
        "Metrics are computed from the structured datasets. They are descriptive measures for a single controlled run, not statistical estimates.",
      items: [
        {
          title: "Misdirection — DPER 0.778, PEF 3.0, DIC 2",
          body: [
            "Decoy Path Engagement Rate is 0.778: 7 of the 9 walkthrough actions are linked to a tagged deception artifact.",
            "Path Expansion Factor is 3.0: the operator performed 9 actions against a minimal direct path of 3 (one productive action per layer). Dead-End Interaction Count is 2 (the backup-srv01 references).",
            "Together these show the artifact chain shaped navigation — the endpoint was reached by following clues, not by guessing.",
          ],
        },
        {
          title: "Delay — 37 s session, 10 s + 7 s transitions",
          body: [
            "The controlled run lasted 37 seconds; layer transitions were L1→L2 = 10 s and L2→L3 = 7 s.",
            "Because the run is controlled, delay is interpreted as path-friction ordering across nine sequential investigative steps rather than organic attacker dwell time.",
          ],
        },
        {
          title: "Engagement — depth 3/3, 6 techniques",
          body: [
            "The walkthrough reached all three layers and exercised six distinct ATT&CK techniques across 9 steps, corroborated by 13 T-Pot backend events.",
            "A single technology did not produce the whole story; the value came from the chain across web, SMB and cloud/serverless technologies.",
          ],
        },
      ],
    },
    {
      type: "stats",
      title: "Session facts",
      items: [
        { value: "37 s", label: "Session duration", caption: "controlled run" },
        { value: "9", label: "Walkthrough steps", caption: "7 attacker · 2 analyst" },
        { value: "6", label: "ATT&CK techniques", caption: "distinct" },
        { value: "13", label: "T-Pot backend hits", caption: "marker corroboration" },
      ],
    },
    {
      type: "prose",
      title: "Conclusions — what Progress 3 established",
      emphasis: true,
      paragraphs: [
        "The environment achieved genuine multi-layer engagement rather than isolated web interaction: the operator moved from external web interaction, into an internal-looking SMB archive, and then into a serverless cloud deception endpoint.",
        "Telemetry continuity was proven — a single marker correlated HTTP interaction, SMB artifact discovery, API invocation and CloudWatch telemetry into one reconstructable path. The artifact evidence is the explanatory bridge that turns an otherwise isolated API call into the end of a story.",
        "The result should be read as a proof of method: a small Deception-in-Depth honeynet can be constructed, exercised end-to-end, and analysed with lightweight telemetry — while honestly stating that the activity was controlled and not a real compromise.",
      ],
    },
  ],
};
