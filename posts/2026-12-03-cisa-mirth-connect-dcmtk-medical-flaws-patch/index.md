---
title: "CISA warns hospitals: a 9.8 flaw in Mirth Connect and a 9.1 flaw in medical imaging toolkit DCMTK"
summary: "CISA issued two medical advisories on 1 December covering five flaws, including a 9.8 default-password flaw in Mirth Connect and a 9.1 authorization flaw in DCMTK. Hospitals should patch and lock down the API port now."
date: 2026-12-03T03:00:00Z
updated: "2026-12-03T07:23:26Z"
section: patch-notes
tags: [cisa, mirth-connect, healthcare, dicom]
layout: feature
accent: red
kicker: "Hospital warning"
points:
  - "CISA published two medical advisories on 1 December, covering five flaws in hospital software."
  - "The worst, at 9.8, is in Mirth Connect: a default admin password left in place and an API port open to the network."
  - "A 9.1 flaw in the DCMTK imaging toolkit lets an attacker delete and replace stored diagnostic images."
  - "No exploitation in the wild has been recorded, but both have patches — update, and keep medical systems off the Internet."
cves:
  - id: CVE-2026-128050
    affects: "NextGen Healthcare Mirth Connect"
    cvss: 9.8
  - id: CVE-2026-125130
    affects: "OFFIS DCMTK"
    cvss: 9.1
  - id: CVE-2026-128062
    affects: "NextGen Healthcare Mirth Connect"
    cvss: 6.5
  - id: CVE-2026-128061
    affects: "NextGen Healthcare Mirth Connect"
    cvss: 6.4
  - id: CVE-2026-126500
    affects: "OFFIS DCMTK"
    cvss: 5.9
affects:
  - name: "NextGen Healthcare Mirth Connect"
  - name: "OFFIS DCMTK"
image:
  file: "cisa-seal.png"
  alt: "The seal of the U.S. Cybersecurity and Infrastructure Security Agency (CISA)"
  caption: "Image: CISA"
sources:
  - url: https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-335-01
    title: "Nextgen Healthcare Mirth Connect"
    publisher: "CISA"
  - url: https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-335-02
    title: "OFFIS DCMTK (DICOM Toolkit)"
    publisher: "CISA"
related: [security]
---

The U.S. Cybersecurity and Infrastructure Security Agency (CISA) published two medical advisories on the same day, 1 December 2026, covering five flaws in software that hospitals and clinics use to move patient data and diagnostic images. Two of the five flaws are rated severe, and both have patches ready. CISA said it has seen no exploitation targeting these flaws, but they sit in systems that handle health data, so hospital IT teams should deal with them in the next maintenance window.

```stats
wide: true
items:
  - value: "5"
    label: "Flaws flagged"
    tone: red
  - value: "9.8"
    label: "Highest score"
    tone: red
  - value: "2"
    label: "Medical advisories"
    tone: blue
  - value: "0"
    label: "Known exploitations"
    tone: green
```

## Mirth Connect: a default password opens the way to running code

Mirth Connect is healthcare integration software, used to move data between hospital systems. The worst flaw, CVE-2026-128050, scored 9.8, comes from a familiar mistake: on a fresh install of Mirth Connect, Open Integration Engine or BridgeLink, the default admin password is still in place, and the system's API port is open to the network. A remote attacker only needs to sign in with that default password to create integration channels that run arbitrary code on the server.

Mirth Connect version 4.7.0 fixes this by switching off code execution in channels by default across the whole server; administrators must switch it back on by hand if they really need it. BridgeLink fixed it in 26.3.1, and Open Integration Engine in 4.6.1.

The same advisory carries two more flaws in the same product family. CVE-2026-128062, scored 6.5, shows that the default install sets no minimum requirement for password length or complexity. CVE-2026-128061, scored 6.4, is a default keystore password still in place in the official Mirth Connect Docker image and in BridgeLink. Both let a weak or guessable password become a way into the system.

## DCMTK: an attacker could swap stored diagnostic images

The second advisory targets OFFIS DCMTK, the DICOM medical imaging toolkit that many systems for storing and viewing diagnostic images build on. The flaw CVE-2026-125130, scored 9.1, is a missing authorization check: an attacker needs no login to delete objects stored in a read-only storage area, then insert a different object in their place. In other words, a stored diagnostic image could be swapped for another image while the system still trusts it as genuine.

The second DCMTK flaw, CVE-2026-126500, scored 5.9, sits in the quota-based cleanup mechanism: when deleting the oldest study, the system compares study codes character by character, so it can wrongly delete additional records. Both flaws affect DCMTK from version 3.5.4 to 3.7.0, and the vendor says the fix is already in the latest commits of the source code.

```chart
type: hbar
title: "Five flaws by CVSS score"
unit: "CVSS"
source: "CISA"
labels: ["CVE-2026-128050", "CVE-2026-125130", "CVE-2026-128062", "CVE-2026-128061", "CVE-2026-126500"]
series:
  - name: "CVSS score"
    values: [9.8, 9.1, 6.5, 6.4, 5.9]
```

## What to do

```steps
title: "Patch the medical systems"
items:
  - title: "Update Mirth Connect"
    body: "Upgrade Mirth Connect to 4.7.0, BridgeLink to 26.3.1 and Open Integration Engine to 4.6.1, then change any default passwords still left in place."
  - title: "Update DCMTK"
    body: "Take the latest DCMTK build containing the fix, then check stored image records for signs of tampering."
  - title: "Lock the API port off the outside network"
    body: "Make sure the Mirth Connect API port is not exposed to the Internet, and put the system behind a firewall, separated from the office network."
  - title: "Set password rules"
    body: "Set minimum length and complexity requirements for passwords in the configuration file, and replace the default keystore password with a random value."
```

```callout
tone: red
title: "Do not leave medical systems exposed to the Internet"
body: |
  The Mirth Connect flaw is only dangerous when the API port is open to the network and the default password has not been changed. CISA repeats its familiar advice: control and medical systems should not be reachable from the Internet, but should sit behind a firewall and open only over a private network when truly needed.
```

Two of the flaws were reported to CISA by Jeroen van der Ham-de Vos and Gus Verbeek, and the two DCMTK flaws were reported by Abhinav Agarwal. All five CVE records were published in the national vulnerability database on 1 December. Hospitals using Mirth Connect or DCMTK should check the version they run and schedule the patch now, rather than waiting for the next regular maintenance window.
