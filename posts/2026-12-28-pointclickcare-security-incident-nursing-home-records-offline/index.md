---
title: "PointClickCare security incident took nursing home records offline over Christmas"
summary: "PointClickCare confirmed on 26 December 2026 that a security incident forced its Senior Care EHR offline; connected services were still down on 27 December."
date: 2026-12-28T12:55:00Z
section: breach-watch
tags: [privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Suspicious activity in QuickMAR was detected on 20 December 2026, five days before the Christmas Day shutdown."
  - "PointClickCare confirmed a security incident on 26 December and restored the main Senior Care EHR that night."
  - "Data Relay, Secure FTP, Connected Care Center and user provisioning were still unavailable on 27 December."
  - "The company has not said whether resident or facility information was accessed, copied or altered."
  - "Facilities were told to have pharmacy, lab, radiology and referral messages from 25 December resent."
affects:
  - name: "PointClickCare Senior Care EHR"
image:
  file: "pointclickcare-building-toronto.webp"
  alt: "A glass office building in Toronto with PointClickCare signage above a copper-coloured podium"
  caption: "Image: RioCan Living"
sources:
  - url: https://status.pointclickcare.com/
    title: "PointClickCare SaaS Service Status"
    publisher: "PointClickCare"
  - url: https://www.mcknights.com/news/pointclickcare-restores-most-services-after-two-day-outage/
    title: "PointClickCare restores most services after 2-day outage"
    publisher: "McKnight's Long-Term Care News"
  - url: https://breachnews.com/cyber-attacks/pointclickcare-security-incident-senior-care-ehr-shutdown/
    title: "PointClickCare Confirms Senior Care EHR Security Incident"
    publisher: "BreachNews"
related: [security]
---

PointClickCare, whose electronic health record software is used by nursing homes and other long-term care providers in the United States and Canada, took its Senior Care EHR platform offline on Christmas Day after detecting suspicious activity. The company confirmed on 26 December 2026 that the disruption was a security incident, then said late that night that the main platform was back online.

Restoration is not the same as full recovery. On the evening of 27 December, the company's own status page still listed Data Relay, Secure FTP, Connected Care Center and User Account Provisioning as unavailable, with Partner Marketplace and a referral integration partly disrupted. Facilities were also told to arrange for pharmacy, laboratory, radiology and inbound referral messages sent from 5:00 a.m. Eastern on 25 December onward to be resent and processed.

```timeline
title: "How the PointClickCare incident unfolded"
items:
  - date: "20 Dec 2026"
    title: "Suspicious activity in QuickMAR"
    body: "Security monitoring flagged activity in the medication administration service, PointClickCare later told McKnight's Long-Term Care News."
  - date: "25 Dec 2026"
    title: "Senior Care EHR taken offline"
    tone: red
    body: "Disruption was reported from about 5:00 a.m. Eastern, and the platform was taken offline that afternoon as a precaution."
  - date: "26 Dec 2026"
    title: "Security incident confirmed"
    tone: yellow
    body: "PointClickCare confirmed the incident at 2:04 p.m. Eastern and said the main platform was back online at 10:49 p.m."
  - date: "27 Dec 2026"
    title: "Connected services still down"
    body: "Data Relay, Secure FTP, Connected Care Center and user provisioning remained unavailable into the evening."
```

## The unanswered question is the resident data

In a statement reported on 27 December, PointClickCare said monitoring detected the QuickMAR activity on 20 December, that an investigation began at once, and that outside cybersecurity experts and law enforcement were brought in. It said the necessary security checks were complete before the Senior Care EHR returned.

What the company has not said matters more for residents and families. It has not stated whether patient or facility information was accessed, copied or altered, how the activity began, or who was behind it. It has not used the word ransomware. A confirmed security incident that shuts down records is serious on its own, but it is not yet a confirmed data breach, and the two should not be reported as the same fact.

The operational risk is immediate even without a data finding. QuickMAR records which medicines residents are given, Pharmacy Connect links facilities to pharmacies, and referral and messaging services move clinical information between providers. An outage across Christmas, when staffing is already thin, forces paper downtime procedures at exactly the moment medication rounds and admissions still have to happen.

## What facilities and families should check

```steps
title: "Checks while connected services recover"
items:
  - title: "Reconcile medicines against paper records"
    body: "Compare current medication and allergy lists with the paper records kept during the outage before relying on the restored system alone."
  - title: "Confirm resent messages were processed"
    body: "Pharmacy, lab, radiology and referral messages sent from 25 December onward need resending. Confirm receipt, not just dispatch."
  - title: "Create users by hand for now"
    body: "User Account Provisioning was still unavailable on 27 December, so new accounts may need the manual route the status page describes."
  - title: "Treat restoration messages with suspicion"
    body: "Unexpected login, payment or password requests invoking the outage should be checked through a known number, never a link in the message."
  - title: "Ask the facility what it has been told"
    body: "Families can ask whether the facility has received any notice about resident information, and when that answer will be updated."
```

PointClickCare serves more than 20,000 post-acute facilities, according to McKnight's, so even a partial outage reaches a large share of nursing-home care. The next disclosure that matters is a direct answer on resident data: whether it was reached, and if so, whose records and which fields. Until then, facilities should keep downtime records current and treat the restored platform as one source to verify, not the only one.
