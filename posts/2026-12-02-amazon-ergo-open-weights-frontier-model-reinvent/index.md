---
title: "Amazon Ergo: a free open-weights frontier model built for coding agents"
summary: "Amazon unveiled Ergo on 1 December 2026 at re:Invent: a 1.1T-parameter open-weights model that runs at 400+ tokens a second on Bedrock for $1 input and $3 output per million tokens."
date: "2026-12-02T02:50:00Z"
updated: "2026-12-03T07:13:26Z"
section: tech
tags: ["amazon", "aws", "ergo", "ai-models", "open-weights", "reinvent"]
layout: feature
accent: blue
kicker: "Open weights"
pointsTitle: "In short"
points:
  - "Ergo is Amazon's first model built in-house and released as open weights: download, fine-tune and run it, or use it hosted on Bedrock."
  - "It targets coding agents and long, multi-step work, with a 1-million-token context window and up to 128,000 output tokens."
  - "On Bedrock it costs $1 per million input tokens and $3 per million output tokens, running at more than 400 output tokens a second."
  - "A Turbo mode on the new Trainium3SR chip system reaches 2,200 tokens a second, in limited preview."
affects:
  - { name: "Amazon Web Services", logo: "amazonwebservices" }
image:
  file: "amazon-ergo-introducing.jpg"
  alt: "Amazon's launch graphic for Ergo, an open-weights model for agentic coding and professional work"
  caption: "Image: Amazon"
sources:
  - url: https://www.aboutamazon.com/amazon-ergo
    title: "Introducing Amazon Ergo"
    publisher: "Amazon"
  - url: https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates
    title: "2026 AWS re:Invent News Briefing: AI innovations, AWS news and launches"
    publisher: "Amazon"
  - url: https://www.geekwire.com/2026/amazon-shifts-ai-strategy-with-new-open-weights-ergo-model-and-faster-trainium3sr-system/
    title: "Amazon shifts AI strategy with new open-weights Ergo model and faster Trainium3SR system"
    publisher: "GeekWire"
---

For years Amazon has sold other companies' models through Bedrock while keeping its own work behind closed doors. On 1 December, at the re:Invent keynote in Las Vegas, it reversed that stance with [Ergo](https://www.aboutamazon.com/amazon-ergo), a model built by its own Frontier Model Research team — and it is giving the weights away.

Ergo is aimed squarely at software engineering and agent work: coding assistants that run for hours, turn a design document into a working feature, or check a pile of documents against a policy without stopping. Amazon describes it as an agentic reasoning model, built for jobs that unfold over many steps rather than single questions and answers.

```stats
wide: true
caption: "Ergo at a glance, from Amazon's announcement on 1 December 2026"
items:
  - value: "1.1T"
    label: "Total parameters"
    note: "Mixture-of-experts design"
    tone: blue
  - value: "55B"
    label: "Active per token"
    note: "Only a small slice runs at once"
    tone: blue
  - value: "400+"
    label: "Output tokens per second"
    note: "On Bedrock, served on Trainium3"
    tone: green
  - value: "2,200"
    label: "Tokens per second, Turbo mode"
    note: "With Trainium3SR, in limited preview"
    tone: green
  - value: "$1 / $3"
    label: "Per million tokens on Bedrock"
    note: "Input / output pricing"
    tone: blue
```

## Big model, small working slice

Ergo uses a mixture-of-experts design: 1.1 trillion parameters in total, but only 55 billion of them switch on for any given token. Eight routed experts plus one shared expert handle each token, which is how a model this large stays fast enough for interactive agent loops. The model card lists a 1-million-token context window and outputs of up to 128,000 tokens, so an agent can hold a large codebase and a long plan in view at once.

Amazon built the training setup from scratch in 11 months, pretraining on large GPU clusters on AWS and post-training across a mix of accelerators, including its own Trainium chips. The company says the run finished with no loss spikes and 96% goodput — a claim about training stability, not something users can check directly.

## What Amazon claims, and what to read carefully

On benchmarks, Amazon says Ergo ranks first among United States open-weights models on all seven coding benchmarks it reports, and first or second among all open-weights models it compared. On a held-out set of real tasks drawn from across Amazon's own businesses, it says Ergo beats every open-weights model tested, plus the previous generation of closed models, GPT-5.5 and Opus 4.8.

Treat those rankings as Amazon's own tests. Independent coverage of the same tables notes that rival models still lead on some public benchmarks — Kimi K3.1 Pro, for example, scores higher on DeepSWE and Terminal-Bench 4.0. The honest reading: Ergo looks competitive with the best open models on coding, and close to the strongest closed models, but it is not a clean sweep.

## Two ways to run it

The weights are on Hugging Face now, under the Amazon Ergo Open-Weights License. The licence is free of charge and covers running, fine-tuning, modifying and redistributing the model, including inside commercial products, as long as the acceptable use policy is followed. Day-one tooling covers vLLM and SGLang for self-hosting, and the model is also on SageMaker.

The hosted route is Bedrock, where Ergo runs on Trainium3 at more than 400 output tokens a second — over twice the pace of comparable models, according to Amazon — at $1 per million input tokens and $3 per million output tokens. It is also available in Kiro from launch day. Amazon says Bedrock runs Ergo with zero data retention: prompts and outputs are not stored, and customer data is never used to train models.

```compare
wide: true
columns:
  - title: "Ergo on Bedrock"
    tone: blue
    icon: cloud
    items:
      - "More than 400 output tokens a second on Trainium3"
      - "$1 input and $3 output per million tokens"
      - "Available now, including in Kiro"
  - title: "Ergo Turbo on Trainium3SR"
    tone: green
    items:
      - "Up to 2,200 output tokens a second"
      - "Trainium3 reads the input; a new SRAM chip writes the answer"
      - "Limited preview, with pricing still to be announced"
```

Trainium3SR is the hardware half of the story. It pairs Trainium3 with a specialised SRAM-based chip that takes over token generation, holding the model in on-chip memory instead of fetching weights for every token. That split is what lifts output from 400 to 2,200 tokens a second. Amazon plans to add preview capacity over the next few months and to tune more Bedrock models, including partner models, for the system.

## Safety: checked, with a catch for self-hosters

Amazon says it tested Ergo before release for harmful content, agentic behaviour and privacy, including whether it refuses disguised requests and whether it stops to ask before a risky action in a sandboxed agent scenario. The model is trained to resist malicious instructions planted in content it reads. Outside firms evaluated it under Amazon's Frontier Model Safety Framework, covering offensive cyber operations, chemical, biological, radiological and nuclear capabilities, loss of control and harmful manipulation.

One line matters for anyone who self-hosts: because the weights are open, customers who fine-tune or run Ergo themselves are responsible for evaluating and safeguarding their own deployments, including their own runtime data and controls. The safety work Amazon did does not travel with the download.

## The rest of the keynote

Ergo headlined a keynote built around agents that need capacity, speed and trust, and the [re:Invent briefing](https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates) carries the wider list:

- **AWS Greenlight**, in preview, turns plain-language rules into deterministic checks through automated reasoning, so agents stay inside the bounds a company sets.
- **Amazon Bedrock Gateway and smart routing**, both in gated preview, put spending limits on model requests per user, group or role, and send each request to the best-fitting model in a family to cut costs.
- **Amazon EC2 P7-VeraRubin UltraServers and P7-Rubin instances**, built on NVIDIA's Vera Rubin architecture, offer the highest GPU performance in EC2 for training and running the largest models.
- **Six new Graviton5 instances and Nitro v7**, plus Trainium4, which Amazon says is already beating its performance goals ahead of a 2027 launch.

## What this means if you build with agents

If you run coding agents today, Ergo is worth a trial: a frontier-class open model you can inspect, fine-tune and host yourself, at hosted prices far below the big closed models. The trade-offs to weigh are the licence's acceptable-use terms, the fact that Turbo speed is preview-only, and that self-hosting puts safety and data controls in your hands rather than Amazon's. The weights are free; the responsibility that comes with them is not.
