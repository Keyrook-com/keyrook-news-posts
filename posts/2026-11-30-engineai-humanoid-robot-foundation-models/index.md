---
title: "EngineAI unveils two humanoid robot foundation models and a $150M ecosystem fund"
summary: "EngineAI unveiled two humanoid robot foundation models at its first developer conference in Shenzhen on 29 November 2026, alongside a $150 million fund for ecosystem partners."
date: 2026-11-30T00:20:00Z
section: tech
tags: [robots, humanoid-robots, ai, engineai]
layout: feature
accent: blue
kicker: "Robotics"
cover: true
points:
  - "Awaken-HI, a vision-language-action model, hit a 90% success rate on instructions it had never seen, after pre-training on 50,000 hours of human motion."
  - "EngineAI-BFM, a general behaviour model, keeps walking steadily while carrying more than 35 kilograms."
  - "EngineAI will open-source the model weights and put $150 million behind ecosystem partners."
image:
  file: "models.png"
  alt: "Diagram comparing EngineAI's two robot foundation models, Awaken-HI and EngineAI-BFM, with their headline figures"
  caption: "Diagram with figures as announced by EngineAI"
sources:
  - url: https://www.prnewswire.com/news-releases/one-person-goes-fast-a-group-goes-far-engineai-wishes-to-build-a-global-ecosystem-on-its-worldwide-developer-conference-302952092.html
    title: "\"One Person Goes Fast, a Group Goes Far\": EngineAI Wishes to Build a Global Ecosystem on Its Worldwide Developer Conference"
    publisher: "PR Newswire"
  - url: https://en.engineai.com.cn/
    title: "ENGINEAI"
    publisher: "EngineAI"
---

EngineAI, a humanoid robotics company founded in Shenzhen in October 2023, held its first Worldwide Developer Conference on 29 November 2026 and used it to make a case for humanoids as working machines rather than stage acts. The centrepiece was a pair of foundation models — the software brains meant to let one robot handle new jobs without being reprogrammed for each one — plus a $150 million support package for partners who build on them.

```stats
wide: true
caption: "Figures as announced by EngineAI on 29 November 2026"
items:
  - value: "90%"
    label: "Awaken-HI success rate"
    note: "On instruction combinations never seen in training"
    tone: blue
  - value: "50,000 hrs"
    label: "Human motion data"
    note: "Used to pre-train Awaken-HI"
    tone: blue
  - value: "35 kg+"
    label: "Payload carried"
    note: "By EngineAI-BFM while walking steadily"
    tone: green
  - value: "$150M"
    label: "Ecosystem support"
    note: "For high-potential partners, with two funds"
    tone: green
```

## Two models, two jobs

```compare
wide: true
columns:
  - title: "Awaken-HI"
    tone: blue
    icon: eye
    items:
      - "Vision-language-action model for movement and handling"
      - "Predicts human motion and retargets it into robot actions"
      - "One action expert drives the whole body"
      - "90% success on unseen instruction combinations"
  - title: "EngineAI-BFM"
    tone: green
    icon: shield-check
    items:
      - "General-purpose behaviour foundation model"
      - "Whole-body movement with fine, dexterous manipulation"
      - "Adapts across different robot bodies"
      - "Force-aware interaction and rough-terrain walking"
```

Awaken-HI is the model that takes a spoken or written instruction, watches the scene, and works out how a humanoid body should move to carry it out. EngineAI says it reached its 90% mark after pre-training on a 50,000-hour dataset of whole-body human movement — the kind of scale that lets a model generalise to commands its trainers never wrote down.

EngineAI-BFM is the broader of the two: a behaviour model that pairs high-dynamic whole-body motion with careful hand work, senses contact force while it handles objects, and keeps its footing on uneven ground. Its headline claim is steadiness under load — walking with more than 35 kilograms on board.

Both models are aimed at the same bottleneck. A robot that needs a new program for every task stays a demo; a robot that can take a new instruction and figure out the motion itself can be put to work. That is the pitch, at least — and EngineAI paired it with a promise that matters to developers: it plans to open-source its human motion agent, RSI, and the EngineAI-BFM model weights, and to offer programming interfaces for motion control and obstacle avoidance. No date was given for the release.

```callout
tone: yellow
title: "Company numbers, not independent tests"
icon: warning
body: |
  The 90% success rate and the 35-kilogram payload figure come from EngineAI's own announcement. No independent benchmark, test setup or third-party evaluation was published with them, so read them as the maker's claims until outside testing exists.
```

## Beyond the models

The conference was not only about model weights. EngineAI also showed a smart inspection setup that combines task understanding, navigation, handling and detection, so a robot can plan its own route around a factory campus, avoid obstacles, ride elevators between floors, and send inspection reports and anomalies back to a cloud platform. A separate "Parallel Space" platform covers whole-body teleoperation — a human operator driving the robot's body remotely.

For developers, research labs and industrial partners, the company laid out an "Engine Plan" offering access to its robot platforms, computing power and engineering experience, along with joint research, hands-on courses and commercial partnerships. Promising projects can also get prototype support and introductions to potential investors.

The money behind that plan is a $150 million industry-scale support package, arranged with industrial funds including Henan Investment Group and Chenkun Jingu, aimed at partners judged most likely to move humanoids from technical validation into real deployment.

## Robots already at work

EngineAI pointed to deployments already running to back up the pitch. A research team at ETH Zurich is using the PM01 humanoid for ladder-crossing locomotion research, and the full-size T800 is picking and delivering materials at Luxshare Precision's Suzhou manufacturing site.

```gallery
columns: 2
wide: true
caption: "EngineAI's robots at work and at play"
items:
  - file: "warehouse-robot.jpg"
    alt: "A white EngineAI humanoid robot carrying a box through a warehouse aisle"
    caption: "Image: EngineAI"
  - file: "robot-fight.jpg"
    alt: "Three EngineAI humanoid robots fighting in a caged ring during the URKL competition"
    caption: "Image: EngineAI"
```

The company also runs URKL, the Ultimate Robot Knock-out Legend, billed as the world's first industrial-level robot fighting competition. Beyond the spectacle, it works as a shared test ground: university and industry teams trial balance and motion-control code on the same T800 platform, and EngineAI says it will open-source the winning teams' code.

A second mechanism, CoRun, rewards teams that independently reproduce an existing result on real hardware and add a verified improvement — a way of checking whether a lab result actually holds up outside the lab, and of turning that check into joint research, teaching material or client work.

The backdrop is a company that has made a habit of firsts: its SE01 was the first humanoid shown walking with a straight-knee human-like gait, its PM01 performed the first front flip by a humanoid, and at the 2026 APEC summit its T800s led 151 humanoids in a Guinness World Record dance. The developer conference is the next step in that story — less about what one robot can do on a stage, and more about whether an ecosystem of developers can find enough jobs for them to do.

```faq
items:
  - summary: "What is a VLA model?"
    body: "A vision-language-action model takes what a robot sees and what a person asks for, in words, and turns both into physical actions. Awaken-HI is EngineAI's version for humanoid bodies: it predicts how a human would move and retargets that motion onto the robot."
  - summary: "When will the model weights be open-sourced?"
    body: "EngineAI said it plans to open-source its human motion agent-RSI and the EngineAI-BFM model weights, but gave no date. The same applies to the winning code from its URKL robot fighting competition."
  - summary: "What is the $150 million for?"
    body: "Support for ecosystem partners — developers, research institutions and industrial companies judged able to move humanoid robots from technical validation into real deployment. It is arranged with industrial funds including Henan Investment Group and Chenkun Jingu."
```
