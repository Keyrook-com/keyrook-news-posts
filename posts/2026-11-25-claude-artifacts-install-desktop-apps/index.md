---
title: "Claude can now turn your artifacts into desktop apps — check permissions first"
summary: "Anthropic launched 'Install as app' in beta on 24 November 2026: Claude artifacts can become standalone Mac and Windows apps with their own icons and windows. Apps need your permission before touching your computer."
date: "2026-11-25T03:25:00Z"
updated: "2026-11-25T03:30:00Z"
section: "tech"
tags: ["anthropic", "claude", "desktop-apps", "artifacts", "mac", "windows"]
points:
  - "Anthropic launched 'Install as app' in beta on 24 November 2026: Claude artifacts can become standalone Mac and Windows apps."
  - "Installed apps get their own icon and window, can send notifications, and update when the artifact behind them changes."
  - "Apps start with browser-level access only. Full computer access is the highest level — give it only to apps you built yourself."
affects:
  - { name: "Claude", logo: "claude" }
image:
  file: "main.png"
  alt: "Claude artifacts installed as desktop apps"
  caption: "Turn artifacts into Mac and Windows apps. Image: Anthropic"
sources:
  - { title: "Turn artifacts into Mac and Windows apps", publisher: "Anthropic", url: "https://claude.com/resources/articles/install-as-app" }
  - { title: "Install an artifact as an app", publisher: "Claude Support", url: "https://support.claude.com/en/articles/18516354-install-an-artifact-as-an-app" }
  - { title: "Anthropic launches Claude Ship, letting AI agents review, fix, and approve code changes", publisher: "TechCrunch", url: "https://techcrunch.com/2026/11/23/anthropic-launches-claude-ship-letting-ai-agents-review-fix-and-approve-code-changes/" }
---

Claude can now turn the tools it builds for you into apps of their own. Anthropic said on 24 November 2026 that artifacts — the interactive pages Claude creates inside a chat, such as dashboards, trackers and small tools — can be installed as standalone Mac and Windows apps in a beta called "Install as app". Each installed app gets its own icon and window, can send notifications, and updates itself when the artifact behind it changes. The feature is rolling out on all plans, including Free.

![Claude artifacts installed as desktop apps](main.png "Turn artifacts into Mac and Windows apps. Image: Anthropic")

## What happened

An artifact starts as something Claude makes inside a conversation: a chart, a web page, a calculator, or a small tool you click around in. Until now it lived inside Claude. With "Install as app", it can leave the chat and sit on your computer like any other app.

To try it, describe the app you want to Claude, test it as an artifact, then choose "Install as app" from the Share menu and confirm. There is nothing to package or sign, and the app runs on your Claude account, so there is no API key or separate login. You need Claude for Mac or Windows version 6.28899.0 or later, and you must be online and signed in to Claude to open an installed app. Installed apps can use Claude and your connected services, and any requests they send to Claude count toward your plan's usage limits. When the artifact behind an app is edited, the installed app updates automatically, and you can share an app with other people.

Anthropic's own staff have built examples with the feature: Linnet, a layered image editor; Phosphor, a file manager; Sift, which sets up folder rules and uses Claude to keep files organised; Tern, a terminal with Claude alongside to help and explain; and Vitals, a menu bar and tray app for checking the computer's performance.

The part that matters most is permissions. Installed apps come in three levels, and you choose how much to allow.

![Three permission levels for Claude apps](permissions.png "Default, app permissions, and full computer access.")

At the Default level, an installed app can only do what it could do in a web browser. With App permissions, it can ask to use desktop features Claude can tightly control, such as sending notifications, adding an item to the menu bar or system tray, keeping a window on top, or listening for global shortcuts. Full computer access is the highest level: the app can run programs and read, change or delete your files without asking each time.

Two safeguards apply. A permission covers only the current version of the app, so Claude asks again after every update, even your own edits. And full computer access can only be given to apps you made yourself or, on Team and Enterprise plans, apps made by people in your organisation. Anthropic does not review apps before you install them, so it says to give full access only to apps you trust.

There are limits while the feature is in beta. It is on by default for Team plans, with full access switched off, and switched off on Enterprise plans until an owner turns it on. Organisations set up for HIPAA and hybrid deployments cannot use it, and some artifacts cannot be installed at all, including Claude Docs, Slides and Sheets.

Anthropic also launched Claude Ship on 23 November, a set of agents for GitHub pull requests. It combines Code Review, already generally available, with two new agents in beta: PR Steward, which fixes failing checks, merge conflicts and review feedback, and Claude Approvals, which judges changes against a policy file the team writes. It is for Team and Enterprise plans, and developers can start it with a /ship command.

## What this means for you

If you use Claude every day for a tracker, a dashboard or a small tool, installing it as an app puts it one click away instead of buried in a chat. That is the appeal: a tool made for one job, sitting in your Applications folder.

The risk sits in the permission model. An installed app is a small program on your computer, and the Default level keeps it fenced in like a web page. Full computer access hands over the keys: it can read, change or delete files and run programs without asking again. Only grant that to apps you built yourself, and remember that Anthropic does not review apps before installation, so a shared app link is not a safety check.

Installed apps also need an internet connection and a Claude sign-in to open, so they are no replacement for ordinary offline apps. And because their requests to Claude count toward your plan's usage limits, a chatty app can eat into your allowance.

## What to do

1. **Update Claude for Mac or Windows to version 6.28899.0 or later.** On a Mac, go to Claude, then Check for Updates. On Windows, go to Help, then Check for Updates, under the menu button.
2. **Open an artifact you use often**, open the Share menu, choose "Install as app", and confirm.
3. **Start with Default permissions.** Add App permissions only for features you actually want, such as notifications.
4. **Never give full computer access to an app someone else shared.** Only give it to apps you built yourself.
5. **To remove an app, uninstall it the way you would remove any other app from your computer.**

![A spoken summary of what to do](summary.mp3)
