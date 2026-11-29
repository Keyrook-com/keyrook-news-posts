---
title: "Tenda AC10U router carries three flaws scored 10.0 — no fix, so replace it"
summary: "Three flaws in the Tenda AC10U router, disclosed 27 November, all score the maximum 10.0 and let attackers run commands or open Telnet without logging in — and Tenda has released no fix, so owners should replace the router."
date: 2026-11-29T00:15:00Z
section: patch-notes
tags: [routers, tenda, wi-fi]
layout: standard
accent: red
kicker: "No fix"
points:
  - "Three flaws in the Tenda AC10U router all score the maximum 10.0: two let an unauthenticated attacker run operating-system commands, and one opens Telnet without any login."
  - "Working exploit code is already public, and the flaws can be triggered remotely over the network."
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
affects:
  - name: "Tenda"
image:
  file: "tenda-ac10u-flaws.png"
  alt: "The three flaws in the Tenda AC10U router, all scored 10.0: two command-injection flaws and one missing-authentication flaw"
  caption: "The three flaws, all scored 10.0, with no fix released"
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
---

Three flaws in the Tenda AC10U home router all score the maximum 10.0 — and none of them needs a login. Two let anyone on the network run operating-system commands on the router; the third opens its Telnet service without asking for credentials at all. Working exploit code is already public, and Tenda has released no fix.

```cards
columns: 3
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
```

## What an attacker can do

The two command-injection flaws sit in the router's ATE Service, a component of the web server that handles network-interface settings. Because the `ate_ifconfig_set` function passes user-supplied input to system commands without proper checks, an attacker can append shell operators to a request and run arbitrary commands on the device — with the web server's privileges, which on routers of this kind typically means root.

The Telnet flaw is simpler and just as bad: the `TendaTelnet` endpoint on the web interface does not check for authentication at all, so anyone who can reach it can open a Telnet session.

Once inside, an attacker owns the box at the edge of the home network. That means changing DNS settings to redirect traffic, watching unencrypted traffic that passes through, opening the network to further attacks — and, as with other compromised routers, recruiting the device into a botnet. The exploit code for all three flaws is published on GitHub, so automated scanning for exposed AC10U routers is only a matter of time.

## No fix — the same posture as the RX3

This is the second Tenda router in three days with critical flaws and no patch: the RX3, covered on 26 November, had four critical flaws and still no fix. The AC10U is a widely sold budget AC1200 model, and some units may already be past their support life — which makes a patch less likely, not more.

```callout
tone: red
title: "Do not wait for a patch"
icon: warning
body: |
  Tenda has not announced a fix for any of the three flaws, and no firmware update addresses them. Waiting leaves the router exposed to anyone who finds it, and the public exploit code means finding it is easy.
```

## What to do now

```steps
title: "What to do now"
items:
  - title: "Check whether the router is an AC10U"
    body: "The model name is printed on the label underneath the router. If it is an AC10U running firmware 15.03.06.48 or 15.03.06.48_multi_TDE01, it is affected."
  - title: "Take it off the internet or replace it"
    body: "The only safe move is to replace the router. If a replacement cannot happen today, disconnect it from the internet and use another router in the meantime."
  - title: "If it must stay, lock it to the local network"
    body: "Turn off remote management and never expose the router's web interface to the internet. Restrict admin access to trusted devices on the local network only."
  - title: "Change the admin password"
    body: "If the router has been reachable from the internet, assume it may have been probed. Change the admin password and check the DNS and port-forwarding settings for changes that were not made by the household."
```

Tenda has not responded to the disclosures, and there is no indication a fix is coming. Owners of the AC10U should treat the router as compromised-by-design and plan its replacement.
