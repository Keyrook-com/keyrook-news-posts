---
title: "India backs Soket AI with $27M as its open-weights Eka-1 model goes public"
summary: "India's government led a $27 million seed round for Soket AI on 1 December, and the Bengaluru startup released the open weights of its 26.3-billion-parameter Eka-1 model under Apache 2.0."
date: "2026-12-01T11:30:00Z"
section: tech
tags: ["ai", "india", "open-source", "sovereign-ai", "funding"]
layout: feature
accent: green
kicker: "Sovereign AI"
points:
  - "The Indian government led a $27 million seed round for Bengaluru-based Soket AI, mostly in computing resources rather than cash."
  - "Soket released the open weights of Eka-1, a 26.3-billion-parameter model, on Hugging Face under an Apache 2.0 licence."
  - "A 120-billion-parameter model is targeted for the first quarter of 2027, and a raise of more than $200 million is in talks."
affects:
  - name: "Soket AI"
  - name: "Nvidia"
    logo: "nvidia"
image:
  file: "soket-ai-co-founders.webp"
  alt: "Soket AI co-founders, including founder and chief executive Abhishek Upperwal"
  caption: "Image: TechCrunch"
sources:
  - url: "https://techcrunch.com/2026/12/01/india-leads-sokets-27m-round-after-vcs-doubted-its-ai-model-ambitions/"
    title: "India leads Soket's $27M round after VCs balked at its AI model ambitions"
    publisher: "TechCrunch"
  - url: "https://soket.ai/"
    title: "Soket AI"
    publisher: "Soket AI"
---

The Indian government has led a $27 million seed round for Soket AI, a 20-person startup in Bengaluru building home-grown AI models — and the startup has released the open weights of its flagship model, Eka-1, for anyone to download. The news lands as countries race to build their own AI rather than depend on models from the United States or China.

Most of the round is not cash. About $21 million comes as government support through the IndiaAI Mission, a New Delhi initiative launched in 2024 with a budget of more than $1 billion to strengthen the country's domestic AI capabilities. The remaining $6 million is private investment from Bajaj Finserv, Pennant Technologies and Finvolve.

```stats
wide: true
items:
  - value: "$27M"
    label: "Seed round led by India"
    note: "About $21M government support, $6M private"
    tone: green
  - value: "1,536"
    label: "Nvidia H100 GPUs for a year"
    note: "Allocated via data centre operator Yotta"
    tone: blue
  - value: "26.3B"
    label: "Parameters in Eka-1"
    note: "Open weights under Apache 2.0"
    tone: green
```

## GPUs, not just cash

The government support breaks down as roughly $17.6 million for computing, $1.8 million for storage and about $1.6 million in cash. Soket has been given access to about 1,536 Nvidia H100 graphics processors for a year through Indian data centre operator Yotta, with the cash paid out in step with the GPU hours it uses. So far the startup has received about $152,000 of the cash and used between 40% and 50% of its compute allocation.

The structure is unusual. About 60% of the government support is an investment that will convert into shares at a 30% discount to the valuation of Soket's next priced funding round; the other 40% is a grant that never converts. It is a different way of building an AI ecosystem from Silicon Valley's, where venture firms and large technology companies have poured billions into model developers. India is paying in computing power, which is the scarcest ingredient for training a model.

The backing follows two years in which Soket struggled to raise private money. Founded in 2019, the startup began work on frontier models in late 2022 and early 2023, around the time ChatGPT brought generative AI to the mainstream. Founder and chief executive Abhishek Upperwal told TechCrunch that investors wanted the company to build apps on top of existing models instead. "Nobody believed in the India story," he said. "Many investors basically told me 'you are actually in the wrong game.'"

## Eka-1, now open

Eka-1 itself was unveiled by New Delhi last month; today's news is the funding and the open release of the model's weights. The 26.3-billion-parameter model is built for maths, coding, reasoning and agent-style tasks, and uses a hybrid design that switches on only about 3 billion parameters for each token it processes, which cuts the computing needed to run it. It was trained with 22 Indian languages in mind, plus around 20 other languages spoken across the Global South, including Sinhala, Pashto and Burmese. At about 25GB, the model is small enough to run locally on a MacBook with an M3 chip, according to the company.

Soket spent between $2 million and $3 million on the final training run, and between $10 million and $12 million on the wider research effort including earlier experiments. That is a fraction of what the largest model developers spend, and it shows in the ambition: Upperwal said the company is aiming at maths reasoning and coding for tasks that need precise results, especially in banking and finance, rather than trying to match the biggest general-purpose models head on.

The startup is already working with organisations in defence, banking, financial technology and the space sector, though it has yet to sign a paying customer. A 120-billion-parameter model is planned for the first quarter of 2027, and Soket is in talks to raise more than $200 million, which it expects to close within four to six months. A model with more than a trillion parameters is planned for the second half of next year, but that would need the new funding first.

## What sovereign AI means

Sovereign AI is the idea that a country should be able to run its own AI models on its own infrastructure, rather than renting intelligence from companies abroad. The reason is control: when a model handles defence planning, banking records or citizen data, the government using it may not want the underlying technology — or the data it processes — to sit under another country's laws or another company's terms.

India's approach is to fund the builders directly. Soket is one of 12 organisations the IndiaAI Mission chose to develop home-grown foundation models, sharing about $238 million allocated as of February. The mission had also made more than 45,000 graphics processors available through shared computing infrastructure as of June, and selected 20 foundation-model proposals out of 506 applications by August. Other models to emerge from the programme include Sarvam's 30-billion- and 105-billion-parameter models and BharatGen's multilingual models.

The contrast with India's private market is sharp. Indian AI startup funding grew 96% year on year to $1.6 billion in the first nine months of this year — yet that was still only 0.4% of global AI equity funding. Soket's bet is that government-backed computing can close part of that gap, and that an openly downloadable model is the fastest way to prove it.
