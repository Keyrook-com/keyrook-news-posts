---
title: "Amazon's Trainium3SR pairs a memory chip with Trainium3 for 2,200 tokens a second"
summary: "Amazon unveiled Trainium3SR at re:Invent on 1 December, pairing Trainium3 with an SRAM decode chip to reach 2,200 output tokens a second, and said Trainium4 will bring 10x the FP4 compute in late 2027."
date: 2026-12-02T11:58:00Z
updated: "2026-12-03T07:13:26Z"
section: tech
tags: [aws, amazon, ai-chips, trainium, reinvent]
layout: feature
accent: blue
kicker: "re:Invent 2026"
pointsTitle: "In short"
points:
  - "Trainium3SR pairs Trainium3 with a new SRAM-based chip that handles only the decode step of answering."
  - "The combination reaches up to 2,200 output tokens a second in Turbo mode, against about 400 on Trainium3 alone."
  - "Trainium3SR is available now in limited preview, with more capacity coming over the next few months."
  - "Trainium4 arrives in the second half of 2027 with 10x the FP4 compute and twice the memory of Trainium3."
affects:
  - { name: "Amazon Web Services", logo: "amazonwebservices" }
  - { name: "Trainium3SR" }
  - { name: "Trainium4" }
image:
  file: "trainium-hero.jpg"
  alt: "Server racks holding Amazon Trainium accelerator hardware in a data centre"
  caption: "Image: Amazon"
sources:
  - url: "https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip"
    title: "Amazon's Trainium3SR, Trainium4, Graviton5, and Nitro v7 Explained"
    publisher: "About Amazon"
  - url: "https://www.neowin.net/news/amazons-new-ai-chip-delivers-2200-tokens-per-second-trainium4-to-have-10x-the-performance/"
    title: "Amazon's new AI chip delivers 2,200 tokens per second, Trainium4 to have 10x the performance"
    publisher: "Neowin"
  - url: "https://www.mobileworldlive.com/ai-cloud/aws-launches-chip-combination-for-faster-ai-replies/"
    title: "AWS launches chip combination for faster AI replies"
    publisher: "Mobile World Live"
---

Amazon's answer to the slowest part of talking to an AI model is a second chip that does almost nothing else. At its re:Invent conference in Las Vegas on 1 December, Amazon Web Services unveiled Trainium3SR, a system that pairs its Trainium3 accelerator with a new chip built from static random-access memory, or SRAM, to generate answers far faster than Trainium3 manages on its own.

The bottleneck Trainium3SR attacks sits in the decode step. When a model answers a question, it first reads the input — the prefill step, which leans heavily on raw compute. Then it writes the reply one token at a time, and each of those steps means fetching the model's weights from memory again. Even the high-bandwidth memory on modern accelerators makes that trip slow, so token generation stalls while the chip waits on data.

Trainium3SR splits the job in two. Trainium3 keeps handling prefill, while the SRAM chip takes over decode, keeping the weights it needs on the chip itself instead of reaching out to external memory. The two chips work together over Amazon's high-speed networking and a shared software kit, so customers use the same tools they already use on Trainium.

```stats
wide: true
caption: "Figures announced by Amazon at re:Invent, 1 December 2026"
items:
  - value: "2,200"
    label: "Output tokens per second"
    note: "Trainium3SR in Turbo mode, up from about 400 on Trainium3 alone"
    tone: blue
  - value: "10x"
    label: "FP4 compute"
    note: "Trainium4 vs Trainium3"
    tone: green
  - value: "5x"
    label: "Memory bandwidth"
    note: "Trainium4 vs Trainium3"
    tone: blue
  - value: "2x"
    label: "Memory capacity"
    note: "Trainium4 vs Trainium3"
    tone: green
```

## How fast it actually runs

Amazon demonstrated the system with its new Ergo model, built for coding and agent-style work, which already produces more than 400 output tokens a second on Trainium3. On Trainium3SR the same model reaches up to 2,200 output tokens a second in Turbo mode — roughly five times faster.

Trainium3SR is available now in limited preview. Amazon said it will add capacity over the next few months and tune more models offered through Amazon Bedrock, including models from other providers, to take advantage of the hardware. The approach mirrors a trend set by specialist inference-chip makers such as Cerebras and Groq, whose hardware also generates tokens far faster than general-purpose accelerators — except Amazon is now doing it with its own silicon, inside its own cloud.

## Trainium4 is already beating its targets

Amazon also gave an update on Trainium4, the next chip in the family, which it first announced last December. At the time the goal was at least six times the compute performance and four times the memory bandwidth of Trainium3. The chip has now passed those targets: Amazon says Trainium4 will deliver 10 times the FP4 compute, five times the memory bandwidth and twice the memory capacity of Trainium3, while using half the power per unit of work. [The Register](https://www.theregister.com/systems/2026/12/01/the-trainium4-choo-choo-is-still-rolling-down-the-track-with-bigger-promises-than-before/5313830) reports that works out to about 25 petaFLOPS of dense FP4 compute and 288 GB of memory per accelerator.

Trainium4 also introduces a new compression method, Computed Permutation Trellis Coding, which Amazon says preserves model quality better than standard number formats. In internal tests it shrank the key-value cache — the working memory a model keeps while generating text — by a factor of 3.5, which would let one chip serve more users at once and cut inference costs. Amazon even used AI agents to help design the chip, running hundreds of design experiments in parallel with automated checks on the results.

Trainium4 is due in the second half of 2027, when it will face Nvidia's Vera Rubin Ultra platform.

## A chip business that now sells outward

The announcements land as Amazon's custom silicon has become a large business in its own right. Amazon said the Trainium, Graviton and Nitro lines together passed a $25 billion annual revenue run rate in the second quarter of 2026 and kept growing at triple-digit percentages in the third quarter. Anthropic remains the biggest Trainium customer, running its Claude models on more than a million Trainium2 chips.

Bloomberg reported that Amazon now plans to sell Trainium chips to other companies, putting it in direct competition with Nvidia in the merchant chip market. The same report noted the move puts Amazon deeper into rivalry with Cerebras, whose decoder hardware Amazon has used alongside Trainium3 this year — though Amazon said Cerebras remains an important partner.

```callout
tone: blue
title: "What to watch"
icon: info
body: |
  Trainium3SR matters most to anyone running chatbots, coding assistants and agents on AWS: faster token output means shorter waits and, if the efficiency claims hold, lower bills per answer. The bigger test comes in 2027, when Trainium4 has to prove itself against Nvidia's next platform — and when Amazon's plan to sell its chips outside its own cloud gets its first real customers.
```

Read Amazon's own explainer of the new chips on [About Amazon](https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip), and the detailed breakdown in [Neowin's coverage](https://www.neowin.net/news/amazons-new-ai-chip-delivers-2200-tokens-per-second-trainium4-to-have-10x-the-performance/).
