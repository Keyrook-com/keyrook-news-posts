---
title: "Tenda AC10U router carries four flaws — no fix, so replace it"
summary: "A fourth flaw has surfaced in the Tenda AC10U router, an out-of-bounds write scored 7.5 in firmware 1.18.6, joining three flaws scored 10.0 disclosed 27 November. Exploit code is public for all four, and Tenda has released no fix."
date: 2026-11-29T00:15:00Z
updated: 2026-11-29T12:12:00Z
section: patch-notes
tags: [routers, tenda, wi-fi]
layout: standard
accent: red
kicker: "No fix"
points:
  - "Four flaws in the Tenda AC10U router: three score the maximum 10.0 and let an unauthenticated attacker run operating-system commands or open Telnet, and a fourth, scored 7.5, can crash the router."
  - "The new flaw sits in the `readUsb` function of the ATE Service and affects firmware 1.18.6 — a different firmware line from the 15.03.06.48 builds hit by the first three flaws."
  - "Working exploit code is already public for all four flaws, and the flaws can be triggered remotely over the network."
  - "Tenda has released no fix, so the only safe move is to take the router off the internet or replace it."
cves:
  - id: CVE-2026-138082
    affects: "Tenda AC10U, firmware 15.03.06.48_multi_TDE01"
    cvss: 10.0
  - id: CVE-2026-138090
    affects: "Tenda AC10U, firmware 15.03.06.48"
    cvss: 10.0
  - id: CVE-2026-138091
    affects: "Tenda AC10U, firmware 15.03.06.48"
    cvss: 10.0
  - id: CVE-2026-138099
    affects: "Tenda AC10U, firmware 1.18.6"
    cvss: 7.5
affects:
  - name: "Tenda"
image:
  file: "tenda-ac10u-flaws.png"
  alt: "The four flaws in the Tenda AC10U router: three scored 10.0 and one scored 7.5"
  caption: "The four flaws — three scored 10.0 and one scored 7.5 — with no fix released"
sources:
  - url: https://vuldb.com/cve/CVE-2026-138082
    title: "CVE-2026-138082 in AC10U"
    publisher: "VulDB"
  - url: https://vuldb.com/cve/CVE-2026-138090
    title: "CVE-2026-138090 in AC10U"
    publisher: "VulDB"
  - url: https://vuldb.com/cve/CVE-2026-138091
    title: "CVE-2026-138091 in AC10U"
    publisher: "VulDB"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138082
    title: "CVE-2026-138082 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://vuldb.com/cve/CVE-2026-138099
    title: "CVE-2026-138099 in AC10U"
    publisher: "VulDB"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138099
    title: "CVE-2026-138099 Detail"
    publisher: "NIST National Vulnerability Database"
---

Four flaws in the Tenda AC10U home router now stand on the record — three score the maximum 10.0, and a fourth, published on 29 November, scores 7.5. The first three need no login: two let anyone on the network run operating-system commands on the router, and the third opens its Telnet service without asking for credentials at all. The new flaw is different in kind: it can crash the router outright. Working exploit code is already public for all four, and Tenda has released no fix.

```cards
columns: 2
wide: true
items:
  - title: "CVE-2026-138082 — 10.0"
    icon: warning
    tone: red
    body: "OS command injection in the `ate_ifconfig_set` function of the router's web server, in the ATE Service. Firmware 15.03.06.48_multi_TDE01. Triggered remotely, no login needed."
  - title: "CVE-2026-138090 — 10.0"
    icon: warning
    tone: red
    body: "OS command injection in the same `ate_ifconfig_set` function, in firmware 15.03.06.48. Triggered remotely, no login needed."
  - title: "CVE-2026-138091 — 10.0"
    icon: lock
    tone: red
    body: "Missing authentication in `TendaTelnet`, the router's Telnet service on the web interface. Anyone who can reach it gets in without credentials."
  - title: "CVE-2026-138099 — 7.5"
    icon: warning
    tone: red
    body: "Out-of-bounds write in the `readUsb` function of the ATE Service, in firmware 1.18.6 — a different firmware line from the first three flaws. Triggered remotely, no login needed; it can crash the router."
```

## A fourth flaw, on different firmware

The newest flaw, CVE-2026-138099, sits in the same ATE Service as the two command-injection flaws, but in a different function and on a different firmware line. The `readUsb` function mishandles input in a way that writes past the end of a memory buffer — an out-of-bounds write, tracked as CWE-787. The first three flaws hit the 15.03.06.48 builds; this one hits firmware 1.18.6. Owners cannot assume a router is safe just because it runs a different firmware version from the one named in the first disclosure: both lines carry flaws, and both need the same response.

It scores 7.5, lower than the first three, because its impact is narrower: the rating records no loss of confidentiality or integrity, only availability — a successful attack can knock the router offline. It still needs no login, it can still be triggered remotely, and proof-of-concept code for it is already public, so an exposed router can be crashed by anyone who finds it.

## What an attacker can do

The two command-injection flaws sit in the router's ATE Service, a component of the web server that handles network-interface settings. Because the `ate_ifconfig_set` function passes user-supplied input to system commands without proper checks, an attacker can append shell operators to a request and run arbitrary commands on the device — with the web server's privileges, which on routers of this kind typically means root.

The Telnet flaw is simpler and just as bad: the `TendaTelnet` endpoint on the web interface does not check for authentication at all, so anyone who can reach it can open a Telnet session.

The fourth flaw works differently: instead of handing over control, it can crash the router. A successful attack against firmware 1.18.6 knocks the device offline until it is restarted, cutting the household's internet — and, repeated, keeping it down.

Once inside, an attacker owns the box at the edge of the home network. That means changing DNS settings to redirect traffic, watching unencrypted traffic that passes through, opening the network to further attacks — and, as with other compromised routers, recruiting the device into a botnet. The exploit code for all four flaws is published on GitHub, so automated scanning for exposed AC10U routers is only a matter of time.

## No fix — the same posture as the RX3

This is the second Tenda router in three days with critical flaws and no patch: the RX3, covered on 26 November, had four critical flaws and still no fix. The AC10U is a widely sold budget AC1200 model, and some units may already be past their support life — which makes a patch less likely, not more.

```callout
tone: red
title: "Do not wait for a patch"
icon: warning
body: |
  Tenda has not announced a fix for any of the four flaws, and no firmware update addresses them. Waiting leaves the router exposed to anyone who finds it, and the public exploit code means finding it is easy.
```

## What to do now

```steps
title: "What to do now"
items:
  - title: "Check whether the router is an AC10U"
    body: "The model name is printed on the label underneath the router. If it is an AC10U running firmware 15.03.06.48, 15.03.06.48_multi_TDE01 or 1.18.6, it is affected."
  - title: "Take it off the internet or replace it"
    body: "The only safe move is to replace the router. If a replacement cannot happen today, disconnect it from the internet and use another router in the meantime."
  - title: "If it must stay, lock it to the local network"
    body: "Turn off remote management and never expose the router's web interface to the internet. Restrict admin access to trusted devices on the local network only."
  - title: "Change the admin password"
    body: "If the router has been reachable from the internet, assume it may have been probed. Change the admin password and check the DNS and port-forwarding settings for changes that were not made by the household."
```

Tenda has not responded to the disclosures, and there is no indication a fix is coming. Owners of the AC10U should treat the router as compromised-by-design and plan its replacement.
