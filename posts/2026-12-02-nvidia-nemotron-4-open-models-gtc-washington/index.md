---
title: "NVIDIA Nemotron 4: open models for coding agents, robots and drug discovery"
summary: "NVIDIA unveiled its Nemotron 4 open model family at GTC Washington on 1 December 2026, led by Nemotron 4 Super in early 2027 with up to 5x throughput, plus industry models out now or this month."
date: "2026-12-02T02:52:00Z"
section: tech
tags: ["nvidia", "nemotron", "open-models", "ai-agents", "gtc", "robotics"]
layout: feature
accent: green
kicker: "Open models"
pointsTitle: "In short"
points:
  - "Nemotron 4 Super leads a new open model family in early 2027, promising up to 5x higher token throughput for coding and knowledge agents."
  - "Nemotron 3.5 Decision, a compact 8-billion-parameter decision model, arrives in mid-December."
  - "Industry models ship alongside: CodonFM 5B for biology and Alpamayo 2 Edge for robots are available now."
  - "A new Model Risk Bench, built with Microsoft and the Open Secure AI Alliance, helps teams judge model risk before deployment."
affects:
  - { name: "NVIDIA", logo: "nvidia" }
image:
  file: "nvidia-nemotron-4-open-models.png"
  alt: "Icons for robotics, security, vehicles, biology and data over a blurred office scene, from NVIDIA's open-models announcement"
  caption: "Image: NVIDIA"
sources:
  - url: https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries
    title: "NVIDIA Open Models Advance Frontier for Enterprises and Industries"
    publisher: "NVIDIA Newsroom"
  - url: https://blogs.nvidia.com/blog/gtc-washington-dc-kari-briski-open-models/
    title: "NVIDIA's Kari Briski: Open Models Are Driving a 'Fundamental Shift in Developing and Building Software'"
    publisher: "NVIDIA Blog"
---

At GTC Washington, D.C., on 1 December, NVIDIA placed its biggest bet yet on open models. The [announcement](https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries) covers a new flagship family for enterprise agents, a small model that makes fast decisions, and a set of industry models for biology, finance, robotics and self-driving machines — all with weights, datasets and training recipes that teams can adapt on their own hardware.

The pitch, in the words of Kari Briski, NVIDIA's vice president of open models and software, is that open models give developers the freedom to build with their own data and tailor technology to their needs. The practical version: run the model locally, keep sensitive data on premises, and post-train on company data instead of sending it to a hosted service.

## Nemotron 4 Super: the headline, still months away

Nemotron 4 is a family of open, frontier multimodal models built for long-running coding and knowledge-work agents — jobs that span complex planning, specialised workflows and high-volume routine tasks. Super will be the first to arrive, in early 2027, followed by Ultra for heavier work and Lightning for cheaper, high-volume tasks.

NVIDIA says the family uses a new architecture that keeps agents running fast as context grows and serves more users per graphics processor. Super is claimed to reach up to 5x higher throughput across coding, maths and multilingual benchmarks. That figure is a projection for a model that has not shipped yet, so treat it as a target rather than a measured result.

What is already measurable comes from partners post-training earlier Nemotron models with their own data: CrowdStrike, Microsoft, Rockwell Automation and Salesforce reported accuracy gains of up to 60% and inference up to 3x faster. Those numbers describe the previous generation, not Nemotron 4 itself, but they show why NVIDIA is betting on post-training as the selling point.

The family is being built with the Nemotron Coalition, a group contributing datasets, agent traces, training environments and expertise. Members include Baseten, H Company, Mistral, NAVER, Nous Research and Perplexity, with cybersecurity partners ReversingLabs and Veracode joining to strengthen performance on security tasks.

## A small model for the decisions in between

The nearest-term download is Nemotron 3.5 Decision, planned for mid-December — 15 December, according to NVIDIA's blog. It is the first decision model in the Nemotron line: a compact 8-billion-parameter model that makes fast, accurate choices from a defined set of options.

Its job is the routing layer inside a system of models: classifying a document or ticket, picking which model or tool should handle a request, checking whether a proposed action meets set criteria, or deciding when to hand a hard question up to a larger model or a person. Because it is small, it keeps operating costs down on the thousands of small judgments an agent makes every day. Teams can post-train it on examples from their own workflows, and the open weights let them run it on premises or in the cloud, with control over versions, customisation and data handling.

## The full lineup

```cards
columns: 3
wide: true
items:
  - title: "Nemotron 4 Super"
    icon: sparkles
    tone: green
    body: "First of the new flagship family, for long-running coding and knowledge agents. Early 2027."
  - title: "Nemotron 3.5 Decision"
    icon: check
    tone: blue
    body: "Compact 8B decision model for fast routing and judgments inside agent systems. Mid-December."
  - title: "CodonFM 5B"
    icon: dna
    tone: blue
    body: "Open biology model for RNA and therapeutic design, built with the Arc Institute. Available now."
  - title: "Kumo Transaction"
    icon: chart
    tone: green
    body: "Foundation model for fraud detection, recommendations and forecasting on business data. This week."
  - title: "GR00T 2"
    icon: robot
    tone: blue
    body: "Open world action model for robots, built on Cosmos. Early access coming soon."
  - title: "Alpamayo 2 Edge"
    icon: car
    tone: green
    body: "2B-parameter model bringing self-driving to industrial vehicles, humanoids and delivery robots. Available now."
```

## Biology, finance, robots and driving

**CodonFM 5B**, available now through NVIDIA BioNeMo, is a fivefold scale-up from the previous 1-billion-parameter release. RNA can hide silent mutations — changes with real consequences for health and disease — and the larger model is built to catch the subtle genetic signals smaller models miss. It supports research, diagnostics and therapeutic design, including CAR-T immunotherapy, antibody design, vaccine development and peptide manufacturing, and it is already being used to design individualised medicines.

**Kumo Transaction**, due this week, turns structured business data into predictions: spotting suspicious transaction patterns, cutting fraud losses, personalising recommendations, predicting credit risk and forecasting demand. DoorDash, Expedia Group and PayPal are already working with Kumo models, including predicting failed payments and first-party fraud.

**GR00T 2**, in early access soon, is an open world action model built on NVIDIA Cosmos that helps robots learn dexterous skills from human demonstrations and transfer them across robot bodies. It learns from human video and handheld-device demonstrations, then performs multi-step manipulation tasks lasting several minutes. In NVIDIA's evaluations, pairing it with a reasoning agent let a robot assemble each of three different toys in at least 97% of trials, up from 71–84% without the reasoning step.

**Alpamayo 2 Edge**, available now, is a 2-billion-parameter model that takes autonomous mobility beyond passenger cars to industrial vehicles, humanoids, mobile robots and quadrupeds. It perceives its surroundings, follows instructions and reasons about what to do next, and teams can customise it for logistics, agriculture, mining and construction. Caterpillar is using it across its construction equipment fleet, and Serve Robotics is testing it in sidewalk delivery robots.

## Judging the risk before you ship

Alongside the models, NVIDIA introduced **Model Risk Bench**, a framework to help organisations evaluate and address model safety and risk, covering cybersecurity, data protection, content, human-AI interaction and bias. It draws on contributions from NVIDIA, Microsoft, Cisco, Gray Swan, Hugging Face, MITRE, Scale AI and other members of the Open Secure AI Alliance — more than 65 contributions in total, according to NVIDIA's blog. Artificial Analysis is aligning its Safety Index to the Enterprise Model Risk Management Taxonomy being introduced alongside it.

For teams that adopt open models, that matters: the weights may be free, but the responsibility for what the model does in production is not. A shared bench for measuring risk, plus the option to post-train and re-evaluate, is the part of this announcement aimed at regulated industries.

## Where to get them

The open models are available on Hugging Face, OpenRouter and other platforms. Nemotron 4 Super is expected in early 2027, Nemotron 3.5 Decision in mid-December, CodonFM 5B and Alpamayo 2 Edge now, Kumo Transaction this week, and GR00T 2 in early access soon. If you run agents on sensitive data, the decision model is the one to try first — it arrives soonest, and it is the piece most agent systems are missing today.
