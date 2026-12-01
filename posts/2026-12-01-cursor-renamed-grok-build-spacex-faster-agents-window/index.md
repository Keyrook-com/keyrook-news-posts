---
title: "Cursor is now Grok Build: SpaceX renames its AI coding app and rebuilds the Agents Window"
summary: "SpaceX said on 30 November that Cursor is now Grok Build, with a rebuilt Agents Window three times more responsive and a 7 December deadline to switch @Cursor mentions to @Build."
date: 2026-12-01T00:05:00Z
section: tech
tags: [ai-coding, cursor, grok, spacex, developers]
layout: standard
accent: blue
kicker: "Rebrand"
points:
  - "Cursor becomes the Grok Build desktop app; the name Cursor is retired."
  - "The Agents Window was rewritten from scratch and is three times more responsive."
  - "Teams that tag @Cursor in Slack, GitHub, Linear or Jira must switch to @Build from 7 December."
affects:
  - name: "Grok Build"
  - name: "Cursor"
image:
  file: "grok-build-news-cover.png"
  alt: "The Grok Build logo in black on a pale background"
  caption: "Image: Grok"
sources:
  - url: "https://grok.com/news/cursor-is-now-grok-build"
    title: "Cursor is now Grok Build"
    publisher: "Grok"
  - url: "https://www.engadget.com/2331630/cursor-has-been-officially-grok-ified/"
    title: "Cursor has been officially Grok-ified"
    publisher: "Engadget"
  - url: "https://the-decoder.com/spacexsi-absorbs-cursor-into-grok-build-retiring-the-brand-it-bought-for-60-billion-in-august/"
    title: "SpaceXSI absorbs Cursor into Grok Build, retiring the brand it bought for $60 billion in August"
    publisher: "The Decoder"
related: [security]
---

Three months after buying Cursor, SpaceX has folded it into a single coding brand. [Grok announced on 30 November](https://grok.com/news/cursor-is-now-grok-build) that its coding products now sit under the name Grok Build, and the Cursor name is going away.

Cursor becomes the Grok Build desktop app. The terminal tool that shipped alongside it becomes the Grok Build TUI, a companion that now runs Cursor's agent harness underneath and can call models from other providers. Grok says the core experience does not change: the editor, saved agent sessions and third-party models all keep working as before.

The rebrand follows SpaceX's acquisition of Cursor, which closed in August. The two teams now work as one, and Grok Build is the coding arm of a wider naming scheme: Grok for the general chat assistant, Grok Bot for workplace teammates, Grok API for voice and image products, and Grok Origin as an agent-first code repository.

## A rebuilt Agents Window

The headline change for daily users is not the name. Grok says it rebuilt the Agents Window — the main screen for working with coding agents — from the ground up. The new version loads faster, uses less memory and responds three times as quickly as the old one. Moving between long agent chats, which could take a few seconds before, now feels instant.

The speed comes from a rearchitecture: heavy work moved into separate worker threads, so the part of the app that draws the screen stays free to answer clicks and keystrokes at once. The window also no longer sits on top of the editor's VS Code internals. It was designed instead to juggle dozens or even hundreds of agents running side by side.

The web version of Grok Build runs on the same foundation, so cloud agents and team Projects behave the same in a browser as on the desktop. The new Agents Window is in open beta now and reaches more users over the coming weeks. Grok adds that the rewrite itself was done inside Grok Build Projects, by a small team sharing one workspace — and finished in weeks rather than the months first planned.

```stats
wide: true
caption: "Figures from Grok's 30 November announcement"
items:
  - value: "3x"
    label: "Faster response"
    note: "New Agents Window vs the old one"
    tone: blue
  - value: "Aug 2026"
    label: "Deal closed"
    note: "SpaceX completed its Cursor purchase"
    tone: blue
  - value: "7 Dec"
    label: "Switch date"
    note: "Mentions move from @Cursor to @Build"
    tone: yellow
  - value: "10 GW"
    label: "Compute planned"
    note: "Extra capacity promised for 2027"
    tone: green
```

## What else arrived with the rename

The announcement bundles several features that landed in recent weeks:

- **Projects, rebuilt for multiplayer.** Several people can now work with agents in one shared space, with shared context, to ship a feature or a migration together.
- **Apps.** Anything built in Grok Build can be deployed as a hosted app and shared with a link.
- **Agents SDK.** Developers can build their own agents and apps on the same harness that powers Grok Build.
- **Computer use, local and in the cloud.** Agents can drive desktop apps and check interface work, on a developer's own machine or on cloud machines.
- **Agents over SSH.** Sessions keep running even after the laptop lid closes.

The terminal gets the most new capability. It keeps the interface developers already know, but gains Cursor's agent harness plus models from Anthropic, Google and open-model providers. Agents can now break a large job into pieces, run it across hundreds of agents at once, verify the result and summarise it in one report. They also remember earlier sessions, message each other directly to coordinate, and can be steered from the Grok Build phone app while the work still runs on the developer's own machine.

The terminal also plays nicely with rival tools: one command imports Claude Code settings, including permissions, environment variables, MCP servers and hooks, and two more resume earlier Claude Code or Codex sessions inside Grok Build.

```compare
wide: true
columns:
  - title: "Before: Cursor"
    tone: neutral
    icon: info
    items:
      - "Cursor desktop app and Cursor CLI as separate products"
      - "Agents Window built on the editor's VS Code internals"
      - "Switching long agent chats could take seconds"
      - "Teams tagged @Cursor in Slack, GitHub, Linear and Jira"
  - title: "Now: Grok Build"
    tone: blue
    icon: star
    items:
      - "One brand: Grok Build desktop app plus Grok Build TUI"
      - "Agents Window rewritten for dozens or hundreds of agents at once"
      - "Three times more responsive, with instant chat switching"
      - "Teams tag @Build instead, from 7 December"
```

## One thing to do before 7 December

Most users need do nothing: existing installs, sessions and models carry over. The one concrete change is for teams that summon the coding assistant by mentioning it in other tools.

```steps
title: "Switch your team's mentions to @Build"
items:
  - title: "Find every @Cursor mention"
    body: "Search Slack channels, GitHub workflows, Linear templates and Jira automation for the old handle."
  - title: "Replace it with @Build"
    body: "Swap each mention to the new handle before 7 December, when the old one stops working."
  - title: "Leave command-line automations alone"
    body: "Scripts and API calls that use the agent command keep working as written — no change needed there."
```

Grok is holding a workshop on 3 December to walk developers through the new app. Looking further ahead, the company says it plans to bring 10 gigawatts of additional compute online in 2027 and launch its first Starmind satellite, aiming for space-based compute to power smarter models and more capable agents.
