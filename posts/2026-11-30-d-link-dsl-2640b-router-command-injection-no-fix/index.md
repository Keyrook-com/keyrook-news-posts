---
title: "D-Link DSL-2640B router has four critical flaws and no fix"
summary: "Four command-injection flaws in the D-Link DSL-2640B router on firmware 3.0.6.0.41 let an attacker run commands without logging in. Three score 10.0, and no patch exists yet (29 Nov 2026)."
date: 2026-11-30T00:20:00Z
section: patch-notes
tags: [d-link, routers, vulnerabilities]
layout: feature
accent: red
kicker: "No patch yet"
cover: false
pointsTitle: "In short"
points:
  - "Four flaws in the DSL-2640B management interface let an attacker run operating-system commands on the router."
  - "No login is needed, and working exploit code is public."
  - "There is no fixed firmware yet: keep the admin panel off the internet and plan a replacement."
cves:
  - id: CVE-2026-138287
    affects: "D-Link DSL-2640B, firmware 3.0.6.0.41"
    cvss: 10.0
  - id: CVE-2026-138288
    affects: "D-Link DSL-2640B, firmware 3.0.6.0.41"
    cvss: 10.0
  - id: CVE-2026-138289
    affects: "D-Link DSL-2640B, firmware 3.0.6.0.41"
    cvss: 9.9
  - id: CVE-2026-138290
    affects: "D-Link DSL-2640B, firmware 3.0.6.0.41"
    cvss: 10.0
affects:
  - name: "D-Link DSL-2640B"
image:
  file: "d-link-dsl-2640b-router.png"
  alt: "The D-Link DSL-2640B, a black wireless ADSL router with a single antenna and a row of green status lights"
  caption: "Image: D-Link"
sources:
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138287
    title: "CVE-2026-138287 Detail"
    publisher: "National Vulnerability Database"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138288
    title: "CVE-2026-138288 Detail"
    publisher: "National Vulnerability Database"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138289
    title: "CVE-2026-138289 Detail"
    publisher: "National Vulnerability Database"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138290
    title: "CVE-2026-138290 Detail"
    publisher: "National Vulnerability Database"
  - url: https://github.com/dujiaode/DSL2640B
    title: "DSL2640B"
    publisher: "GitHub"
  - url: https://www.dlink.com/uk/en/products/dsl-2640b-adsl-2-wireless-g-router-with-4-port-10-100-switch
    title: "DSL-2640B ADSL 2+ Wireless G Router with 4-Port 10/100 Switch"
    publisher: "D-Link"
---

The D-Link DSL-2640B, an older wireless ADSL modem router still in use in homes and small offices, carries four flaws that hand an attacker control of the device. Each one sits in the router's web management interface, and each lets a crafted request run operating-system commands on the router itself. No password is needed, the attack works over the network, and working exploit code is already public. There is no fixed firmware to install.

![The D-Link DSL-2640B, a black wireless ADSL router with a single antenna and a row of green status lights](d-link-dsl-2640b-router.png "Image: D-Link")

```stats
wide: true
caption: "Figures from the NVD records published 29 November 2026"
items:
  - value: "4"
    label: "Command-injection flaws"
    note: "One firmware build"
    tone: red
  - value: "3"
    label: "Scored 10.0 of 10"
    note: "Highest possible CVSS"
    tone: red
  - value: "0"
    label: "Fixes available"
    note: "No patch at publication"
    tone: yellow
  - value: "3.0.6.0.41"
    label: "Affected firmware"
    note: "D-Link DSL-2640B"
    tone: neutral
```

## Four doors into the same box

All four flaws follow the same pattern. A management page takes a setting that should hold an ordinary value — a port-mapping name, a WAN interface name, a DMZ host address, a filter address — and passes it to the operating system without checking it first. A value written as a command runs as one, with the router's own privileges. The NVD records, published on 29 November 2026 between 17:15 and 18:17 UTC, score three of the flaws at the maximum 10.0 and the fourth at 9.9.

```cards
columns: 2
wide: true
items:
  - title: "Port mapping"
    icon: shield
    tone: red
    body: "CVE-2026-138287 — The port-mapping page, portmapcfg.cmd, passes the pmapCfgName value to the operating system unchecked. CVSS 10.0."
  - title: "WAN settings"
    icon: shield
    tone: red
    body: "CVE-2026-138288 — The WAN settings page, wancfg.cmd, passes the ifname value to the operating system unchecked. CVSS 10.0."
  - title: "DMZ host"
    icon: shield
    tone: red
    body: "CVE-2026-138289 — The DMZ host handler passes the address value to the operating system unchecked. CVSS 9.9."
  - title: "IP filter"
    icon: shield
    tone: red
    body: "CVE-2026-138290 — The IP filter functions scoutflt and scinflt pass the srcAddr value to the operating system unchecked. CVSS 10.0."
```

```chart
type: hbar
title: "Severity of the four flaws"
unit: "CVSS 3.1"
source: "NVD records published 29 November 2026"
labels: [Port mapping, WAN config, DMZ host, IP filter]
series:
  - name: "CVSS 3.1 score"
    values: [10.0, 10.0, 9.9, 10.0]
```

## The proof is public

[A public repository](https://github.com/dujiaode/DSL2640B) holds a write-up for each flaw and a script that runs the attack in one step. That lowers the bar sharply: anyone who can reach a vulnerable router's management interface can try it, without an account on the device and without waiting for a patch window to close.

```callout
tone: red
title: "Do not expose the admin panel"
icon: warning
body: |
  The flaws need no login. Any DSL-2640B on firmware 3.0.6.0.41 whose management interface can be reached from the internet can be taken over with the public exploit code.
```

## What to do now

```steps
title: "What to do now"
items:
  - title: "Check the firmware version"
    body: "Open the router's admin panel and look at the firmware version. Version 3.0.6.0.41 carries all four flaws."
  - title: "Keep the admin panel off the internet"
    body: "Turn off remote management and remove any port forwarding that points at the router's web interface. That closes the remote path to the flaws."
  - title: "Watch for a D-Link update"
    body: "Check the [D-Link product page](https://www.dlink.com/uk/en/products/dsl-2640b-adsl-2-wireless-g-router-with-4-port-10-100-switch) for the DSL-2640B and install a new firmware version as soon as one appears."
  - title: "Consider replacing the router"
    body: "With no fix and public exploit code, a router that has to stay reachable is a risk. A model with patched firmware is the safer option."
```

## Questions readers are asking

```faq
items:
  - summary: "Do attackers need the router's password?"
    body: "No. The published records score the flaws as needing no privileges and no user interaction, and the public exploit code needs no login."
  - summary: "Does this affect other D-Link routers?"
    body: "The published records name only the DSL-2640B on firmware 3.0.6.0.41. No other model is named in these records."
  - summary: "Can the flaws be worked around?"
    body: "Keeping the management interface off the internet blocks the remote attack, but the flaws stay in the firmware until D-Link ships a fix."
```
