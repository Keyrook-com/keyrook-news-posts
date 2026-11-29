---
title: "DeepL Aure v2 cuts live voice translation delay in half"
summary: "DeepL launched Aure v2 on 26 November, a voice model that translates speech straight to speech and cuts the delay in half. It is live now for DeepL Voice customers in six languages, with no setup needed."
date: "2026-11-27T06:00:00Z"
section: "tech"
tags: ["deepl", "voice-ai", "translation", "meetings"]
points:
  - "Aure v2 translates spoken words directly into translated speech in one step, instead of a three-stage relay."
  - "DeepL says the median translation delay is 50% lower than the first Aure, with half of translated words heard within 3.3 seconds."
  - "It is live now and switches on automatically for DeepL Voice customers in English, German, French, Spanish, Japanese and Korean."
  - "All speed figures come from DeepL's own November 2026 study — no independent verification yet."
affects:
  - { name: "DeepL", logo: "deepl" }
image:
  file: "main.png"
  alt: "DeepL logo in white on a dark blue background"
  caption: "DeepL's own brand image. Image: DeepL"
sources:
  - { title: "DeepL introduces Aure v2, its fastest Voice AI translation model", publisher: "DeepL", url: "https://home.deepl.com/en/press-release/aure-v2" }
  - { title: "DeepL introduces Aure v2, its fastest Voice AI translation model", publisher: "PR Newswire", url: "https://www.prnewswire.com/news-releases/deepl-introduces-aure-v2-its-fastest-voice-ai-translation-model-302950629.html" }
---

DeepL has released Aure v2, a new model that translates live speech into translated speech in a single step. The company announced it on 26 November at its first Unmute Summit in Tokyo. DeepL says the new model halves the wait for a translation compared with the first Aure, which arrived earlier this month — and in its own tests, half of the translated words were heard within 3.3 seconds.

![DeepL logo in white on a dark blue background](main.png "DeepL's own brand image. Image: DeepL")

## What happened

Until now, live voice translation usually worked as a relay with three separate stages: turn speech into text, translate that text, then turn the translation back into speech. Each stage waited for the one before it, and the waiting added up. Aure v2 folds all three into one model that goes straight from speech in one language to speech in another.

DeepL trained the model with reinforcement learning to solve a second problem: knowing when to start speaking. Begin too early and the translation can miss meaning that only arrives later in a sentence; wait too long and the conversation drags. That timing matters most in German and Japanese, where the key part of a sentence often comes at the end. During training, the model was rewarded for translations that were both accurate and quick to start, until it learned to judge when it had heard enough.

In DeepL's own November 2026 tests, the model cut the median translation delay by 50% against the first Aure, beat six competing systems on translation quality in every language pair tested, and made 32% fewer English-Japanese errors than Google Gemini 3.5 Live Translate — a pair DeepL calls one of the hardest for live voice translation.

> "In a global meeting, people can respond to ideas as they're shared — or customer service agents can resolve issues faster without losing the nuance of a conversation." — Jarek Kutylowski, Founder and CEO, DeepL

The launch lands as DeepL Voice is growing fast. DeepL says total voice usage rose more than eightfold year over year in the third quarter of 2026, and translated meeting minutes rose about sevenfold. Meeting usage grew more than sevenfold in Japan and fivefold in South Korea, and more than sixfold in both the United States and Germany. As of October 2026, the number of active DeepL Voice subscriptions with meeting usage had grown about twelvefold year over year in Japan and South Korea combined, eightfold in the US and ninefold in Germany.

For business customers, DeepL says audio, transcriptions and translations are not used to train its models, and meeting data is deleted when calls end, subject to customer-controlled retention settings. The company holds ISO 27001 and SOC 2 Type II certifications and supports GDPR compliance.

## What this means for you

If you sit in multilingual meetings, the change is simple: the translated voice should reach you sooner, close enough to the pace of a normal conversation that people can react while an idea is still fresh. That matters most in meetings where timing counts — a negotiation, a support call, a decision taken live.

Aure v2 covers six languages at launch: English, German, French, Spanish, Japanese and Korean, with more to come. It runs in DeepL Voice for Online Meetings, which works with Teams, Zoom and Meet, in DeepL Voice for In-Person Conversations, and in the DeepL API for Voice. If you already pay for DeepL Voice, it switches on automatically for those languages — there is nothing to install or turn on.

One note of caution: every speed and quality figure here comes from DeepL's own study, run in November 2026 on one-minute recordings of real speech across ten language pairs, with transcripts checked by people. DeepL itself says results may differ in real conversations, and no outside lab has verified the numbers yet. Treat the 50% figure as the company's claim, not a measured fact about your next call.

```chart
type: bar
title: DeepL Voice usage growth, Q3 2026 vs Q3 2025
unit: times
source: https://home.deepl.com/en/press-release/aure-v2
labels: ["Voice minutes", "Meeting minutes"]
series:
  - name: Growth vs Q3 2025
    values: [8, 7]
```

## What to do

![How Aure v2 translates speech in one step](steps.png "You speak, Aure v2 translates speech straight to speech, and the other person hears it — half of words within 3.3 seconds")

1. If you already use DeepL Voice, do nothing — Aure v2 switches on automatically for the six supported languages.
2. In your next multilingual meeting, turn on DeepL Voice for Online Meetings as usual, in Teams, Zoom or Meet, and check the translation is coming through in the language you need.
3. If you run customer-facing calls, try it on a support call first and listen for whether the faster pace helps — and keep a person in the loop for anything where a mistranslation would cost money or trust.
4. If you handle sensitive calls, check your retention settings: DeepL says meeting data is deleted when calls end, subject to the retention settings your organisation controls.

![A spoken summary of what to do](summary.mp3)
