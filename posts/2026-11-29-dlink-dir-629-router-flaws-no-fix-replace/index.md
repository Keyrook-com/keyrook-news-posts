---
title: "D-Link DIR-629 has three flaws, two scoring 9.9 — and no fix is coming"
summary: "Three flaws in D-Link's DIR-629 router, published 29 November 2026, score up to 9.9 — and the router reached end of life in 2016, so no fix is coming. Owners should replace it."
date: 2026-11-29T09:00:00Z
section: patch-notes
tags: [routers, d-link, vulnerabilities]
layout: standard
accent: red
kicker: "No fix — replace it"
toc: true
points:
  - "CVE-2026-138199 and CVE-2026-138201 both score 9.9 under CVSS 3.1; CVE-2026-138200 scores 7.3."
  - "The two 9.9 flaws need a low-privilege login first. Only the 7.3 flaw works with no login at all."
  - "Working demonstration code for all three flaws is public."
  - "D-Link ended support for the DIR-629 in August 2016, so no patch is coming — replacing the router is the fix."
cves:
  - id: CVE-2026-138199
    affects: "D-Link DIR-629"
    cvss: 9.9
  - id: CVE-2026-138200
    affects: "D-Link DIR-629"
    cvss: 7.3
  - id: CVE-2026-138201
    affects: "D-Link DIR-629"
    cvss: 9.9
affects:
  - { name: "D-Link DIR-629" }
image:
  file: "dir-629-flaws.png"
  alt: "Diagram of the three flaws in the D-Link DIR-629 router, with CVSS scores 9.9, 9.9 and 7.3, and a note that no fix is coming"
sources:
  - url: https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-138199
    title: "CVE-2026-138199"
    publisher: "National Vulnerability Database"
  - url: https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-138200
    title: "CVE-2026-138200"
    publisher: "National Vulnerability Database"
  - url: https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-138201
    title: "CVE-2026-138201"
    publisher: "National Vulnerability Database"
  - url: https://www.cve.org/CVERecord?id=CVE-2026-138199
    title: "CVE-2026-138199"
    publisher: "CVE Program"
  - url: https://www.cve.org/CVERecord?id=CVE-2026-138200
    title: "CVE-2026-138200"
    publisher: "CVE Program"
  - url: https://www.cve.org/CVERecord?id=CVE-2026-138201
    title: "CVE-2026-138201"
    publisher: "CVE Program"
  - url: https://vuldb.com/cve/CVE-2026-138199
    title: "CVE-2026-138199"
    publisher: "VulDB"
  - url: https://vuldb.com/cve/CVE-2026-138200
    title: "CVE-2026-138200"
    publisher: "VulDB"
  - url: https://vuldb.com/cve/CVE-2026-138201
    title: "CVE-2026-138201"
    publisher: "VulDB"
  - url: https://supportannouncement.us.dlink.com/security/publication.aspx?name=SAP10491
    title: "CVE-2024-42813: Legacy Access Points and Routers: End-of-Life (EoL) / End-of-Service (EoS): Vulnerability Report"
    publisher: "D-Link Technical Support"
  - url: https://gist.github.com/H3rmesk1t/145154c032b4f057e9b804d3a83492c3
    title: "D-Link DIR-629 CVE-2026-138199 proof of concept"
    publisher: "GitHub Gist"
  - url: https://gist.github.com/H3rmesk1t/1cc3599c460ef9dfc794716d2b05731f
    title: "D-Link DIR-629 CVE-2026-138200 proof of concept"
    publisher: "GitHub Gist"
  - url: https://gist.github.com/H3rmesk1t/08e501d86a84b34df5037ad7aa24df0f
    title: "D-Link DIR-629 CVE-2026-138201 proof of concept"
    publisher: "GitHub Gist"
---

Three flaws have been published in the D-Link DIR-629, a home router that D-Link stopped supporting a decade ago. Two of them score 9.9 out of 10, and working demonstration code for all three is already public. There is no patch, and none is coming: the router reached the end of its support life in August 2016. Anyone still using one should plan to replace it.

```callout
tone: red
title: "Read this first: two of the three flaws need a login"
body: |
  The two flaws scored 9.9 both require an attacker to already hold a low-privilege account on the router's admin panel. They are not open to strangers on the internet with no credentials — but a default or guessable admin password is enough to open the door. The third flaw, scored 7.3, needs no login at all, and the researcher's notes show it can plant values that feed into the other two — so the login requirement is thinner protection than it looks.
```

```stats
items:
  - value: "9.9"
    label: "Highest CVSS 3.1 score"
    note: "Two flaws at this level"
    tone: red
  - value: "3"
    label: "Flaws published"
    note: "All on 29 November 2026"
    tone: red
  - value: "2016"
    label: "Support ended"
    note: "End of life, 30 August"
    tone: yellow
  - value: "0"
    label: "Patches available"
    note: "None published"
    tone: neutral
```

## The three flaws

The three flaws were reported by researcher LiuYijun and published as CVE records on 29 November 2026. [CVE-2026-138199](https://www.cve.org/CVERecord?id=CVE-2026-138199) and [CVE-2026-138201](https://www.cve.org/CVERecord?id=CVE-2026-138201) both score 9.9 under CVSS 3.1, while [CVE-2026-138200](https://www.cve.org/CVERecord?id=CVE-2026-138200) scores 7.3. All three affect DIR-629 firmware 1.03.B01, and demonstration code for each is public.

```cards
columns: 3
items:
  - title: "CVE-2026-138199 — 9.9"
    icon: shield
    tone: red
    body: "The router's DHCP service takes the domain name typed into its settings and passes it, unquoted, into the commands it runs when the service restarts. A signed-in attacker with low privileges can slip a shell command into that field, and it runs as root."
  - title: "CVE-2026-138201 — 9.9"
    icon: shield
    tone: red
    body: "The same pattern in the clock service: the NTP server setting is written straight into the script that starts the time service, with no check on its contents. Again, a low-privilege login is required, and the command runs as root."
  - title: "CVE-2026-138200 — 7.3"
    icon: shield
    tone: yellow
    body: "A handler called hedwig.cgi takes data from a web request and injects it into the router's settings store without checking for a login at all. On its own it can corrupt settings and expose information — and it can plant the values that trigger the two 9.9 flaws."
```

```chart
type: hbar
title: "Severity of the three flaws"
unit: "CVSS 3.1 score"
source: "NVD"
labels: ["CVE-2026-138199", "CVE-2026-138201", "CVE-2026-138200"]
series:
  - name: "CVSS 3.1"
    values: [9.9, 9.9, 7.3]
```

![The black D-Link DIR-629 router with three antennas and green status lights](dir-629.jpg "Image: D-Link")

## Why there is no fix

D-Link lists the DIR-629 as end of life and end of service since 30 August 2016. [Its own support notice](https://supportannouncement.us.dlink.com/security/publication.aspx?name=SAP10491) says products in that state get no more technical support, firmware updates or security fixes, and recommends retiring them and replacing them with supported models. The router's product page has already been taken down, and the last firmware dates from 2015. With the model a decade past support, waiting for a patch is not a plan.

## What to do now

```steps
title: "What to do now"
items:
  - title: "Check the label"
    body: "Look at the model name on the base of the unit and the firmware version in the admin panel. A DIR-629 on firmware 1.03.B01 is affected."
  - title: "Keep the admin panel off the internet"
    body: "Until the router is replaced, the admin panel should only be reachable from trusted devices on the home network. If remote management is switched on, switch it off."
  - title: "Change the admin password"
    body: "Give the admin account a long, unique password. The two worst flaws need a login, so a default or weak password is the first thing to fix."
  - title: "Replace the router"
    body: "Pick a model that still receives firmware updates, set a fresh admin password on it, and switch on automatic updates if it offers them. Then factory-reset the DIR-629 before recycling it."
```

```faq
items:
  - summary: "Does this affect other D-Link routers?"
    body: "No. These three records name the DIR-629 only. Other D-Link models have had flaws of their own, but each model needs its own check."
  - summary: "What if the DIR-629 is only a spare?"
    body: "No. The flaws sit in the router's own services, so they apply however the box is used on the network. Replace it the same way."
```

A router that no longer gets fixes, with public demonstration code for three flaws — one of them needing no login — is not a device to keep guarding a home network. The replacement is the patch.
