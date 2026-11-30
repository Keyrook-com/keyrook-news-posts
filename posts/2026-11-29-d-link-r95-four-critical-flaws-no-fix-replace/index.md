---
title: "D-Link R95 has four critical flaws and no fix yet"
summary: "Four command-injection flaws in the D-Link R95 router on firmware 1.04B04Beta let an attacker run commands without logging in. All four now score 10.0, and no patch exists yet (30 Nov 2026)."
date: 2026-11-29T15:15:00Z
updated: 2026-11-30T06:14:25Z
section: patch-notes
tags: [d-link, routers, vulnerabilities]
layout: feature
accent: red
kicker: "No patch yet"
cover: false
pointsTitle: "In short"
points:
  - "Four flaws in the R95 management interface let an attacker run operating-system commands on the router."
  - "All four flaws now carry published records, each scoring 10.0, and working exploit code is public."
  - "There is no fixed firmware yet: keep the admin panel off the internet and plan a replacement."
cves:
  - id: CVE-2026-138227
    affects: "D-Link R95, firmware 1.04B04Beta"
    cvss: 10.0
  - id: CVE-2026-138225
    affects: "D-Link R95, firmware 1.04B04Beta"
    cvss: 10.0
  - id: CVE-2026-138226
    affects: "D-Link R95, firmware 1.04B04Beta"
    cvss: 10.0
  - id: CVE-2026-138355
    affects: "D-Link R95, firmware 1.04B04Beta"
    cvss: 10.0
affects:
  - name: "D-Link R95"
image:
  file: "d-link-r95-router.jpg"
  alt: "The D-Link R95 router, a white Wi-Fi 7 router with sculpted wing-shaped sides"
  caption: "Image: D-Link"
sources:
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138227
    title: "CVE-2026-138227 Detail"
    publisher: "National Vulnerability Database"
  - url: https://vuldb.com/cve/CVE-2026-138227
    title: "CVE-2026-138227"
    publisher: "VulDB"
  - url: https://opencve.oovoom.com/cve/CVE-2026-138227
    title: "CVE-2026-138227"
    publisher: "OpenCVE"
  - url: https://github.com/jiangnandiyishenqin/D-link-R95A1
    title: "D-link-R95A1"
    publisher: "GitHub"
  - url: https://dlink.ca/products/d-link-be9500-tri-band-wi-fi-7-smart-router-r95
    title: "D-Link BE9500 Tri-Band Wi-Fi 7 Smart Router - R95"
    publisher: "D-Link"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138355
    title: "CVE-2026-138355 Detail"
    publisher: "National Vulnerability Database"
  - url: https://vuldb.com/vuln/445158
    title: "CVE-2026-138355"
    publisher: "VulDB"
---

The D-Link R95, a Wi-Fi 7 router for the home, carries four flaws that hand an attacker control of the device. Each one sits in the router's management service, and each lets a crafted request run operating-system commands on the router itself. No password is needed, the attack works over the network, and working exploit code is already public. There is no fixed firmware to install.

```gallery
columns: 1
wide: true
items:
  - file: "d-link-r95-router.jpg"
    alt: "The D-Link R95 router, a white Wi-Fi 7 router with sculpted wing-shaped sides"
    caption: "Image: D-Link"
```

```stats
wide: true
caption: "Figures from the NVD records published 29-30 November 2026"
items:
  - value: "4"
    label: "Command-injection flaws"
    note: "One firmware build"
    tone: red
  - value: "4"
    label: "Scored 10.0 of 10"
    note: "Highest possible CVSS"
    tone: red
  - value: "0"
    label: "Fixes available"
    note: "No patch at publication"
    tone: yellow
  - value: "1.04B04Beta"
    label: "Affected firmware"
    note: "D-Link R95"
    tone: neutral
```

## Four doors into the same service

All four flaws live in DHMAPI, the service behind the router's management interface, in the system file `/bin/ssi`. Each flaw takes a field that should hold an ordinary setting — a time zone, a device name, a server address, a username — and passes it to the operating system without checking it first. A value written as a command runs as one, with the router's own privileges.

```cards
columns: 2
wide: true
items:
  - title: "Time settings"
    icon: shield
    tone: red
    body: "CVE-2026-138227 — SetTimeSettings. A crafted time-zone value, sent through the TZLocation field, reaches the operating system as a command. CVSS 10.0."
  - title: "Quality of service"
    icon: shield
    tone: red
    body: "CVE-2026-138225 — SetQoSHostInfo. The Hostname field takes the same path: a device name written as a command runs as one. CVSS 10.0."
  - title: "Secure DNS"
    icon: shield
    tone: red
    body: "CVE-2026-138226 — SetSecureDNSSettings. The URI field for the secure DNS server is passed to the operating system unchecked. CVSS 10.0."
  - title: "PPPoE validation"
    icon: shield
    tone: red
    body: "CVE-2026-138355 — SetTriggerPPPoEValidate. A username written as a command runs as one, with no login needed. CVSS 10.0."
```

The fourth flaw, in the PPPoE validation step, got its own published record on 30 November: CVE-2026-138355, also scored 10.0. It takes the username supplied during PPPoE setup and hands it to the operating system unchecked, so a value written as a command runs as one. That completes the set: every one of the four flaws now has a published record, and every one scores the maximum.

## The proof is public

[A public repository](https://github.com/jiangnandiyishenqin/D-link-R95A1) holds a write-up for each flaw and a script that runs the attack in one step. That lowers the bar sharply: anyone who can reach a vulnerable router's management interface can try it, without an account on the device and without waiting for a patch window to close.

```callout
tone: red
title: "Do not expose the admin panel"
icon: warning
body: |
  The flaws need no login. Any R95 on firmware 1.04B04Beta whose management interface can be reached from the internet can be taken over with the public exploit code.
```

```timeline
title: "How the flaws surfaced"
items:
  - date: "4 Nov 2026"
    title: "Exploit code appears"
    body: "A public repository publishes a write-up for each flaw, plus a script that runs the attack in one step."
  - date: "29 Nov 2026"
    title: "Records published"
    tone: red
    body: "NVD publishes records for three of the flaws, each with a CVSS score of 10.0."
  - date: "30 Nov 2026"
    title: "Fourth record published"
    tone: red
    body: "NVD publishes the record for the last flaw, CVE-2026-138355, also scoring 10.0. All four flaws now have published records."
```

## What to do now

```steps
title: "What to do now"
items:
  - title: "Check the firmware version"
    body: "Open the router's admin panel and look at the firmware version. Version 1.04B04Beta carries all four flaws."
  - title: "Keep the admin panel off the internet"
    body: "Turn off remote management and remove any port forwarding that points at the router's web interface. That closes the remote path to the flaws."
  - title: "Watch for a D-Link update"
    body: "Check D-Link's support page for the R95 and install a new firmware version as soon as one appears."
  - title: "Consider replacing the router"
    body: "With no fix and public exploit code, a router that has to stay reachable is a risk. A model with patched firmware is the safer option."
```

## Questions readers are asking

```faq
items:
  - summary: "Do attackers need the router's password?"
    body: "No. The published records score the flaws as needing no privileges and no user interaction, and the public exploit code needs no login."
  - summary: "Does this affect other D-Link routers?"
    body: "The published records name only the R95 on firmware 1.04B04Beta. No other model is named in these records."
  - summary: "Can the flaws be worked around?"
    body: "Keeping the management interface off the internet blocks the remote attack, but the flaws stay in the firmware until D-Link ships a fix."
```
