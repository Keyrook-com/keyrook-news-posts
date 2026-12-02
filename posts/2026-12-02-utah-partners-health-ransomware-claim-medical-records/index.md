---
title: "The Gentlemen claims 220 GB theft from Utah Partners for Health"
summary: "The Gentlemen group claims it stole about 220 GB across 519,000 files from Utah Partners for Health on Dec 2, 2026 — an unverified claim with no statement from the clinic."
date: "2026-12-02T11:55:00Z"
section: "breach-watch"
tags: [healthcare, ransomware, data-breach, medical-records]
layout: standard
accent: red
kicker: "Unverified claim"
points:
  - "The Gentlemen claims about 220 GB across roughly 519,000 files from the Utah health center."
  - "The alleged haul includes medical records, insurance files, payroll data and employee records."
  - "No statement from Utah Partners for Health has been identified, and the claim is unverified."
  - "Patients and staff should watch for medical identity theft and billing scams."
affects:
  - { name: "Utah Partners for Health" }
sources:
  - url: "https://undercodenews.com/the-gentlemen-ransomware-group-claims-utah-community-health-center-allegedly-stealing-220-gb-of-patient-and-employee-data-video/"
    title: "The Gentlemen Ransomware Group Claims Utah Community Health Center, Allegedly Stealing 220 GB of Patient and Employee Data + Video"
    publisher: "Undercode News"
related: ["security"]
---

The Gentlemen ransomware group has listed Utah Partners for Health on its leak site, claiming it stole 220 GB across 519,000 files. The claim, reported December 2, 2026 from a Dark Web Intelligence report, is unverified: no statement from the health center has been identified, and no independent confirmation exists.

```stats
items:
  - value: "~220 GB"
    label: "Data allegedly stolen"
    note: "Claimed total"
  - value: "~519,000"
    label: "Files claimed"
    note: "Medical, insurance, payroll records"
  - value: "Unverified"
    label: "Confirmation status"
    note: "No victim statement identified"
```

```callout
tone: yellow
title: "Unverified claim — not a confirmed breach"
icon: warning
body: |
  This is an allegation from a ransomware group. Utah Partners for Health has not confirmed an incident, and the claimed volume, file count and contents have not been independently verified. A listing alone does not establish that the attackers took the advertised information.
```

## What the group claims to have taken

Utah Partners for Health is a nonprofit Federally Qualified Health Center serving communities with limited access to affordable care. The alleged haul covers a full electronic medical record backup and patient document storage, patient statements and insurance Explanation of Benefits documents, clearinghouse and payer files, payroll and direct-deposit information, employee personnel records, accounting and 340B pharmacy financial information, plus payer contracts and incident reports.

Medical records sit at the sharp end of the claim. Unlike a password, medical history cannot be changed, and appointment, treatment and billing records give scammers material for convincing healthcare phishing and insurance fraud. Payroll and direct-deposit records create a parallel risk for staff: payroll diversion, impersonation and tax-related identity fraud.

## Part of a wider wave

The same group was also linked to a separate 250 GB claim against Queensway Carleton Hospital — a different victim in what looks like the same campaign wave. That earlier claim is a separate case and does not make the Utah claim any more or less credible; each listing stands on its own evidence.

## What patients and staff should do

```steps
title: "What patients and staff should do"
items:
  - title: "Treat unexpected health messages with suspicion"
    body: "Be wary of calls, texts or emails about appointments, bills or insurance that ask for payment or personal details, and contact the clinic through official channels before acting."
  - title: "Check statements and benefits notices"
    body: "Review bills and insurance Explanation of Benefits notices for visits or charges that look unfamiliar."
  - title: "Guard payroll and tax information"
    body: "Staff should watch for direct-deposit change requests and payroll fraud, and confirm any payment change through a known contact."
  - title: "Freeze credit if sensitive exposure is confirmed"
    body: "If Social Security number exposure is later confirmed, consider a credit freeze and watch for new accounts opened in your name."
```

What matters next is whether the health center acknowledges an investigation, whether regulators receive a notification, and whether researchers can authenticate any allegedly stolen material. Until then, the claim stays what it is: an unverified allegation.
