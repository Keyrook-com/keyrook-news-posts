---
title: "Chrome 158 patches 229 flaws, 21 of them critical — restart your browser to get the update"
summary: "Google released Chrome 158 on 1 December with 229 fixes, including 21 critical flaws, mostly memory bugs. Update to 158.0.8127.107 or later."
date: 2026-12-03T03:00:00Z
updated: "2026-12-03T07:23:26Z"
section: patch-notes
tags: [chrome, google, browser, memory-safety]
layout: feature
accent: blue
kicker: "Chrome update"
points:
  - "Chrome 158.0.8127.107 fixes 229 security flaws, including 21 rated critical."
  - "Most are memory flaws in graphics, page rendering and the JavaScript engine."
  - "Google has recorded no exploitation of these flaws, but flaw details stay secret until most users have updated."
  - "The update rolls out in stages — check About Chrome for the new version, then restart the browser."
affects:
  - name: "Google Chrome"
    logo: "googlechrome"
image:
  file: "chrome-logo.png"
  alt: "The Google Chrome logo"
  caption: "Image: Google"
sources:
  - url: https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop.html
    title: "Stable Channel Update for Desktop"
    publisher: "Google"
  - url: https://www.securityweek.com/chrome-158-update-patches-229-vulnerabilities/
    title: "Chrome 158 Update Patches 229 Vulnerabilities"
    publisher: "SecurityWeek"
  - url: https://www.malwarebytes.com/blog/bugs/2026/12/21-critical-vulnerabilities-in-the-latest-chrome-update
    title: "21 critical vulnerabilities in the latest Chrome update"
    publisher: "Malwarebytes"
related: [security]
---

Google released a security update for Chrome 158 on 1 December 2026, fixing 229 flaws in the browser on desktop and mobile. It is one of Chrome's largest patch batches of the year: 21 flaws rated critical, 182 high, 21 medium and 5 low. Users only need to update and restart the browser, but because the update rolls out in stages, some machines get it at once while others wait a few days.

```stats
wide: true
items:
  - value: "229"
    label: "Flaws fixed"
    tone: blue
  - value: "21"
    label: "Critical flaws"
    tone: red
  - value: "101"
    label: "Use-after-free flaws"
    tone: yellow
  - value: "0"
    label: "Known exploitations"
    tone: green
```

## Where the critical flaws sit

Most of the flaws in this batch are memory flaws — the browser using a region of memory already freed, writing data outside a safe region, or reading data past a limit. Use-after-free flaws alone account for 101 of them, including 14 rated critical. This kind of flaw is dangerous because a malicious web page can use it to run code on the viewer's machine, breaking out of the browser's sandbox.

The critical flaws concentrate in the components that handle web content directly: ANGLE, the graphics-command translation layer used to show 3D images on web pages; Skia, the graphics drawing library; Blink, the page rendering engine; V8, the JavaScript engine; and the browser's graphics processing component. Other critical flaws sit in the AI writing assistance feature and in the web authentication feature used for passkeys and security keys.

One notable point in this patch batch is the role of AI in finding flaws: according to SecurityWeek, nearly 80 flaws in this batch were found by researchers at Anthropic, with help from Claude, and by OpenAI's Codex security team. Google has not published technical details of each flaw and will keep them secret until most users have updated — the usual approach to avoid handing exploitation guidance to attackers before the patch reaches users.

## Which versions are patched

The fix for desktop is Chrome 158.0.8127.107 and 158.0.8127.108 on Windows and macOS, and 158.0.8127.107 on Linux. Google also released version 158.0.8127.107 for Android on the same day with the same fixes. Users on Extended Stable, usually enterprise machines, get version 156.0.8078.129.

```chart
type: bar
title: "229 flaws by severity"
unit: "flaws"
source: "SecurityWeek"
labels: ["Critical", "High", "Medium", "Low"]
series:
  - name: "Flaw count"
    values: [21, 182, 21, 5]
```

## How to update

```steps
title: "Update Chrome"
items:
  - title: "Open the About Chrome page"
    body: "On a computer, click the three-dot menu at the top right, choose Help, then About Google Chrome. Chrome will check for and download the update itself."
  - title: "Restart the browser"
    body: "Click Relaunch once the download finishes so the patch takes effect. Open tabs will be restored."
  - title: "Check the version number"
    body: "After restarting, confirm the machine is running 158.0.8127.107 or later on Windows, macOS and Linux, or 158.0.8127.107 on Android."
  - title: "Update other Chromium-based browsers"
    body: "Edge, Brave, Opera and Vivaldi use the same Chromium platform, so they need their own patches too — update them through each browser's own release channel."
```

```callout
tone: blue
title: "No update in sight yet? Check again later"
body: |
  Google releases the patch in stages over several days, so some machines will not see the new version today. If About Chrome does not yet report 158.0.8127.107, check again the next day instead of downloading an installer from an unfamiliar source.
```

This update does not patch any flaw Google knows to be under exploitation, but its scale — 229 flaws, more than 200 of them high or above — shows the browser is a constant target, and the staged patch is still the simplest protection. Users only need to restart the browser once to receive all the fixes.
