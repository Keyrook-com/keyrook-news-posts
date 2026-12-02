---
title: "Dark Project claims 250 GB theft from two rural hospitals — nothing confirmed yet"
summary: "Dark Project claims it stole more than 250 GB and over a million files from Scott County Hospital and Big South Fork Medical Center. Neither hospital has confirmed the claim."
date: "2026-12-02T09:00:00Z"
section: "threat-brief"
tags: ["ransomware", "healthcare", "breach", "kansas", "phishing"]
layout: "standard"
accent: "red"
kicker: "Ransomware claim"
points:
  - "The Dark Project ransomware group has listed Scott County Hospital and Big South Fork Medical Center on its leak site, claiming it took more than 250 GB of data."
  - "The claim is unverified: neither hospital has confirmed anything, and no sample of the files has been authenticated."
  - "The group says the haul covers over a million files, including patients' personal documents, staff documents, test results and internal records."
  - "Patients and staff should treat any message about a hospital breach with suspicion and use only the hospital's own contact details."
affects:
  - { name: "Scott County Hospital" }
  - { name: "Big South Fork Medical Center" }
image:
  file: "scott-county-hospital-exterior-night.jpg"
  alt: "Scott County Hospital in Scott City, Kansas, at night"
  caption: "Image: Scott County Hospital"
sources:
  - url: "https://www.ransomware.live/id/U2NvdHQgQ291bnR5IEhvc3BpdGFsICYgQmlnIFNvdXRoIEZvcmsgTWVkaWNhbCBDZW50ZXJARGFyayBQcm9qZWN0"
    title: "Scott County Hospital & Big South Fork Medical Center claimed by Dark Project"
    publisher: "Ransomware.live"
  - url: "https://www.acidpeak.com/threats/ransom-13c199d7188357af4ff651b8a/"
    title: "Dark Project claims Scott County Hospital & Big South Fork Medical Center as a victim"
    publisher: "AcidPeak"
  - url: "https://intel.threadlinqs.com/threat/TL-2026-5409"
    title: "Dark Project Ransomware 38 Victims: Detection & IOCs"
    publisher: "Threadlinqs Intelligence"
  - url: "https://www.scotthospital.net/"
    title: "Scott County Hospital"
    publisher: "Scott County Hospital"
---

A ransomware group calling itself Dark Project has named Scott County Hospital and Big South Fork Medical Center on its leak site, claiming it stole more than 250 GB of data from the two hospitals. The claim is unverified. Neither hospital has confirmed anything, no sample of the files has been authenticated, and nothing published so far proves a breach took place. What follows is the group's account, as recorded by ransomware trackers — not established fact.

```stats
caption: "Figures as claimed in the group's listing, reported by Ransomware.live"
items:
  - value: "250 GB+"
    label: "Data the group claims it took"
    tone: red
  - value: "1,000,000+"
    label: "Files the group claims to hold"
    tone: red
  - value: "38"
    label: "Victims the group claims in all"
    tone: red
  - value: "1953"
    label: "Year Scott County Hospital was founded"
    tone: neutral
```

## What the group claims it took

The listing says the haul covers patients' personal documents, employees' personal documents, test results, confidential company information and the hospitals' internal records. Scott County Hospital is based in Scott City, Kansas, and dates back to 1953. The listing names the two hospitals together but gives no reason for pairing them, no date for the intrusion, no account of how the group got in, no word on whether systems were encrypted, and no ransom amount. Ransomware trackers first recorded the listing on the morning of 2 December 2026.

```callout
tone: yellow
title: "Nothing here is confirmed"
icon: warning
body: |
  A leak-site listing is a claim by a criminal group, not proof of a breach. Groups sometimes exaggerate what they took, and the files named here have not been seen by any independent party. Until a hospital or an investigation confirms it, treat the 250 GB figure and the file list as allegations.
```

## The group behind the claim

Dark Project is a ransomware-as-a-service operation that surfaced in 2026 and recruits affiliates with an advertised 80 percent share of ransom payments. Threat trackers counted 38 claimed victims across eight countries as of early November, with manufacturing and health care the most named sectors. Its busiest month was August 2026, when it posted 20 listings.

```chart
type: bar
title: "Dark Project leak-site listings by month, 2026"
unit: "listings"
source: "https://intel.threadlinqs.com/threat/TL-2026-5409"
labels: ["Jun", "Aug", "Sep", "Oct", "Nov"]
series:
  - name: "Listings"
    values: [4, 20, 5, 5, 4]
```

The November figure covers listings to 6 November only. The pattern fits the usual double-extortion playbook: steal data first, then threaten to publish it unless paid. A leak-site post on its own proves only that the group made the claim.

## Why small hospitals draw this kind of attention

Rural hospitals run emergency care, imaging and inpatient services on small teams, so downtime hits patients directly. Attackers know a hospital that cannot afford long disruption is more likely to pay, which is why health care keeps appearing on leak sites. If the files here are genuine, the patient documents and test results carry the most weight, since medical details can be reused for phishing and identity fraud long after a breach.

```timeline
title: "How the claim surfaced"
items:
  - date: "Aug 2026"
    title: "Dark Project's busiest month"
    body: "The group posts 20 victim listings, its highest monthly count, and enters the ranks of the ten most active groups."
  - date: "6 Nov 2026"
    title: "38 claimed victims"
    body: "A threat profile puts the group's claimed total at 38 victims across eight countries, with health care among the most named sectors."
  - date: "2 Dec 2026"
    title: "Listing appears"
    tone: red
    body: "Ransomware trackers first record Dark Project's listing naming Scott County Hospital and Big South Fork Medical Center. Neither hospital has commented."
```

## What patients and staff should do

```steps
title: "Until the hospitals say more"
items:
  - title: "Treat breach messages with suspicion"
    body: "Be wary of any call, text or email that mentions this claim, especially one asking for medical details, a Social Security number, banking details or a patient-portal login. Scammers reuse breach headlines within hours."
  - title: "Use only the hospital's own channels"
    body: "Contact the hospital through the details on its [official website](https://www.scotthospital.net/), and follow only notices the hospital itself sends."
  - title: "Watch bills and statements"
    body: "Check medical bills and explanation-of-benefits statements for care you did not receive, and flag anything unfamiliar with the hospital's billing office and your insurer."
```
