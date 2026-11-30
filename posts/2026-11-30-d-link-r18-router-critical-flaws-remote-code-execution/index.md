---
title: "D-Link R18 has four critical flaws and no fix yet"
summary: "Four flaws scoring 10.0 in the D-Link R18 router on firmware 1.20.B01 let an attacker run code without logging in. Public exploit code exists, and no patch is available (30 Nov 2026)."
date: 2026-11-30T06:10:00Z
section: patch-notes
tags: [d-link, routers, vulnerabilities]
layout: feature
accent: red
kicker: "No patch yet"
cover: false
pointsTitle: "In short"
points:
  - "Four flaws in the R18 web server let an attacker run code on the router without logging in."
  - "All four score 10.0, the highest possible severity, and working exploit code is public."
  - "There is no fixed firmware yet: keep the admin panel off the internet and plan a replacement."
cves:
  - id: CVE-2026-138361
    affects: "D-Link R18 A1, firmware 1.20.B01"
    cvss: 10.0
  - id: CVE-2026-138362
    affects: "D-Link R18 A1, firmware 1.20.B01"
    cvss: 10.0
  - id: CVE-2026-138365
    affects: "D-Link R18 A1, firmware 1.20.B01"
    cvss: 10.0
  - id: CVE-2026-138366
    affects: "D-Link R18 A1, firmware 1.20.B01"
    cvss: 10.0
  - id: CVE-2026-138367
    affects: "D-Link R18 A1, firmware 1.20.B01"
    cvss: 5.3
affects:
  - name: "D-Link R18"
    logo: dlink
image:
  file: "d-link-r18-router.png"
  alt: "The D-Link R18 router, a white Wi-Fi 6 router with four external antennas"
  caption: "Image: D-Link"
sources:
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138361
    title: "CVE-2026-138361 Detail"
    publisher: "National Vulnerability Database"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138362
    title: "CVE-2026-138362 Detail"
    publisher: "National Vulnerability Database"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138365
    title: "CVE-2026-138365 Detail"
    publisher: "National Vulnerability Database"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138366
    title: "CVE-2026-138366 Detail"
    publisher: "National Vulnerability Database"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138367
    title: "CVE-2026-138367 Detail"
    publisher: "National Vulnerability Database"
  - url: https://vuldb.com/vuln/445164
    title: "CVE-2026-138361 D-Link R18 DHMAPI httpd is_session_valid stack-based overflow"
    publisher: "VulDB"
  - url: https://github.com/jiangnandiyishenqin/D-link-R18A1
    title: "D-link-R18A1"
    publisher: "GitHub"
  - url: https://github.com/FoundTL/D-LINK-R18A1-FW120B01-
    title: "D-LINK-R18A1-FW120B01-"
    publisher: "GitHub"
  - url: https://www.dlink.com/en/products/r18-eagle-pro-ai-ax1800-smart-router
    title: "R18 AX1800 Smart Router"
    publisher: "D-Link"
---

The D-Link R18, a Wi-Fi 6 router for the home, carries four flaws that let an attacker take over the device from the network without signing in. Each one overflows a buffer in the router's web server, the part that serves its admin pages, and each can be triggered by a crafted request sent over the network. Working exploit code for the flaws is already public. A fifth, smaller flaw sits in the same code. There is no fixed firmware to install.

![The D-Link R18 router, a white Wi-Fi 6 router with four external antennas](d-link-r18-router.png "Image: D-Link")

```stats
wide: true
caption: "Figures from the NVD records published 30 November 2026"
items:
  - value: "4"
    label: "Critical flaws"
    note: "All scoring 10.0"
    tone: red
  - value: "5"
    label: "Flaws in total"
    note: "Including one medium flaw"
  - value: "0"
    label: "Fixed firmware"
    note: "No patch exists yet"
    tone: yellow
```

```chart
type: hbar
title: "Severity of each flaw (CVSS v3.1)"
source: "NVD records, 30 November 2026"
labels: ["138361", "138362", "138365", "138366", "138367"]
series:
  - name: "CVSS v3.1 score"
    values: [10.0, 10.0, 10.0, 10.0, 5.3]
```

## The four critical flaws

All four affect the R18 A1 running firmware 1.20.B01, and all four are stack-based buffer overflows — the router writes more data than a memory buffer can hold, which an attacker can steer into running their own code. None of them needs a username or password, and all of them can be reached remotely. The national database scores each one 10.0 under CVSS 3.1 and 9.3 under CVSS 4.0.

```cards
columns: 2
wide: true
items:
  - title: "CVE-2026-138361"
    icon: shield
    tone: red
    body: "The session check in the router's web server mishandles the API-AUTH value sent with a request, overflowing a stack buffer."
  - title: "CVE-2026-138362"
    icon: shield
    tone: red
    body: "The GetDeviceSettings handler in the web server has the same kind of overflow, reachable with a crafted request."
  - title: "CVE-2026-138365"
    icon: shield
    tone: red
    body: "A second overflow in the same session check, in the web server binary, again triggered remotely without logging in."
  - title: "CVE-2026-138366"
    icon: shield
    tone: red
    body: "The GetDeviceSettings_put handler overflows when it processes the Target value in a request."
```

## A fifth flaw in the same code

A further record covers the same session check, but a different weakness: the router does not verify a cryptographic signature properly. That flaw, [CVE-2026-138367](https://nvd.nist.gov/vuln/detail/CVE-2026-138367), scores 5.3 under CVSS 3.1 (5.5 under CVSS 4.0). It is also reachable remotely, and exploit code for it is public too. On its own it is less severe than the four overflows, but it sits in the same part of the code an attacker is already probing.

```callout
tone: red
title: "No login needed"
icon: warning
body: |
  Every one of these flaws can be triggered by someone who can reach the router's web interface, with no account on the device. That is what makes an exposed admin panel dangerous here: the router cannot tell a legitimate request from an attack until it is too late.
```

## How the disclosure unfolded

```timeline
title: "From disclosure to public records"
items:
  - date: "29 Nov 2026"
    title: "VulDB publishes the disclosure"
    body: "The flaws are disclosed with proof-of-concept exploit code shared in public repositories."
  - date: "30 Nov 2026, 03:17 UTC"
    title: "First NVD records appear"
    body: "The national database publishes records for CVE-2026-138361 and CVE-2026-138362."
  - date: "30 Nov 2026, 04:17 UTC"
    title: "Remaining records appear"
    body: "Records for CVE-2026-138365, CVE-2026-138366 and CVE-2026-138367 follow an hour later."
```

## What to do if you own an R18

There is no firmware update that closes these flaws, so the fix for now is to shrink what an attacker can reach — and to plan for a replacement.

```steps
title: "Protect an R18 until a patch ships"
items:
  - title: "Take the admin panel off the internet"
    body: "Turn off remote management in the router settings, so the web interface only answers on your home network."
  - title: "Block admin access from outside"
    body: "If your setup allows it, put the router behind a firewall and allow admin traffic only from devices you trust."
  - title: "Plan a replacement"
    body: "With four top-severity flaws and no patch, replacing the router is the only sure fix if a new firmware version does not appear."
  - title: "Watch for a patch"
    body: "Check D-Link's support page for the R18 regularly, and install new firmware the moment it appears."
```

```faq
items:
  - summary: "Which models are affected?"
    body: "The records name the R18 A1 on firmware 1.20.B01. Other models and firmware builds are not named in these records."
  - summary: "Is there a workaround that fully fixes it?"
    body: "No. Network controls reduce the risk, but only a patched firmware version, or a different router, closes the flaws."
  - summary: "Where did the details come from?"
    body: "VulDB disclosed the flaws on 29 November 2026, and the national database published records for all five CVEs on 30 November. Exploit code is shared in two public repositories."
```
