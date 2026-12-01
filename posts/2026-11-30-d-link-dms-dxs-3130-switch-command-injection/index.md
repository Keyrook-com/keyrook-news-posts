---
title: "D-Link DMS-3130 and DXS-3130 switches hit by three command injection flaws"
summary: "Three remote command injection flaws, scored up to 9.9, affect D-Link DMS-3130 and DXS-3130 switches on firmware 1.20.P006. No fix is available yet, and exploits are public."
date: 2026-11-30T06:10:00Z
updated: "2026-12-01T18:00:00Z"
section: patch-notes
tags: [d-link, switches, command-injection, firmware]
layout: standard
accent: red
kicker: "Critical"
pointsTitle: "In short"
points:
  - "Three flaws let a remote attacker run operating system commands on D-Link DMS-3130 and DXS-3130 switches."
  - "Two of the three score 9.9 out of 10; the third scores 9.1. All affect firmware 1.20.P006."
  - "Exploit code is public, and D-Link has not released a fix yet."
  - "Keep the management interface off the internet and limit it to a trusted admin network."
cves:
  - id: CVE-2026-138356
    affects: "D-Link DMS-3130 and DXS-3130, firmware 1.20.P006"
    cvss: 9.1
  - id: CVE-2026-138357
    affects: "D-Link DMS-3130 and DXS-3130, firmware 1.20.P006"
    cvss: 9.9
  - id: CVE-2026-138358
    affects: "D-Link DMS-3130 and DXS-3130, firmware 1.20.P006"
    cvss: 9.9
affects:
  - { name: "D-Link DMS-3130" }
  - { name: "D-Link DXS-3130" }
image:
  file: "dms-3130.png"
  alt: "Front view of a D-Link DMS-3130 series managed switch"
  caption: "Image: D-Link"
sources:
  - url: https://nvd.nist.gov/vuln/detail/cve-2026-138356
    title: "CVE-2026-138356 Detail"
    publisher: "NVD"
  - url: https://nvd.nist.gov/vuln/detail/cve-2026-138357
    title: "CVE-2026-138357 Detail"
    publisher: "NVD"
  - url: https://nvd.nist.gov/vuln/detail/cve-2026-138358
    title: "CVE-2026-138358 Detail"
    publisher: "NVD"
  - url: https://vuldb.com/vuln/445159
    title: "CVE-2026-138356 D-Link DMS-3130/DXS-3130 369_copyfile.lua os command injection"
    publisher: "VulDB"
  - url: https://github.com/jiangnandiyishenqin/D-link-DMS_DXS-3130
    title: "D-link-DMS_DXS-3130"
    publisher: "GitHub"
---

Three flaws in the web management interface of two D-Link business switches let an attacker run commands on the device itself. The flaws were disclosed by VulDB on 29 November, and the US National Vulnerability Database published the CVE records on 30 November at 02:17 UTC. Working exploit code is already public. D-Link has not shipped a fix.

The affected models are the DMS-3130 and the DXS-3130, both 30-port managed switches sold for offices and larger networks, running firmware 1.20.P006. Each flaw sits in a different part of the web interface, but the pattern is the same: a value typed into a form field is handed to the switch's operating system as part of a shell command, without being cleaned up first. An attacker who can reach the management pages and log in can smuggle extra commands inside that value and have the switch run them.

That matters because a switch sits at the heart of a network. Commands running on it can change its settings, watch traffic passing through, or open a path deeper into the network.

## The three flaws

```chart
type: hbar
title: "Severity of the three flaws (CVSS 3.1)"
unit: score
source: "NVD"
labels: [CVE-2026-138356, CVE-2026-138357, CVE-2026-138358]
series:
  - name: CVSS 3.1 score
    values: [9.1, 9.9, 9.9]
```

```cards
columns: 3
items:
  - title: "CVE-2026-138356"
    icon: shield
    tone: red
    body: "The file copy page takes a file path from the `http_src_file` field and passes it to the system shell. Needs a high-privilege admin login. Scored 9.1."
  - title: "CVE-2026-138357"
    icon: shield
    tone: red
    body: "The SSL certificate import page takes a file name from the `file_name` field and passes it to the system shell. Needs only a low-privilege login. Scored 9.9."
  - title: "CVE-2026-138358"
    icon: shield
    tone: red
    body: "The Nuclias Manager profile import takes a file name from the `nuclias_manager_profile_src_file_name` field and passes it to the system shell. Needs only a low-privilege login. Scored 9.9."
```

The first flaw, [CVE-2026-138356](https://nvd.nist.gov/vuln/detail/cve-2026-138356), lives in the copy-file handler, `369_copyfile.lua`. It needs a high-privilege account, which limits who can use it, but it still scores 9.1 out of 10.

The other two are worse. [CVE-2026-138357](https://nvd.nist.gov/vuln/detail/cve-2026-138357) sits in the SSL certificate import page, `898_ssl_global.lua`, and [CVE-2026-138358](https://nvd.nist.gov/vuln/detail/cve-2026-138358) sits in the Nuclias Manager profile import, `464_Nuclias_Manager_Settings.lua`. Both need only a low-privilege login, and both score 9.9. A limited account that was meant to look but not change much becomes a route to full control of the switch.

All three are classed as operating system command injection (CWE-78), and all three can be reached remotely over the network. The public exploit code, published alongside the [VulDB disclosure](https://vuldb.com/vuln/445159), is collected in a [GitHub repository](https://github.com/jiangnandiyishenqin/D-link-DMS_DXS-3130).

## How it unfolded

```timeline
title: "Disclosure timeline"
items:
  - date: "29 Nov 2026"
    title: "VulDB discloses the flaws"
    body: "VulDB publishes entries for all three flaws and the exploit code is made public."
  - date: "30 Nov 2026"
    title: "NVD publishes the CVE records"
    body: "The three CVE records go live at 02:17 UTC, with scores of 9.1, 9.9 and 9.9."
  - date: "30 Nov 2026"
    title: "No fix yet"
    tone: red
    body: "D-Link has not released fixed firmware for the DMS-3130 or the DXS-3130."
```

## What to do now

```callout
tone: red
title: "No patch yet"
icon: warning
body: |
  There is no fixed firmware to install, so the main defence until D-Link ships one is to shrink who can reach the management interface at all.
```

```steps
title: "Protect DMS-3130 and DXS-3130 switches"
items:
  - title: "Find the affected switches"
    body: "Check whether any DMS-3130 or DXS-3130 on the network runs firmware 1.20.P006."
  - title: "Take management off the open network"
    body: "Put the management interface on a separate admin VLAN and allow it only from trusted admin machines."
  - title: "Check for internet exposure"
    body: "Make sure the switches are not reachable from the internet. A switch that answers on a public address is an open target while exploits are public."
  - title: "Review admin accounts"
    body: "Remove accounts that are unused or shared, and change any weak passwords — two of the flaws need only a low-privilege login."
  - title: "Watch for the fix"
    body: "Check [D-Link's product page](https://www.dlink.com/in/en/products/dms-3130-30ps-30-port-layer-3-stackable-multi-gigabit-managed-poe-switch) for a firmware update and install it as soon as it lands."
```
