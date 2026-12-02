---
title: "HPE patches two maximum-severity hard-coded credential flaws in Networking COP"
summary: "HPE's December 1 update for Networking Central On-Premises fixes 21 flaws, including two hard-coded credential bugs scored 10.0 that let strangers log in over SSH and take full admin control."
date: 2026-12-02T12:00:00Z
section: patch-notes
tags: [hpe, networking, vulnerabilities, patch]
layout: feature
accent: red
kicker: "Patch now"
points:
  - "Two hard-coded credential flaws scored 10.0 let an unauthenticated attacker log in over SSH and take full control."
  - "Two more critical flaws scored 9.9 let a low-privilege user run operating-system commands or seize admin rights."
  - "Version 2.5.8.13, released December 1, fixes all 21 flaws in the advisory."
cves:
  - id: CVE-2026-137285
    affects: "HPE Networking Central On-Premises (COP)"
    cvss: 10.0
  - id: CVE-2026-137286
    affects: "HPE Networking Central On-Premises (COP)"
    cvss: 10.0
  - id: CVE-2026-137287
    affects: "HPE Networking Central On-Premises (COP)"
    cvss: 9.9
  - id: CVE-2026-137288
    affects: "HPE Networking Central On-Premises (COP)"
    cvss: 9.9
affects:
  - name: "HPE Networking Central On-Premises (COP)"
image:
  file: "hpe-cop-hardcoded-credentials.png"
  alt: "Diagram showing hard-coded credentials leading from an SSH login to full admin control of HPE Networking COP"
  caption: "How the hard-coded credentials flaw leads to full admin control. Fixed in COP 2.5.8.13."
sources:
  - url: "https://support.hpe.com/hpesc/public/docDisplay?docId=hpesbnw05189en_us&docLocale=en_US"
    title: "HPE Networking Central On-Premises (COP) Multiple Vulnerabilities"
    publisher: "Hewlett Packard Enterprise"
  - url: "https://www.bleepingcomputer.com/news/security/hpe-warns-admins-of-networking-cop-hardcoded-credentials/"
    title: "HPE warns of hardcoded credentials in Networking COP platform"
    publisher: "BleepingComputer"
  - url: "https://securityonline.info/hpe-cop-2-5-8-13-central-on-premises-flaws/"
    title: "HPE COP 2.5.8.13 Central On-Premises flaws"
    publisher: "SecurityOnline"
related: [security]
---

Hewlett Packard Enterprise has shipped an urgent fix for its on-premises network management platform, after finding built-in login credentials that anyone on the network could use to walk in as an administrator. The December 1 advisory, [HPESBNW05189](https://support.hpe.com/hpesc/public/docDisplay?docId=hpesbnw05189en_us&docLocale=en_US), covers 21 flaws in Networking Central On-Premises, known as COP — and the two worst need no password at all.

```stats
wide: true
caption: "Figures from HPE advisory HPESBNW05189, published December 1, 2026"
items:
  - value: "21"
    label: "Flaws fixed"
    tone: red
  - value: "2"
    label: "Scored 10.0"
    note: "Hard-coded credentials"
    tone: red
  - value: "2"
    label: "Scored 9.9"
    note: "Admin takeover and command injection"
    tone: yellow
  - value: "2.5.8.13"
    label: "Fixed version"
    tone: green
```

## A login nobody was supposed to know

The worst pair, CVE-2026-137285 and CVE-2026-137286, both carry the top CVSS score of 10.0. Each comes down to credentials baked into the product itself. With CVE-2026-137285, a stranger with no account at all can sign in over SSH and end up with full administrative control of the system. With CVE-2026-137286, hard-coded credentials open the door to sensitive system data, which can be read or changed.

Both attacks are rated low complexity and need no interaction from any user, which is why HPE is pressing customers to patch even though it has seen no sign of the flaws being used in attacks. As of the advisory date, the company said it knew of no public discussion or exploit code for any of the flaws found in its own testing.

## Two more ways in for low-privilege users

The next two flaws need an attacker to hold a low-privilege account first — but from there the damage is nearly as bad. CVE-2026-137287, scored 9.9, lets such a user climb to administrator through the platform's API layer. CVE-2026-137288, also 9.9, lets a low-privilege user inject operating-system commands. The remaining 17 flaws in the advisory were not given individual scores in the public summary.

```chart
type: hbar
title: "The four most severe flaws, by CVSS 3.1 score"
unit: "CVSS score"
source: "NVD"
labels: ["CVE-2026-137285", "CVE-2026-137286", "CVE-2026-137287", "CVE-2026-137288"]
series:
  - name: "CVSS 3.1 score"
    values: [10.0, 10.0, 9.9, 9.9]
```

## Who needs to act

COP is the version of HPE's network management platform that runs inside an organisation's own data centre, rather than in the cloud. It appeals to places that cannot use cloud management — for compliance, security or data-sovereignty reasons — and to sites with limited or no internet access, including air-gapped environments. It manages campus switches, Wi-Fi and gateways, so a compromised COP box can be a foothold into the whole network.

Every COP release from 2.5.8.0 through 2.5.8.12 is affected. The fix is version 2.5.8.13, released December 1, which HPE's own release notes describe as the upgrade to install using the command-line interface.

## What to do now

```steps
title: "Patch COP 2.5.8.13"
items:
  - title: "Upgrade to 2.5.8.13"
    body: "Install the fixed release using the command-line interface, as HPE's release notes describe. It closes all 21 flaws in the advisory."
  - title: "Lock down management access until then"
    body: "Keep the command-line and web management interfaces on a dedicated layer 2 segment or VLAN, or behind firewall rules at layer 3 and above, with logging of user activity switched on."
  - title: "Check who has logged in"
    body: "Review SSH and web login records for accounts or sessions that should not be there, and rotate any credentials that may have been exposed."
```

```callout
tone: red
title: "Do not wait for signs of attacks"
body: |
  HPE found no evidence of exploitation, but these flaws are simple to use and need no victim to click anything. Patching is the fix; restricting the management interfaces only buys time.
```
