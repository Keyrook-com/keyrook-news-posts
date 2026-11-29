---
title: "ChatGPT gets GPT-6.2 Sol: sharper photos, better instructions — but only for paying users"
summary: "OpenAI began rolling out GPT-6.2 Sol in ChatGPT's Chat tab on 23 November 2026 for Plus, Pro, Business and Enterprise users. It reads images better and follows tricky instructions more closely, while Free users stay on GPT-6 Luna."
date: "2026-11-25T01:30:00Z"
updated: "2026-11-25T01:35:00Z"
section: tech
tags: [openai, chatgpt, gpt-6-2, ai, plus, pro, gpt-5-6]
points:
  - "GPT-6.2 Sol is rolling out in the Chat tab from 23 November for Plus, Pro, Business and Enterprise users; Free and Go users stay on GPT-6 Luna."
  - "OpenAI's own internal tests put image understanding at 71.7%, up from 47.4%, and instruction-following on hard prompts at 78.1%, up from 62.5%."
  - "GPT-5.6 Sol in Chat is due to be retired on 23 December 2026, according to a post from OpenAI's ChatGPT account on X."
affects:
  - { name: "OpenAI" }
image:
  file: "gpt-6-2-sol-chatgpt-hero.webp"
  alt: "GPT-6.2 artwork from OpenAI"
  caption: "Image: OpenAI"
sources:
  - url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
    title: "ChatGPT Release Notes"
    publisher: "OpenAI"
  - url: "https://www.notebookcheck.net/GPT-6-2-comes-to-ChatGPT-s-Chat-tab-but-only-for-paid-plans.1458765.0.html"
    title: "GPT-6.2 comes to ChatGPT's Chat tab but only for paid plans"
    publisher: "NotebookCheck"
  - url: "https://help.openai.com/en/articles/9624314-model-release-notes"
    title: "Model Release Notes"
    publisher: "OpenAI"
---

ChatGPT's everyday chat is getting a new engine. From 23 November 2026, OpenAI has been rolling out a version of GPT-6.2 Sol in the Chat tab, the part of ChatGPT most people use for ordinary conversation. The catch is who gets it: the upgrade is for paying plans only, and it is arriving gradually, so not every eligible account will see it on day one.

![GPT-6.2 artwork from OpenAI](gpt-6-2-sol-chatgpt-hero.webp "Image: OpenAI")

## What happened

Sol is OpenAI's efficient everyday model, built for regular conversation rather than heavy professional work. That heavier work belongs to Astra, the frontier model in the same GPT-6.2 family. Both models first appeared on 17 November 2026 in ChatGPT Work, in the Codex coding tool and through the API. This week's change brings Sol into the regular Chat tab only. The models used in Work and Codex are not changing in this release.

The rollout covers Plus, Pro, Business and Enterprise plans, worldwide, from 23 November. For Enterprise, whether it appears depends on the settings chosen by the workplace admin. Free and Go users stay on GPT-6 Luna, and OpenAI has given no date for them to move.

OpenAI says the new chat model is better at understanding pictures, following instructions and doing web research. The figures come from OpenAI's own internal tests, comparing GPT-6 with GPT-6.2, and they have not been independently verified. Image understanding rose from 47.4% to 71.7%. Following instructions on especially challenging prompts rose from 62.5% to 78.1%. On expert-level tasks at the lowest reasoning setting, the score rose from 52% to 65%. On web research, measured on OpenAI's internal BrowseComp test at its highest setting, the score rose from 54.4% to 64.5%. Teen-safety policy compliance in challenging conversations rose from a range of 77–80% to 91–94%, with the largest gains in emotional reliance, disordered eating, age-restricted goods and services, and dangerous activities.

```chart
type: bar
title: "GPT-6.2 in OpenAI's internal tests"
unit: "%"
source: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
labels: ["Images", "Instructions", "Expert tasks", "Web research"]
series:
  - name: "GPT-6.2"
    values: [71.7, 78.1, 65, 64.5]
```

The chart shows the GPT-6.2 scores. The GPT-6 figures they replace are 47.4% for images, 62.5% for instructions, 52% for expert tasks and 54.4% for web research. Teen safety is not in the chart because OpenAI reports it as a range, 91–94%, up from 77–80%.

There are new behaviours too. The model is better at requests with several constraints at once, such as weighing a hotel's price against its location. It also follows up on its own: ask whether something is on sale, and it can offer to tell you when the price drops.

![OpenAI's chart for image understanding, GPT-6 versus GPT-6.2](gpt-6-2-image-understanding-chart.webp "Image: OpenAI")

![OpenAI's chart for following complex instructions, GPT-6 versus GPT-6.2](gpt-6-2-following-instructions-chart.webp "Image: OpenAI")

One thing that has not changed is Sol's price. The lower prices announced with GPT-6.2 apply to Astra, not Sol: Astra costs $8 per million input tokens, $0.40 for cached input and $40 per million output tokens, about 20% below the GPT-6 Astra prices of $10, $1.00 and $50. Sol stays at $2, $0.10 and $10, the same as GPT-6.1 Sol. These are API prices; ChatGPT subscription prices are not affected.

OpenAI also said on X, in a post from the official ChatGPT account on 23 November, that GPT-5.6 Sol in Chat, and GPT-5.6 Sol and Terra in Work and Codex, will be retired on 23 December 2026. That date comes from the X post as reported by several outlets; as of the morning of 24 November, OpenAI's help pages and release notes did not yet carry a retirement entry, so treat the X post as the source for now.

![The launch film for GPT-6.2 Astra and GPT-6.2 Sol from 17 November](https://www.youtube.com/watch?v=C1zYX5jwqq4 "GPT-6.2 Astra and GPT-6.2 Sol — Models built for the real world")

## What this means for you

If you pay for ChatGPT, your everyday chats should get noticeably better at reading photos and screenshots, following long or fussy instructions, and researching things on the web. The teen-safety gains matter too: they cover the conversations where a young person is most at risk, including emotional reliance and disordered eating. But remember the numbers are OpenAI's own, measured on its own tests, so treat them as the company's claim rather than an independent result.

If you use the free plan, nothing changes for now. You stay on GPT-6 Luna, and OpenAI has not said when, or whether, the free tier moves to GPT-6.2. The retirement date is the one to watch if you rely on GPT-5.6: from 23 December, according to the X post, that model leaves Chat, Work and Codex, so anything built around it will need to move to a newer model.

The pricing detail matters mainly for developers. Sol's API price has not moved, so apps built on Sol cost the same to run. The savings are on Astra, the model for heavier work, which is now about a fifth cheaper than its predecessor.

## What to do

1. Check which model your ChatGPT is using. If you are on Plus, Pro, Business or Enterprise, the rollout is gradual, so GPT-6.2 Sol may not have reached your account yet — give it a few days and look for the change in the Chat tab.
2. Try it on the jobs it claims to be better at. Ask it to read a photo or screenshot, or give it a request with several conditions at once, and compare the result with what you got before.
3. If you are on Free or Go, do not expect the upgrade yet. There is no date for your tier, and no setting that brings it forward.
4. If you build on the API and use GPT-5.6, plan the move before 23 December. Test your prompts against GPT-6.2 Sol or Astra now, while GPT-5.6 is still available.
5. If you manage an Enterprise workspace, check your admin settings to confirm whether the new chat model is enabled for your team.

![A spoken summary of what to do](summary.mp3)
