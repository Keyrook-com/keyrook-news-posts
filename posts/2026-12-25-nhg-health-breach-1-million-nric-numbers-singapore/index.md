---
title: "NHG Health breach: NRIC numbers of about 1.1 million people accessed"
summary: "NHG Health and Synapxe confirmed on 24 December 2026 that names, contact details and NRIC numbers of about 1.1 million people were accessed in a CRM system."
date: 2026-12-25T00:50:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "NHG Health and Synapxe announced the incident on 24 December 2026; access happened three times in August and September."
  - "About 1.1 million people had names, contact details, NRIC numbers, age and chronic-disease codes accessed."
  - "Medical records, card details and banking details sit in separate systems and were not accessed, the agencies said."
  - "Singapore's health minister said there is so far no evidence data was downloaded, altered or held for ransom."
  - "The affected account was disabled and customer experience surveys were taken offline after detection on 22 December."
affects:
  - name: "NHG Health"
  - name: "Synapxe"
sources:
  - url: https://www.nhghealth.com.sg/news/CybersecurityIncidentInvolvingCustomerRelationshipManagementSystem
    title: "Cybersecurity Incident Involving Customer Relationship Management System"
    publisher: "NHG Health"
  - url: https://horizonvision.sg/nhg-health-data-breach-exposes-1-1-million-records/
    title: "Personal info of 1.1m people accessed in cyberbreach of NHG Health's customer management system"
    publisher: "The Straits Times"
related: [security]
---

NHG Health, the public healthcare group serving central and northern Singapore, said with national health technology agency Synapxe on 24 December 2026 that an intruder reached its customer relationship management system and accessed personal information relating to about 1.1 million people.

The system at issue is not the medical record. NHG Health uses it for administrative dealings with residents and patients, and it runs in an external cloud environment kept apart from critical healthcare systems. That separation limits the damage, but the fields inside still matter: names, contact details, National Registration Identity Card numbers, age, and administrative codes tied to chronic diseases.

```stats
wide: true
caption: "Figures from the NHG Health and Synapxe statement, 24 December 2026"
items:
  - value: "1.1 million"
    label: "People whose information was accessed"
    tone: red
  - value: "3"
    label: "Occasions of unauthorised access, August to September 2026"
    tone: yellow
  - value: "22 Dec"
    label: "Date the incident was detected in a threat check"
    tone: blue
```

## How the intruder got in

Early findings point to a weakness in an application linked to a vendor service that supports customer experience surveys. Health Minister Ong Ye Kung said the entry ran through an internet-facing feedback survey application, and named NTT, Avanade, Microsoft, Sitecore and Vercel among the vendors involved in that environment. Officials have not attributed the flaw to any one of them.

A session key was misused, NHG Health and Synapxe said, which blurred the line between legitimate and illegitimate access in the logs. The precise cause is still under investigation. Unusual access patterns surfaced during a cybersecurity threat check on 22 December, and a review of older logs then traced suspicious activity back to three occasions in August and September.

```timeline
title: "NHG Health incident timeline"
items:
  - date: "Aug to Sep 2026"
    title: "Three unauthorised accesses"
    body: "An intruder reaches the external cloud CRM system, apparently through a survey application weakness and a misused session key."
  - date: "22 Dec 2026"
    title: "Detected in a threat check"
    body: "Unusual access patterns are spotted; the affected account is disabled and surveys are taken offline."
  - date: "23 Dec 2026"
    title: "National alert raised"
    body: "The Cyber Security Agency of Singapore raises the National Cyber Threat Alert Level amid a surge in likely AI-fuelled attacks."
  - date: "24 Dec 2026"
    title: "Breach announced"
    body: "NHG Health and Synapxe disclose that information on about 1.1 million people was accessed."
```

## Accessed is not the same as taken, and that distinction matters

The joint statement says information was accessed without authorisation. Ong went further in a Facebook post on 24 December: investigators had so far found no evidence that data was tampered with, corrupted, downloaded or taken out of the system, and no ransom demand had arrived. That pattern, he said, suggests an opportunistic attack possibly using AI tools to probe for weaknesses. Initial checks also found no similar breach in the CRM systems of SingHealth or the National University Health System.

Readers should hold both halves of that picture. No evidence of download today is not proof that nothing left, especially when the access went unnoticed for roughly three months. At the same time, NRIC numbers cannot be reissued like a password, so the practical risk is impersonation: a caller or message that already knows a name, contact details and identity number sounds far more convincing than a generic scam.

The incident has been reported to the Cyber Security Agency of Singapore and the Personal Data Protection Commission, and a police report has been lodged. NHG Health covers institutions including Tan Tock Seng Hospital, Khoo Teck Puat Hospital, Woodlands Hospital, Yishun Community Hospital and NHG polyclinics.

## What to do now

```steps
title: "Steps for people who use NHG Health services"
items:
  - title: "Verify unexpected contact through official channels"
    body: "A call, email or message claiming to be NHG Health or a government agency should be checked using contact details from the official website, never a number or link supplied in the message itself."
  - title: "Never share passwords or one-time codes"
    body: "NHG Health said plainly not to click suspicious links or share passwords or one-time passwords. A genuine agency does not need a one-time code read out over the phone."
  - title: "Treat accurate personal details as no proof"
    body: "Knowing a name, age or NRIC number no longer proves a caller is genuine. Hang up and call back on a published number before discussing appointments, bills or identity checks."
  - title: "Watch accounts that use NRIC as a check"
    body: "Where an NRIC number helps verify identity, keep an eye on account activity and turn on transaction and sign-in alerts offered by banks and government services."
```

The open questions are the ones that decide how serious this becomes: whether any data actually left the CRM system, how the session key was obtained, and why three accesses across two months only surfaced in a December threat check. Until NHG Health and Synapxe answer those, the safe course for the 1.1 million people involved is to assume their identity details could be quoted back at them by a scammer, and to verify every unexpected approach independently.
