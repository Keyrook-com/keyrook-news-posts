---
title: "Android 17 QPR2 December patch fixes 85 flaws, including two rated 9.8"
summary: "Google's Android 17 QPR2 security notes, published 1 December 2026, fix 85 flaws. Devices at patch level 2026-12-01 or later are covered; Pixel phones get it first."
date: 2026-12-03T00:10:00Z
section: patch-notes
tags: [android, google, pixel, mobile-security]
layout: standard
accent: green
kicker: "December patch"
points:
  - "The Android 17 QPR2 notes fix 85 flaws, published on 1 December 2026."
  - "Two flaws score 9.8, including a no-tap code execution bug in the MPEG-2 decoder."
  - "Devices with security patch level 2026-12-01 or later are protected."
  - "The December update is rolling out to Pixel 6a through Pixel 11 Pro Fold."
cves:
  - id: CVE-2026-59024
    affects: "Android, MPEG-2 decoder"
    cvss: 9.8
  - id: CVE-2026-58897
    affects: "Android"
    cvss: 9.8
  - id: CVE-2026-49928
    affects: "Android"
    cvss: 8.8
  - id: CVE-2026-59039
    affects: "Android, IP Multimedia Subsystem"
    cvss: 8.1
affects:
  - name: "Android"
    logo: "android"
image:
  file: "android-robot.png"
  alt: "The Android robot"
  caption: "Image: Google"
sources:
  - url: https://source.android.com/docs/security/bulletin/android-17-qpr2
    title: "Android 17 QPR2 Security Release Notes"
    publisher: "Android Open Source Project"
  - url: https://support.google.com/pixelphone/thread/479958812?hl=en
    title: "Google Pixel Update - December 2026"
    publisher: "Google Pixel Community"
related: [security]
---

Google has published its December security notes for Android 17 QPR2, fixing 85 flaws across the runtime, the framework and the system. The sharpest end is media decoding and the phone subsystem: two flaws score 9.8, and three of the four worst need no tap from the owner to trigger. Google says it has no reports of these flaws being used in attacks.

```stats
wide: true
items:
  - value: "85"
    label: "Flaws fixed"
    tone: blue
  - value: "2"
    label: "Scored 9.8"
    tone: red
  - value: "56"
    label: "In the System component"
    tone: yellow
  - value: "2026-12-01"
    label: "Patch level that covers them"
    tone: green
```

## The four flaws to know

**CVE-2026-59024 (9.8) — code execution in the MPEG-2 decoder.** A logic error in the decoder's picture handling allows an out-of-bounds write, which can lead to remote code execution with no extra privileges and no tap from the owner. A crafted media file is enough; the decoder does the rest. This is the flaw that makes the update worth installing promptly rather than at leisure.

**CVE-2026-58897 (9.8) — permission bypass leading to privilege escalation.** A logic error in several places in the System component lets an app bypass permission checks and escalate its privileges, again with no extra privileges needed to start.

**CVE-2026-49928 (8.8) — code execution from an integer overflow.** An out-of-bounds write caused by an integer overflow can lead to code execution from a nearby attacker, with no extra privileges needed.

**CVE-2026-59039 (8.1) — memory corruption in the IP Multimedia Subsystem.** A race condition in the subsystem that handles calls and messaging over the network can corrupt memory and lead to remote code execution.

One further flaw in the System component is rated Critical on Google's own severity scale, alongside the four above. The rest of the 85 are spread across privilege escalation, information disclosure and denial of service, mostly in the framework and system layers.

```chart
type: bar
title: "Flaws fixed by component"
unit: "flaws"
source: "Android 17 QPR2 Security Release Notes"
labels: ["Runtime", "Framework", "System"]
series:
  - name: "Flaws fixed"
    values: [1, 28, 56]
```

## What to do

The line that matters is the security patch level: Android 17 QPR2 devices at **2026-12-01 or later** are protected against everything in these notes. QPR2 itself reached Pixel phones in November, so for most owners this is a patch-level update on top of a release they already have.

Google began pushing the December update to Pixel phones on 1 December, covering the Pixel 6a through the Pixel 11 Pro Fold — 23 devices, including the Pixel Fold and Pixel Tablet — with the rollout continuing in phases over the following weeks depending on carrier and device. Other makers receive the same patches through the Android Open Source Project and ship them on their own schedules.

```steps
title: "Check your patch level and update"
items:
  - title: "Find your patch level"
    body: "Open Settings, then About phone, then Android version, and look for the security patch level date."
  - title: "Install the update"
    body: "Go to Settings, then System, then Software updates, and install anything offered. Pixel owners should see build CP4A.261205.008."
  - title: "Restart if asked"
    body: "Some updates need a restart to finish. Check the patch level again afterwards — it should read 2026-12-01 or later."
```

```callout
tone: yellow
title: "Until the patch lands, be careful with media"
body: |
  The MPEG-2 decoder flaw needs no tap, so a booby-trapped video or audio file can do damage on its own. Avoid opening media files from untrusted senders, and do not sideload video apps or codecs from outside the Play Store until the December patch is installed.
```

Google's bulletin also notes that Play Protect and the platform's own mitigations make many of these flaws harder to exploit in practice — but mitigations are not a substitute for the patch. Install the December update when it arrives, and check the patch level rather than assuming the phone is current.
