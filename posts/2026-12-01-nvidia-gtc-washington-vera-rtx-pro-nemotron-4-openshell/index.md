---
title: "NVIDIA at GTC Washington: faster agent servers, open Nemotron 4 models and a shared safety runtime"
summary: "NVIDIA announced Vera RTX PRO Server, the Nemotron 4 open model family and the OpenShell safety runtime at GTC Washington on 1 December 2026, with agent tools up to 200x faster and Groq 3 LPX in full production."
date: "2026-12-01T11:30:00Z"
section: tech
tags: ["nvidia", "gtc", "ai-agents", "nemotron", "openshell", "groq"]
layout: feature
accent: green
kicker: "GTC Washington"
pointsTitle: "In short"
points:
  - "Vera RTX PRO Server is a new platform for AI-agent workloads, arriving from Cisco, Dell, HPE and Lenovo in the first half of 2027."
  - "Nemotron 4 Super leads a new open model family in early 2027, promising up to 5x token throughput; smaller models land sooner."
  - "OpenShell, an open secure runtime for agents, is now hosted by the CNCF and backed by CrowdStrike, IBM, Palantir, Perplexity and ServiceNow."
  - "Groq 3 LPX systems are in full production, speeding up agent safety models by up to 20x in NVIDIA's testing."
affects:
  - { name: "NVIDIA", logo: "nvidia" }
image:
  file: "nvidia-gtc-washington-agents-faster-safer.png"
  alt: "A person working on a laptop with speed, workflow and security icons floating above the screen"
  caption: "Image: NVIDIA Newsroom"
sources:
  - url: https://nvidianews.nvidia.com/news/nvidia-and-us-technology-leaders-make-agents-faster-and-safer
    title: "NVIDIA and US Technology Leaders Make Agents Faster and Safer"
    publisher: "NVIDIA Newsroom"
  - url: https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries
    title: "NVIDIA Open Models Advance Frontier for Enterprises and Industries"
    publisher: "NVIDIA Newsroom"
  - url: https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/
    title: "NVIDIA Local AI Systems Give America Private, Secure Access to Open Source Models, Agents and Operating Systems Running on Device"
    publisher: "NVIDIA Blog"
---

At GTC Washington, D.C., on 1 December, NVIDIA laid out its pitch for the next phase of AI: agents that do real work need faster plumbing, open models to run on, and guardrails that travel with them. The announcements, published by [NVIDIA's newsroom](https://nvidianews.nvidia.com/news/nvidia-and-us-technology-leaders-make-agents-faster-and-safer), bundle new server hardware, a new open model family and a shared safety runtime — but they arrive on very different schedules, so it pays to separate what exists now from what is promised for 2027.

```stats
wide: true
caption: "NVIDIA's headline figures from GTC Washington, 1 December 2026"
items:
  - value: "200x"
    label: "Faster agent tools on Vera RTX PRO Server"
    note: "Versus x86 CPU-only servers, on CUDA-X applications"
    tone: green
  - value: "5x"
    label: "Token throughput for Nemotron 4 Super"
    note: "Projected, versus models in its class"
    tone: blue
  - value: "20x"
    label: "Faster agent safety models on Groq 3 LPX"
    note: "In NVIDIA testing with CrowdStrike models"
    tone: yellow
  - value: "8"
    label: "DGX Spark systems in one cluster"
    note: "Linked with NVIDIA Sync Cluster Assistant"
    tone: neutral
```

## A server built for agents: Vera RTX PRO

The hardware headline is the Vera RTX PRO Server, a machine designed around the way agents work. NVIDIA says agents fire off up to 100 times as many queries as ordinary workflows, and that volume strains servers built only around central processors. The new box pairs Vera CPUs with RTX PRO 6000 Blackwell server GPUs, ConnectX-9 networking and BlueField-4 data processors, in air-cooled 2U and 4U shapes with two or eight graphics cards.

The headline number is striking: for tools built on NVIDIA's CUDA-X libraries — simulation, design, analytics and scientific computing — the server runs up to 200 times faster than CPU-only machines. That is a vendor benchmark for a specific class of workload, not a general speed claim, and the machines themselves do not ship until the first half of 2027, from Cisco, Dell Technologies, HPE and Lenovo.

Alongside the hardware, NVIDIA is publishing verified skills that teach agents how to call CUDA-X libraries properly. NVIDIA says agents using them complete tasks with 60% more accuracy. The skills are already listed on marketplaces for Claude, ChatGPT, Cursor, Databricks and Vercel, among others.

## OpenShell: the safety layer, available now

The part of the package that exists today is OpenShell, an open runtime that wraps agents in policy-enforced sandboxes. Instead of trusting each agent to behave, OpenShell lets developers set rules from outside the agent's own environment — what it may access, which tools it may call, and when a human must step in — and keep those rules in force across company systems, data and outside services.

OpenShell is now hosted by the Cloud Native Computing Foundation, and the list of companies building on it is long: CrowdStrike, Databricks, EY, IBM, Nous Research, Palantir, Perplexity, Rockwell Automation, ServiceNow and Skild AI, with Anthropic working on OpenShell controls for self-hosted Claude agents in regulated industries. CrowdStrike is wiring it into Falcon Guardian, its system for overseeing autonomous agents, and Perplexity is using it for Perplexity Computer, its agent for Windows. A beta of the Windows version, aimed at the Perplexity Portable Computer, is due later this week.

## Nemotron 4: the open model family, mostly 2027

The second [NVIDIA release](https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries) introduces Nemotron 4, a family of open, multimodal models built for long-running coding and knowledge-work agents. The first member, Nemotron 4 Super, is due in early 2027, with Ultra and Lightning versions to follow. NVIDIA says the new architecture keeps agents fast as context grows and serves more users per graphics card, projecting up to five times the token throughput of comparable models at frontier-level accuracy. That figure is a projection for a model nobody can download yet.

Several smaller models arrive much sooner:

- **Nemotron 3.5 Decision**, an 8-billion-parameter model that picks from a defined set of options — how to classify a ticket, which tool to call, when to hand a problem to a person — is planned for release later this month.
- **CodonFM 5B**, a model for digital biology built with the Arc Institute, is available now through NVIDIA BioNeMo.
- **Alpamayo 2 Edge**, a 2-billion-parameter model that steers industrial vehicles, humanoids and delivery robots, is available now, with a robotics variant due this week.
- **Kumo Transaction**, a model for spotting suspicious transactions and forecasting demand from business data, arrives this week; DoorDash, Expedia Group and PayPal are already working with Kumo models.
- **GR00T 2**, an open model that teaches robots multistep manipulation from human demonstrations, is in early access soon. NVIDIA says a reasoning agent guiding the robot assembled each of three toys in at least 97% of trials, up from 71–84% without it.

NVIDIA also launched a Model Risk Bench, built with contributions from Microsoft and others, to help companies assess model risk in areas such as cybersecurity, data protection and bias.

## Groq 3 LPX: safety models at machine speed

The third leg is speed for the safety side itself. NVIDIA says Groq 3 LPX systems are now in full production. The rack links 256 language processing units with 128GB of on-chip memory, built for fast, predictable inference. In NVIDIA's testing, running CrowdStrike's Falcon Guardian decision models on it processed input up to 20 times faster than existing systems — the point being that safety checks must keep up with agents that act in real time, rather than slowing them down. Cisco, Cloudflare, Fortinet, Palo Alto Networks and TrendAI are also working with NVIDIA on the platform.

On the desktop, DGX Spark clusters can now scale to eight systems, pooling memory so large open models can run locally without per-token cloud fees. ServiceNow is using the same local-agent approach for Arc, its personal enterprise agent, routing routine prompts to small local models and harder ones to heavier models only when needed.

```compare
wide: true
columns:
  - title: "Available now"
    tone: green
    icon: shield-check
    items:
      - "OpenShell secure agent runtime, now CNCF-hosted"
      - "Groq 3 LPX systems in full production"
      - "Nemotron 3.5 Decision, later in December"
      - "CodonFM 5B and Alpamayo 2 Edge, available now"
      - "DGX Spark clusters of up to 8 systems"
      - "OpenShell on Windows beta for Perplexity, later this week"
  - title: "Coming in 2027"
    tone: yellow
    icon: timer
    items:
      - "Vera RTX PRO Server from Cisco, Dell, HPE and Lenovo, first half of 2027"
      - "Nemotron 4 Super, early 2027, with Ultra and Lightning to follow"
      - "GR00T 2 early access, coming soon"
```

## What to make of it

Taken together, the announcements show where NVIDIA thinks the agent market is heading: the bottleneck is no longer the model alone, but the servers agents run on, the safety rules around them, and the open models companies can adapt with their own data. The open-source and available-now pieces — OpenShell, Groq 3 LPX, the smaller Nemotron models — are the parts readers can actually try or buy. The biggest numbers, 200x and 5x, belong to hardware and a model that will not arrive until 2027, and both are vendor projections for specific workloads. The [NVIDIA blog](https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/) has more on the local, on-device side of the same announcements, including experimental Linux builds for RTX Spark laptops.
