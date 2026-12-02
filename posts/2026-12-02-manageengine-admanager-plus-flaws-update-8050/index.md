---
title: "ADManager Plus: eight flaws fixed — check your build is 8050 or later"
summary: "Eight flaws in ManageEngine ADManager Plus gained public CVE records on 2 December 2026, scoring up to 8.8. The fixes shipped in builds 8042 to 8050 — check your server runs 8050 or later."
date: 2026-12-02T11:55:00Z
section: patch-notes
tags: [active-directory, manageengine, patch]
layout: guide
accent: yellow
kicker: "Patch check"
toc: true
points:
  - "Eight flaws in ADManager Plus received CVE records on 2 December, with scores from 7.5 to 8.8."
  - "The fixes are not new: build 8050 shipped on 9 November and 8051 on 20 November."
  - "Check your build number and upgrade to 8050 or later; 8051 is the latest."
cves:
  - id: CVE-2026-125666
    affects: "ManageEngine ADManager Plus"
    cvss: 8.1
  - id: CVE-2026-125670
    affects: "ManageEngine ADManager Plus"
    cvss: 8.8
  - id: CVE-2026-125682
    affects: "ManageEngine ADManager Plus"
    cvss: 8.8
  - id: CVE-2026-125684
    affects: "ManageEngine ADManager Plus"
    cvss: 8.8
  - id: CVE-2026-125692
    affects: "ManageEngine ADManager Plus"
    cvss: 8.5
  - id: CVE-2026-125693
    affects: "ManageEngine ADManager Plus"
    cvss: 8.0
  - id: CVE-2026-125737
    affects: "ManageEngine ADManager Plus"
    cvss: 7.5
  - id: CVE-2026-18764
    affects: "ManageEngine ADManager Plus"
    cvss: 8.2
affects:
  - name: "ManageEngine ADManager Plus"
image:
  file: "admanager-shield.png"
  alt: "A shield with a checkmark between server racks and directory folders on a dark blue background"
  caption: "Illustration made for this post"
sources:
  - url: "https://www.manageengine.com/products/ad-manager/release-notes.html"
    title: "ADManager Plus release notes"
    publisher: "ManageEngine"
related: [security]
---

Eight flaws in ManageEngine's Active Directory management tool now have public CVE records, published on 2 December. The important detail is the timing: the patches themselves are weeks old. Build 8050, which closes most of these flaws, shipped on 9 November, and build 8051 followed on 20 November. What is new today is the public record, not the fix — so if your server is already on 8050 or later, this is a prompt to confirm that, not a race to patch.

```stats
items:
  - value: "8"
    label: "Flaws with new CVE records"
    tone: yellow
  - value: "8.8"
    label: "Highest CVSS score"
    tone: red
  - value: "8050"
    label: "Minimum build to be safe"
    tone: blue
  - value: "8051"
    label: "Latest build available"
    tone: green
```

## The eight flaws

All eight need an authenticated account on the server, and all eight let that account reach further than it should — running commands, changing Group Policy, or using features outside its assigned scope. The table below gives each flaw, the part of the product it touches, and the build that closes it.

| Flaw | Area | What it allows | Fixed in |
| --- | --- | --- | --- |
| CVE-2026-125666 | AD Delegation | Unauthorised users apply delegation templates | 8050 |
| CVE-2026-125670 | Mobile App management | Technicians act outside their assigned scope | 8050 |
| CVE-2026-125682 | GPO Management | PowerShell command injection when copying a Group Policy Object | 8043 |
| CVE-2026-125684 | GPO Migration | XML external entity injection and broken access control | 8043 |
| CVE-2026-125692 | GPO Management | Low-privilege technicians create and link Group Policy Objects | 8043 |
| CVE-2026-125693 | Orchestration | Arbitrary code execution through a custom script action | 8050 |
| CVE-2026-125737 | Custom Functions | Unauthorised access to script testing | 8043 |
| CVE-2026-18764 | Custom Functions | Command injection for users with Custom Functions privileges | 8042 |

The three highest-scored flaws, at 8.8, are the authorisation bypass in Mobile App management (CVE-2026-125670), the PowerShell injection in GPO Management (CVE-2026-125682), and the XML external entity flaw in GPO Migration (CVE-2026-125684). The command injection in Custom Functions (CVE-2026-18764, 8.2) is the one with the oldest fix: it was closed in build 8042, so any server still below that build carries it.

```chart
type: hbar
title: "CVSS scores of the eight flaws"
unit: score
source: "NVD records, published 2 December 2026"
labels: ["CVE-2026-125666", "CVE-2026-125670", "CVE-2026-125682", "CVE-2026-125684", "CVE-2026-125692", "CVE-2026-125693", "CVE-2026-125737", "CVE-2026-18764"]
series:
  - name: "CVSS 3.1 score"
    values: [8.1, 8.8, 8.8, 8.8, 8.5, 8.0, 7.5, 8.2]
```

## Why the dates look odd

A flaw only gets a CVE record once the numbering authority publishes it, and that can lag the vendor's fix by weeks. Here the gap runs the other way round from the usual scare story: the vendor shipped the fixes first, and the public records caught up on 2 December. That is good news for anyone who keeps the product updated, and a warning for anyone who does not — the flaws are now described in public, with scores attached, so the window for running an old build is closing.

```timeline
title: "How this unfolded"
items:
  - date: "9 Nov 2026"
    title: "Build 8050 ships"
    body: "Closes the AD Delegation, Mobile App management and Orchestration flaws."
  - date: "20 Nov 2026"
    title: "Build 8051 ships"
    body: "The latest build, including a bundled Java runtime update."
  - date: "2 Dec 2026"
    title: "Eight CVE records publish"
    body: "NVD publishes the records for all eight flaws, with scores from 7.5 to 8.8."
```

## Check your build

```steps
title: "Confirm your server is safe"
items:
  - title: "Find your build number"
    body: "Open ADManager Plus and check the build shown in the product details. Anything below 8050 needs attention."
  - title: "Upgrade to 8050 or later"
    body: "Download the latest build from ManageEngine and apply it. Build 8051 is the current release."
  - title: "Review technician permissions"
    body: "While you are there, check who holds Custom Functions and GPO management rights — these flaws all started from an ordinary technician account."
```

```callout
tone: yellow
title: "Below build 8042? Act first"
body: |
  Servers older than build 8042 carry every flaw on this list, including the command injection in Custom Functions. Those servers should be upgraded before anything else, and their technician accounts reviewed.
```

ManageEngine's [release notes](https://www.manageengine.com/products/ad-manager/release-notes.html) list builds 8050 and 8051 with their release dates.
