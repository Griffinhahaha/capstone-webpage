import type { Update } from "../types";

export const progress2: Update = {
  slug: "progress-2",
  number: "02",
  kicker: "Implementation & Environment Deployment",
  title: "From Concept to Infrastructure",
  subtitle: "a working layered honeynet",
  status: "Complete",
  date: "Interim report · 28 May 2026",
  lead:
    "The second phase converted the architecture into working infrastructure on a Proxmox mini-server: a network deception layer, a GOAD-light Active Directory environment, host-level operational artifacts, a serverless internal deception layer, and lightweight reconstructable telemetry. It also introduced an operational-friction experiment that proved attackers can be kept engaged rather than blocked.",
  meta: ["6 virtual machines", "40+ T-Pot services", "cross-layer breadcrumb", "5 telemetry sources"],
  headline: [
    { value: "6", label: "Virtual Machines", caption: "Proxmox VE" },
    { value: "40+", label: "T-Pot Services", caption: "honeypot & analysis containers" },
    { value: "2", label: "Domain Controllers", caption: "DC01 · DC02" },
    { value: "5", label: "Telemetry Sources", caption: "lightweight, reconstructable" },
  ],
  sections: [
    {
      type: "prose",
      title: "From concept to working infrastructure",
      paragraphs: [
        "At the proposal stage the architecture was conceptual, and the main concern was feasibility on limited hardware within the capstone timeframe. This phase answered that concern by building the environment on Proxmox VE with a deliberately small number of virtual machines, snapshots for repeatability, and open-source tooling.",
        "The design prioritises meaningful cross-layer interaction over broad infrastructure coverage. A larger environment could appear more realistic, but would introduce more troubleshooting, telemetry noise and maintenance burden; a smaller environment supports clearer experimentation.",
      ],
    },
    {
      type: "table",
      title: "Virtualization infrastructure (Proxmox VMs)",
      head: ["VMID", "Host", "Role"],
      rows: [
        ["100", "did-tpot-l1", "External network-facing deception layer (T-Pot)"],
        ["101", "did-goad-mgmt", "GOAD management / internal administration node"],
        ["103", "SRV02", "Internal Windows interaction & deception host"],
        ["104", "DC01", "Primary Active Directory Domain Controller"],
        ["105", "DC02", "Secondary Active Directory Domain Controller"],
        ["107", "did-honeylambda-l3", "Advanced internal / serverless deception layer"],
      ],
      note: "Segmented virtual bridges separate attacker-facing, internal enterprise, and management/monitoring traffic. Snapshots support experiment reproducibility and rollback.",
    },
    {
      type: "figures",
      title: "Proxmox VM layout",
      cols: 1,
      items: [
        {
          src: "/figures/infra_proxmox.png",
          alt: "Proxmox VM layout",
          caption: "Proxmox VE datacenter showing the six project VMs (did-tpot-l1, did-goad-mgmt, SRV02, DC01, DC02, did-honeylambda-l3).",
        },
      ],
    },
    {
      type: "detail",
      title: "Layer 1 — Network deception (T-Pot)",
      intro:
        "The external interaction surface is implemented with T-Pot CE and verified operational: 40+ honeypot and analysis containers running behind the full ELK telemetry stack.",
      items: [
        {
          title: "Honeypot fleet",
          body: [
            "Running services include Cowrie (SSH/telnet), Dionaea (multi-service/malware), Heralding (credential-oriented), Conpot (ICS/industrial protocols), Elasticpot, Wordpot, Redishoneypot, Mailoney, Dicompot, Sentrypeer and Honeytrap, among others.",
            "This breadth captures scanning, authentication attempts, shell interaction and early-stage attacker behaviour across many protocols from a single host.",
          ],
          figure: {
            src: "/figures/tpot_web.png",
            alt: "T-Pot web interface",
            caption: "T-Pot 24.04.1 landing page (Attack Map, Cyberchef, Elasticvue, Kibana, Spiderfoot).",
          },
        },
        {
          title: "Telemetry & analysis stack",
          body: [
            "Elasticsearch, Logstash and Kibana provide storage, ingestion and dashboards; Suricata, p0f, Fatt and Spiderfoot add network-level analysis.",
            "The stack turns raw honeypot output into queryable, timestamped telemetry suitable for later reconstruction.",
          ],
          figure: {
            src: "/figures/kibana_dashboard.png",
            alt: "Kibana honeypot dashboard",
            caption: "Kibana T-Pot dashboard: per-honeypot attack counts, histograms and a live attack map.",
          },
        },
        {
          title: "Custom deception portal (\u201cSeven Kingdoms\u201d)",
          tag: "project addition",
          body: [
            "A custom Flask application is exposed on port 8081 and presents a believable corporate access page referencing an identity provider, VPN, admin console, domain, domain controller and certificate authority.",
            "It writes its own interaction stream (portal.jsonl) and acts as the narrative bridge from the external surface toward internal systems — a lightweight Layer-1 breadcrumb.",
          ],
        },
      ],
    },
    {
      type: "table",
      title: "Live honeypot attack counts (Kibana, 24 h)",
      head: ["Honeypot", "Attacks (24 h)"],
      rows: [
        ["Honeytrap", "~1,000"],
        ["Dionaea", "12"],
        ["ConPot", "6"],
        ["Adbhoney", "4"],
        ["Cowrie", "4"],
        ["Miniprint", "3"],
        ["Sentrypeer", "1"],
      ],
      note: "From the Kibana T-Pot dashboard above; ~1k honeypot attacks captured in a single day confirm the layer is live and generating telemetry.",
    },
    {
      type: "detail",
      title: "Layer 2 — Host & Active Directory deception",
      intro:
        "A GOAD-light environment provides identity realism across DC01, DC02 and the internal host SRV02, enabling observation beyond isolated honeypot interaction.",
      items: [
        {
          title: "GOAD-light Active Directory",
          body: [
            "A lightweight Active Directory lab simulates enterprise Windows infrastructure — domain services, user and service accounts, and selected deceptive AD objects — using GOAD as the base to reduce setup complexity.",
            "It supplies the identity context that makes internal exploration and lateral-movement decisions plausible.",
          ],
          figure: {
            src: "/figures/goad_provisioning.png",
            alt: "GOAD-light provisioning",
            caption: "GOAD-light Ansible provisioning recap for dc01, dc02 and srv02.",
          },
        },
        {
          title: "SRV02 operational artifacts",
          body: [
            "The internal host SRV02 hosts believable operational residue rather than obvious flags: legacy deployment credentials, deployment notes, deployment scripts, scheduled-task residue and configuration artifacts.",
            "Concretely these include legacy_credentials.txt, ops_notes.txt, deploy.ps1 and a LegacyDeployFallback scheduled task, plus a legacy_archive SMB share of migration/backup/cloud-sync files.",
          ],
          figure: {
            src: "/figures/srv02_artifacts.png",
            alt: "SRV02 operational artifacts",
            caption: "SRV02 legacy_credentials.txt and ops_notes.txt — believable deployment residue pointing to a fallback workflow.",
          },
        },
        {
          title: "Convergent breadcrumb design",
          body: [
            "The artifacts reinforce a single story from several directions — a backup script, a browser bookmark, an environment file and a log all point toward the same cloud fallback endpoint.",
            "This convergence makes the path plausible: the attacker is guided, not railroaded.",
          ],
        },
      ],
    },
    {
      type: "detail",
      title: "Layer 3 — HoneyLambda serverless deception",
      items: [
        {
          title: "Serverless continuation surface",
          body: [
            "HoneyLambda exposes controlled internal/cloud API endpoints referenced by the SRV02 deployment artifacts, allowing interaction to continue beyond static host-level residue.",
            "It extends the artifact-based approach into an instrumented endpoint that records structured telemetry, demonstrating that a deception artifact can lead to an observable cloud/serverless interaction.",
          ],
          figure: {
            src: "/figures/honeylambda_deploy.png",
            alt: "HoneyLambda deployment",
            caption: "HoneyLambda serverless deploy exposing the get-pass API Gateway endpoint (trap-dev-honeylambda).",
          },
        },
      ],
    },
    {
      type: "detail",
      title: "Operational-friction experiment",
      intro:
        "A limited operational-friction experiment simulated realistic enterprise inconsistencies to test whether attackers continue investigating after encountering problems.",
      items: [
        {
          title: "Introduced inconsistencies",
          body: [
            "Stale credentials, conflicting deployment notes, partial workflow failures and disabled automation artifacts were placed on SRV02.",
            "Crucially, the environment preserves continuation possibility through partially functional workflow residue and fallback references instead of fully blocking progression.",
          ],
        },
        {
          title: "Observed behaviour",
          body: [
            "During testing the simulated workflow did not terminate after failed or inconsistent artifacts. Stale deployment credentials led to conflicting notes and partially broken scripts, which in turn encouraged investigation of scheduled tasks, configuration and fallback references.",
            "The experiment demonstrated that limited operational inconsistencies can influence progression behaviour while still preserving reconstructable interaction sequences.",
          ],
        },
      ],
    },
    {
      type: "list",
      title: "Telemetry sources",
      items: [
        "T-Pot interaction logs + Elasticsearch / Logstash indices",
        "PowerShell Operational logs",
        "Windows Task Scheduler Operational logs",
        "Shell / command history artifacts",
        "Host-level file interaction traces",
      ],
    },
    {
      type: "stats",
      title: "Telemetry volume (Elasticsearch daily indices)",
      items: [
        { value: "258,890", label: "logstash-2026.06.10", caption: "≈ 115.7 MB" },
        { value: "254,450", label: "logstash-2026.07.02", caption: "≈ 105 MB" },
        { value: "225,781", label: "logstash-2026.07.08", caption: "≈ 96.4 MB" },
        { value: "114,997", label: "logstash-2026.07.09", caption: "same-day at collection" },
      ],
    },
    {
      type: "detail",
      title: "Network segmentation & reset strategy",
      items: [
        {
          title: "Three segmented networks",
          body: [
            "Isolated Proxmox bridges separate an attacker-facing external network (T-Pot), an internal enterprise network (DC01, DC02, SRV02) and a management / monitoring network.",
            "Only the external layer is exposed; the internal and management segments are not reachable by the attacker, supporting safe containment and clearer analysis.",
          ],
        },
        {
          title: "Snapshot-based reproducibility",
          body: [
            "A clean snapshot is taken after stable deployment and an experiment-ready snapshot after deception assets are placed; the environment is restored to the experiment-ready state between runs.",
            "This makes repeated experiments consistent and keeps the operational burden of rebuilding low.",
          ],
        },
      ],
    },
    {
      type: "table",
      title: "Preliminary interaction sequence (T1–T7)",
      head: ["Stage", "Interaction", "Evidence source"],
      rows: [
        ["T1", "Layer-1 breadcrumb discovery", "T-Pot / deception-portal log"],
        ["T2", "SRV02 internal host identified", "command history / host trace"],
        ["T3", "Deployment artifacts enumerated", "file interaction trace"],
        ["T4", "Legacy credentials inspected", "file interaction trace"],
        ["T5", "Deployment workflow executed / investigated", "PowerShell Operational logs"],
        ["T6", "Scheduled task queried", "Task Scheduler logs"],
        ["T7", "Fallback workflow investigated", "command history / artifact trace"],
      ],
    },
    {
      type: "prose",
      title: "Conclusions — what Progress 2 established",
      emphasis: true,
      paragraphs: [
        "The environment moved from static honeypot interaction to multi-stage interaction observation: network deception → internal host → workflow-artifact interaction is demonstrably reachable and reconstructable.",
        "Operational friction is a genuine design strength — believable inconsistency increases interaction diversity without requiring adaptive deception or AI-driven behaviour, keeping the project feasible and interpretable.",
        "Lightweight, reconstructable telemetry is sufficient for capstone-scale analysis; a heavy enterprise SIEM is not needed to correlate activity across layers. This sets up the controlled walkthrough in Progress 3.",
      ],
    },
  ],
};
