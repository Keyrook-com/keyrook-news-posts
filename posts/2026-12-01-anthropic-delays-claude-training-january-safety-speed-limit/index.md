---
title: "Anthropic delays its next Claude model to January and calls for AI speed-limit laws"
summary: "On 30 November, Anthropic said it pushed pretraining of its next Claude model from November to January, moved more than 100 staff to safety work, and proposed laws to slow frontier AI."
date: 2026-12-01T00:05:00Z
section: tech
tags: [anthropic, claude, ai-safety]
layout: feature
accent: blue
kicker: "Policy"
points:
  - "Anthropic pushed pretraining of its next frontier Claude model back by at least six weeks, from November to January, to raise the bar on model-weight security and alignment."
  - "More than 100 staff are moving from frontier capability teams to safety work, on top of dozens already moved in recent months."
  - "Chief executive Dario Amodei proposed five principles for binding AI law, including a 60 to 90 day waiting period before a new model can help build its successor."
  - "Anthropic itself will trial a shorter 14 day waiting period, and says it will extend the January delay if its safety work is not ready."
affects:
  - { name: Anthropic }
  - { name: Claude, logo: claude }
image:
  file: "anthropic-wordmark.jpg"
  alt: "The Anthropic wordmark in black on a pale background"
  caption: "Image: Anthropic"
sources:
  - url: https://darioamodei.com/post/we-must-pace-the-frontier-part-2
    title: "We Must Pace the Frontier, Part 2"
    publisher: "Dario Amodei"
  - url: https://techcrunch.com/2026/11/30/anthropic-delays-its-next-ai-model-as-amodei-calls-for-laws-to-slow-the-frontier/
    title: "Anthropic delays its next AI model as Amodei calls for laws to slow the frontier"
    publisher: "TechCrunch"
  - url: https://the-decoder.com/anthropic-pauses-frontier-model-releases-and-shifts-over-100-staff-to-safety-as-amodei-pushes-for-ai-legislation/
    title: "Anthropic pauses frontier model releases and shifts over 100 staff to safety as Amodei pushes for AI legislation"
    publisher: "The Decoder"
---

Anthropic will train its next frontier Claude model later than planned. On 30 November, chief executive Dario Amodei said the company pushed pretraining back by at least six weeks, from November to January, and will hold off longer if its safety and security work is not ready by then. The announcement came in an essay, [We Must Pace the Frontier, Part 2](https://darioamodei.com/post/we-must-pace-the-frontier-part-2), that pairs the delay with the most detailed AI safety law proposal yet from a leading lab.

```stats
wide: true
caption: "Figures from Amodei's essay, 30 November 2026"
items:
  - value: "6+ weeks"
    label: "Pretraining delay"
    note: "November to January"
    tone: blue
  - value: "100+"
    label: "Staff moving to safety"
    note: "From frontier capability teams"
    tone: blue
  - value: "18,000+"
    label: "Security flaws fixed"
    note: "In Anthropic's internal systems"
    tone: green
  - value: "14 days"
    label: "Waiting period trial"
    note: "Before a new model helps train its successor"
    tone: yellow
```

## Why Anthropic is waiting

The delay is not a response to a breach or a safety incident. Amodei says the company chose it in advance, to hold itself to a tougher standard before training a more powerful class of models. Two things have to improve first: the security that guards the model's weights, and the quality of its alignment.

A six-week slip is a long time in a race where the leading American labs are rarely more than a few months apart, and rarely more than six to twelve months ahead of Chinese models. Anthropic is spending the time on work that rarely makes headlines: highly restricted computing clusters for its most sensitive training and inference, replacing third-party software dependencies with code built in-house, cleaning up the reinforcement learning environments and training data that shape a model's behaviour, and checking each significant new algorithmic advance for alignment and monitorability before it goes into training.

The company also says it used its own models to find and fix more than 18,000 security issues inside its systems. Amodei argues that number is not a sign of unusual weakness, but of what AI-assisted vulnerability hunting now turns up across the industry.

## A hundred people move to safety work

The delay comes with a reshuffle. In recent months Anthropic moved dozens of technical staff from its core capability teams — reinforcement learning, pretraining and inference — into alignment, security, monitoring and safeguards projects. It is now moving more than 100 more, including several of its most senior capability team leads. The moves have no fixed end date.

Smaller internal research continues during the pause, so the company expects to recover some, but far from all, of the lost time.

```timeline
title: "How the delay unfolds"
items:
  - date: "30 Nov 2026"
    title: "Amodei publishes the essay"
    body: "Anthropic confirms the six-week delay and sets out five principles for AI legislation."
  - date: "Jan 2027"
    title: "Earliest date for new pretraining"
    body: "Training starts only if the safety and security work is far enough along. Anthropic says it will extend the delay otherwise."
  - date: "After each future training run"
    title: "14-day waiting period begins"
    body: "A new frontier model will not be used for research that improves future models until two weeks have passed."
```

## The proposed law: five principles

Amodei's essay is also a draft outline for binding frontier AI legislation, built on five principles:

1. **Risk assessments.** Companies would have to assess risks each time they start training or internally deploy a new frontier model, and disclose serious incidents publicly. Assessments would cover alignment, monitoring and security, not just released products.
2. **Testing and auditing.** Government agencies or licensed third parties would test models for biology, cybersecurity and loss-of-control risks, and could block a release or a training run that presents an unacceptable risk. Red teaming would also test how well a company protects its model weights and algorithmic secrets.
3. **Embedded evaluators.** Frontier companies would give outside evaluators access close to that of employees, so they can verify that safety practices work as described. Amodei points to bank supervision as the model.
4. **A speed limit on recursive self-improvement.** A waiting period, starting at 60 to 90 days, would stop a frontier model with much greater capabilities from being used to improve the next generation of models. A qualified agency could extend it. Amodei calls the waiting period a control rod for the automation loop.
5. **Pacing the frontier.** Instead of capping computing power across the board, an agency such as the Center for Advancing Innovation and Standards for Super Intelligence would set capability thresholds and safety requirements, and block training or deployment of models that cross a threshold without matching safeguards.

The rules would apply only to companies at or near the frontier, not to smaller firms. Amodei also argues that a federal bill should be a floor, not a ceiling, so states stay free to go further; that legislation must not weaken existing product liability; and that domestic rules should be paired with strong export controls on chips and semiconductor equipment.

```compare
wide: true
columns:
  - title: "What Amodei proposes in law"
    tone: blue
    icon: shield-check
    items:
      - "60 to 90 day waiting period before a new model helps build its successor"
      - "Mandatory risk assessments for training and internal deployment"
      - "Embedded evaluators with employee-like access at every frontier company"
      - "Regulators able to block training that crosses capability thresholds without matching safeguards"
  - title: "What Anthropic is doing now"
    tone: green
    icon: check
    items:
      - "14-day waiting period as an experiment, much shorter than the proposed law"
      - "Risk assessments for internal training and deployment, shared with its board and external evaluators"
      - "Embedded evaluators already at work inside the company"
      - "Its own pretraining delayed until safety and security goals are met"
```

```quote
tone: blue
text: "We need to not only steer in the right direction, but also slow down enough to navigate it safely."
by: "Dario Amodei"
role: "Chief Executive Officer, Anthropic"
```

## What it means for Claude users

The next Claude will arrive later than expected, and some planned model launches have already been pushed back because the company's misuse safeguards were not yet at the standard its stronger models require. Current Claude models keep working as normal, and nothing changes for existing users today.

The wider question is whether other labs follow. Amodei argues that voluntary action by one company is not enough, because a single outlier can put the public at risk — the same reason aviation and pharmaceuticals are governed by law rather than by goodwill. He says Anthropic will publish updates as it adjusts the waiting period, and fold parts of the experiment into its Responsible Scaling Policy over time. His essay is a bet that the industry's biggest safety proposal of the year can become the industry's first binding rulebook. Whether lawmakers take it up will decide if January brings a new model, or a new argument about who gets to set the pace.
