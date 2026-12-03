---
title: "Gemini 4 Live answers in 0.39 seconds, and translates speech in under two"
summary: "Google launched Gemini 4 Live and Live Translate on 2 December: voice answers start in 0.39 seconds, live translation in under two, across 70+ languages and 2,000+ voices."
date: 2026-12-03T00:05:00Z
section: tech
tags: [gemini, google, voice-ai, translation, ai-models]
layout: feature
accent: blue
kicker: "Real-time AI"
pointsTitle: "In short"
points:
  - "Gemini 4 Live starts speaking in 0.39 seconds, more than three times faster than Gemini 3.8 Live."
  - "Live Translate cuts the wait before translation starts to under two seconds across 70+ languages."
  - "Both models add 2,000+ preset voices, and Live can now speak up when a live camera feed changes."
  - "The models power the Gemini app, Search Live, Translate, Meet, and the Intelligent Eyewear glasses out on 10 December."
affects:
  - name: "Gemini"
  - name: "Google Translate"
image:
  file: "gemini-latency.webp"
  alt: "Bar chart of time to first audio: Gemini 4 Live (High) at 0.39 seconds, ahead of Gemini 3.8 Live at 1.18 seconds"
  caption: "Image: Google"
sources:
  - url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/"
    title: "Gemini 4 Live & Gemini 4 Live Translate: Real-time AI"
    publisher: "Google"
  - url: "https://press.news/en/article/224785-samsung-announces-december-release-for-intelligent-eyewear-bringing-a-smarter-way-to-see-the-world"
    title: "Samsung Announces December Release for Intelligent Eyewear, Bringing a Smarter Way To See the World"
    publisher: "Samsung"
---

Google's voice assistant now answers before the pause gets awkward. On 2 December the company launched Gemini 4 Live and Gemini 4 Live Translate, two real-time audio models that shrink the wait for a first spoken word and for a live translation to well under a second and two seconds respectively.

```stats
wide: true
items:
  - value: "0.39s"
    label: "Time to first audio"
    note: "Gemini 4 Live, down from over 1 second"
    tone: blue
  - value: "79.6%"
    label: "Tau Voice v2 score"
    note: "Up from 65.1% on Gemini 3.8 Live"
    tone: green
  - value: "2,000+"
    label: "Preset voices"
    note: "For developers in AI Studio and the Live API"
    tone: blue
  - value: "70+"
    label: "Languages"
    note: "Live translation in the Translate app"
    tone: green
```

## Faster answers that still finish the job

Voice agents usually force a trade-off: quick models stumble on complex requests, while cleverer ones leave callers listening to silence while they look something up. Gemini 4 Live tries to close that gap. It starts speaking in 0.39 seconds, against more than a second for Gemini 3.8 Live, and developers can turn its thinking level up or down to match the question — light for a quick turn, heavier when a request needs several steps behind the scenes. While those steps run, the model acknowledges the speaker and keeps the conversation moving instead of going quiet.

At its highest thinking level the model scores 79.6% on Tau Voice v2, a benchmark for finishing complex voice tasks, up from 65.1% for the previous generation. Google's own chart puts the speed lead in context: the nearest rival voice models in its comparison start at 0.44 seconds and slower, while Gemini 3.8 Live took 1.18 seconds.

```chart
type: bar
title: "Time to first audio, in seconds"
unit: "seconds"
source: "Google"
labels: ["Gemini 4 Live", "Gemini 2.5 Flash", "GPT Realtime", "Gemini 3.8 Live", "GPT-Live Sol"]
series:
  - name: "Seconds to first audio"
    values: [0.39, 0.63, 0.81, 1.18, 1.24]
```

## Translation that keeps pace with the speaker

Gemini 4 Live Translate cuts the initial wait before a translation starts from more than three seconds to under two, and Google says accuracy improves too, including for language pairs with very different word order such as English and Hindi. The company tested it on 1,500 speech segments across 12 language pairs and reports the fastest start time among the models it compared, with near-top translation quality.

Listening out loud gets easier as well. Better echo handling stops the model from picking up and re-translating its own speaker audio, which matters for hands-free use on a phone or on the new glasses. In the Translate app on Android and iOS, listeners can pair any headphones and hear live speech translated across more than 70 languages. In Meet, eligible Google AI subscribers and Workspace customers get the lower-latency translation inside multilingual calls.

## A voice that sounds like home

Developers get more than 2,000 production-ready preset voices to choose from in Google AI Studio and the Gemini Live API, for both models. Teams with a signature brand voice can also clone one for their own product, through custom voice replication for Tier 3 projects, backed by verbal consent checks and safety guardrails.

In the Gemini app, the new voices include local accents from the US, the UK, India, Indonesia, South Korea and Brazil, switchable from the voice picker.

```gallery
columns: 1
wide: true
caption: "Gemini 4 Live on Google's Tau Voice v2 accuracy benchmark"
items:
  - file: "gemini-tau.webp"
    alt: "Google's Tau Voice v2 accuracy chart for Gemini 4 Live"
    caption: "Tau Voice v2 accuracy"
```

## It can speak up on its own

The most striking addition is proactive video. With a live camera or screen feed running, Gemini 4 Live can watch the scene and speak up when something changes, without waiting to be asked. Developers switch it on in AI Studio, and it is in preview in the Live API.

Google points to Aira, whose Explorer app connects blind and low-vision people with trained visual interpreters over live video. Aira is testing a prototype that follows a camera feed and calls out new details as they enter the frame, alongside its human team. On public benchmarks for knowing when to speak during streaming video, Google says Gemini 4 Live leads the reported scores for streaming-capable systems.

## Where to find it

Gemini 4 Live is already in the Gemini app, in Antigravity's voice mode, and in preview in AI Studio and the Live API. Search Live is rolling it out globally over the coming weeks, adding glanceable visual responses generated in real time next to the audio. Business use through Gemini for business is coming soon.

Both models also land on the Intelligent Eyewear glasses, which go on sale on 10 December in the US and South Korea. Warby Parker frames start at $395 and Gentle Monster frames at $449. On the glasses, Gemini 4 Live answers questions about the world around the wearer, and Live Translate turns a market vendor or a tour guide into real-time translated speech through open-ear speakers.

```callout
tone: blue
title: "Every stream is watermarked"
icon: shield-check
body: |
  Every audio stream from Gemini 4 Live and Gemini 4 Live Translate carries an imperceptible SynthID watermark, so AI-generated speech stays detectable.
```
