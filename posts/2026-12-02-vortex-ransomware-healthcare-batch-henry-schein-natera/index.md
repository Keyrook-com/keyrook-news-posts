---
title: "Vortex ransomware lists seven healthcare-linked firms in one day"
summary: "Vortex listed seven US healthcare-linked firms on its leak site on 2 December 2026, all with a 3 December deadline, and none has confirmed a breach."
date: "2026-12-02T11:55:00Z"
section: "breach-watch"
tags: [ransomware, vortex, healthcare, genetic-testing, breach-watch]
layout: standard
accent: yellow
kicker: "Unverified claims"
points:
  - "Vortex listed seven healthcare-linked firms on 2 December 2026, all with a deadline of 05:00 UTC on 3 December."
  - "No volumes or data types were disclosed, and none of the companies has confirmed an attack."
  - "Natera and Myriad are genetic-testing firms, so any exposure of DNA data would be especially sensitive."
affects:
  - { name: "Henry Schein" }
  - { name: "Natera" }
  - { name: "Myriad Genetics" }
  - { name: "Glaukos" }
  - { name: "WCG Clinical Research Services" }
  - { name: "MIMEDX Group" }
  - { name: "Naterra International" }
sources:
  - url: "https://www.ransomware.live/id/SGVucnkgU2NoZWluLCBJbmMuQFZvcnRleA"
    title: "Ransomware.live - Victim: Henry Schein, Inc."
    publisher: "Ransomware.live"
  - url: "https://cyberthreatintelligence.net/ransomware-victim/henry-schein-vortex-2026"
    title: "Henry Schein Ransomware Attack by Vortex (2026) | Cyber Threat Intelligence"
    publisher: "Cyber Threat Intelligence"
  - url: "https://www.hookphish.com/blog/ransomware-group-vortex-hits-henry-schein-inc/"
    title: "Henry Schein, Inc. Data Breach: Vortex Ransomware Claim (Dec 2026)"
    publisher: "HookPhish"
  - url: "https://www.hookphish.com/blog/ransomware-group-vortex-hits-natera-inc/"
    title: "Natera, Inc. Data Breach: Vortex Ransomware Claim (Dec 2026)"
    publisher: "HookPhish"
  - url: "https://vulone.com/ransomware/vortex"
    title: "Vortex Ransomware Group: Victims, TTPs & IOCs (2026) | VULONE"
    publisher: "VULONE"
  - url: "https://www.galaxywarden.com/blog/threat/vortex"
    title: "Vortex Ransomware Breach Tracker (49 incidents) | GalaxyWarden"
    publisher: "GalaxyWarden"
related: ["security"]
---

On 2 December 2026, the Vortex ransomware group added seven healthcare-linked companies to its leak site in a single day. Every listing carries the same deadline — 05:00 UTC on 3 December — and none of the named companies has confirmed an attack. The listings are claims on a criminal leak site, not verified breaches, and the group has published no sample data, no file counts and no description of what it says it took.

[Ransomware.live](https://www.ransomware.live/id/SGVucnkgU2NoZWluLCBJbmMuQFZvcnRleA) spotted the Henry Schein listing at 02:04 UTC, the earliest of the batch; the Natera listing followed a minute later. All seven entries carry the same 3 December deadline.

```cards
columns: 3
wide: true
items:
  - title: "Henry Schein, Inc."
    icon: shield
    tone: yellow
    body: "Major US distributor of healthcare products and services. Spotted at 02:04 UTC on 2 December — the earliest of the batch."
  - title: "Natera, Inc."
    icon: shield
    tone: yellow
    body: "Genetic testing company. Listed at 02:05 UTC, minutes after Henry Schein."
  - title: "Myriad Genetics, Inc."
    icon: shield
    tone: yellow
    body: "Genetic testing company. Same deadline, no data volumes disclosed."
  - title: "Glaukos Corporation"
    icon: shield
    tone: neutral
    body: "Maker of ophthalmic medical devices. Same deadline."
  - title: "WCG Clinical Research Services"
    icon: shield
    tone: neutral
    body: "Clinical research services firm. Same deadline."
  - title: "MiMedx Group, Inc."
    icon: shield
    tone: neutral
    body: "Regenerative medicine and wound care company. Same deadline."
  - title: "Naterra International"
    icon: shield
    tone: neutral
    body: "The one name in the batch outside healthcare. Same deadline."
```

## Why the genetic-testing names stand out

The two genetic-testing names, Natera and Myriad Genetics, deserve a closer look. Both handle DNA and health test results, and genetic data stays sensitive for a lifetime — unlike a password, it cannot be changed. If such data were ever exposed, it could feed phishing and identity fraud for years. But nothing in the listings says genetic data was taken — the group disclosed no volumes and no data categories — so the risk is potential, not established.

## A fast-moving group with a short record

Vortex is a new name. [VULONE](https://vulone.com/ransomware/vortex) has recorded 65 leak-site claims from the group since November 2026 — all in the last 30 days — with healthcare the most-named sector (34 claims) and the United States the most-named country (51). Ransomware.live calls Vortex an emerging group and urges caution until its claims are independently verified. The group reportedly follows a double-extortion pattern: take data first, then encrypt systems, leaving victims pressed on two fronts — restoring access and keeping stolen data unpublished.

```callout
tone: yellow
title: "Claims, not confirmed breaches"
icon: warning
body: |
  Every name in this batch comes from the group's own leak site. No victim has confirmed an attack, no data has been shown, and no ransom demand has been published. The picture can change fast once the deadline passes — treat this as a monitoring item for now.
```

```steps
title: "What to do if you deal with one of these firms"
items:
  - title: "Watch for official word"
    body: "Check the company's own website and regulator filings for a statement before treating the claim as fact."
  - title: "Verify payment emails out of band"
    body: "If an invoice or changed bank details arrive citing one of these companies, call a known contact at the firm before paying."
  - title: "Patients: expect phishing that uses health details"
    body: "Messages about test results or appointments asking you to click a link or share personal details deserve a second look — contact the clinic through a number you already trust."
  - title: "Tighten the basics"
    body: "Turn on multi-factor authentication on remote access, keep offline backups you have tested, and keep phishing awareness training current."
```

The 3 December deadline is the next moment to watch: if the group publishes data, or a victim confirms an incident, the picture changes. Until then, the batch stands as a claim — a large one, aimed at healthcare.
