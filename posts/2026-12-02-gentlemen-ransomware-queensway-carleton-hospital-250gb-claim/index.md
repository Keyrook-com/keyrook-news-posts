---
title: "The Gentlemen claims 250 GB theft from Ottawa hospital — but nothing is confirmed yet"
summary: "The Gentlemen ransomware group claims it stole 250 GB from Queensway Carleton Hospital in Ottawa, listing the hospital on 1 December 2026. The hospital has not commented and no files have been verified."
date: "2026-12-02T00:35:00Z"
section: "threat-brief"
tags: ["ransomware", "healthcare", "breach", "canada", "phishing"]
layout: "standard"
accent: "red"
kicker: "Unverified claim"
points:
  - "The Gentlemen ransomware group has listed Queensway Carleton Hospital on its leak site, claiming it took 250 GB of data, including patient charts and staff payroll files."
  - "The claim is unverified: the hospital has made no public statement, and no sample of the files has been authenticated."
  - "The listing names about 144,852 files, but gives no date for the theft, no account of how the group got in, and no ransom amount."
  - "Patients and staff should treat any message about a hospital breach with suspicion and use only the hospital's own contact details."
affects:
  - { name: "Queensway Carleton Hospital" }
image:
  file: "queensway-carleton-hospital.png"
  alt: "The Queensway Carleton Hospital building in Ottawa, Canada"
  caption: "Image: James R. Skinner / Wikimedia Commons"
sources:
  - url: "https://breachnews.com/ransomware/queensway-carleton-hospital-the-gentlemen-ransomware-claim/"
    title: "The Gentlemen Claims Queensway Carleton Hospital Data Theft"
    publisher: "BreachNews"
  - url: "https://undercodenews.com/the-gentlemen-ransomware-group-claims-250-gb-data-theft-from-queensway-carleton-hospital-in-canada-video/"
    title: "The Gentlemen Ransomware Group Claims 250 GB Data Theft from Queensway Carleton Hospital in Canada"
    publisher: "Undercode News"
  - url: "https://www.qch.on.ca/"
    title: "Queensway Carleton Hospital"
    publisher: "Queensway Carleton Hospital"
---

A ransomware group calling itself The Gentlemen has added Queensway Carleton Hospital in Ottawa to its leak site, claiming it stole 250 GB of the hospital's data. The claim is unverified. The hospital has made no public statement, no sample of the files has been authenticated, and nothing published so far proves a breach took place. What follows is the group's account, as reported by breach-tracking outlets — not established fact.

```stats
caption: "Figures as claimed in the group's listing, reported by BreachNews"
items:
  - value: "250 GB"
    label: "Data the group claims it took"
    tone: red
  - value: "144,852"
    label: "Files the group claims to hold"
    tone: red
  - value: "355"
    label: "Beds at the Ottawa hospital"
    tone: neutral
  - value: "$175M"
    label: "Revenue listed by the group"
    tone: neutral
```

## What the group says it took

According to the listing, the group collected about 144,852 files from the hospital's internal servers, which it describes as only a small part of the 250 GB total. The listing also puts the hospital's revenue at $175 million. The categories it names are:

- Patient charts, which the group says are filed by surname.
- Coding abstracts and flag reports for the Discharge Abstract Database and the National Ambulatory Care Reporting System, the national reporting systems run by the Canadian Institute for Health Information.
- Working files for clinical systems: downtime forms, print settings for a MEDITECH record system, and Carestream imaging files.
- Dragon speech-recognition profiles physicians use to dictate notes.
- Email archives: PST files and Exchange mail stores.
- Staff material: payroll, T4 tax slips, seniority lists, HR and union files, and schedules.
- Finance and governance material: month-end close files, invoices, budgets, the policy library, accreditation and infection prevention files, and board and executive documents.
- Something the listing calls "secret stores", without explaining what that means.

The listing gives no date for the theft, no account of how the group got in, no word on whether hospital systems were encrypted, and no ransom amount. Ransomware trackers first recorded the listing on the morning of 1 December 2026, and the hospital's newsroom showed no notice of a cyber incident at the time BreachNews published.

```callout
tone: yellow
title: "Nothing here is confirmed"
icon: warning
body: |
  A leak-site listing is a claim by a criminal group, not proof of a breach. Groups sometimes exaggerate what they took, and the files named here have not been seen by any independent party. Until the hospital or an investigation confirms it, treat the 250 GB figure and the file list as allegations.
```

## Why the claim matters if it holds up

If the files are genuine, the patient charts and the coding abstracts carry the most weight. Those abstracts can list diagnoses, procedures and health card numbers tied to each hospital stay or emergency visit. T4 slips carry staff Social Insurance Numbers, which can feed tax and identity fraud.

One detail raises a question about the files' age. On 24 October 2026, the hospital and seven others moved to a shared Epic health record system run by the Atlas Alliance, with the MyChart patient portal. The listing's reference to MEDITECH print settings points to a different, older record platform — which could mean the files predate the move. That has not been confirmed, and there is no public evidence that the new shared system, or the other Alliance hospitals, were touched.

## A group with health care in its sights

The Gentlemen has posted a large number of claims in recent weeks, with health care a frequent target. BreachNews has covered its claims against Siemens Healthineers' Cancer Care business and artificial heart maker SynCardia, as well as an alleged auction of NVIDIA chip documents. The group's method matches the usual double-extortion pattern: steal data, then threaten to publish it unless paid.

```timeline
title: "The hospital's recent history"
items:
  - date: "2023"
    title: "Earlier patient data exposure"
    body: "Patient data was put at risk when an outsider got into a test system operated by Aetonix, the hospital's virtual care supplier. The hospital said health details, home addresses and provincial health numbers for as many as 100,000 patients may have been exposed."
  - date: "July 2024"
    title: "Outage, not a breach"
    body: "A faulty CrowdStrike update took the hospital's electronic health record system down for several hours overnight, and staff switched to downtime charting."
  - date: "24 Oct 2026"
    title: "Move to a shared record system"
    body: "The hospital and seven others moved to the Atlas Alliance's shared Epic health record system and the MyChart patient portal."
  - date: "1 Dec 2026"
    title: "Listing appears"
    tone: red
    body: "Ransomware trackers first record The Gentlemen's listing naming the hospital. The hospital has not commented."
```

## What patients and staff should do

```steps
title: "Until the hospital says more"
items:
  - title: "Treat breach messages with suspicion"
    body: "Be cautious with any call, text or email that mentions a hospital data breach, especially one asking for a health card number, a Social Insurance Number, banking details or a MyChart login."
  - title: "Use only the hospital's own channels"
    body: "Contact the hospital through the details on its [official website](https://www.qch.on.ca/), and follow the steps in any official notice the hospital sends."
  - title: "Staff: watch payroll and tax"
    body: "Look for unexpected changes to pay or tax documents, and be wary of messages that appear to come from hospital IT or HR."
```
