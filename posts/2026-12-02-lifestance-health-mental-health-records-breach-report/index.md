---
title: "LifeStance Health breach reported: millions of mental-health records said to be published"
summary: "On 2 Dec 2026, Troy Hunt reported that millions of LifeStance Health records appear to have been published after a failed ransom negotiation."
date: "2026-12-02T11:55:00Z"
section: "breach-watch"
tags: [lifestance-health, data-breach, healthcare, ransomware, mental-health, phishing]
layout: "feature"
accent: "red"
kicker: "Reported breach"
pointsTitle: "In short"
points:
  - "Millions of LifeStance Health records are reported to have been published after ransom talks apparently failed."
  - "LifeStance has not confirmed the incident; the attackers, intrusion method and exact patient count remain unknown."
  - "Download links for the dataset are reportedly being emailed widely — do not click them."
  - "Patients should watch for phishing and extortion attempts and check HIBP."
affects:
  - { name: "LifeStance Health" }
sources:
  - url: "https://undercodenews.com/lifestance-health-data-breach-millions-of-mental-health-records-reportedly-exposed-as-attackers-email-download-links-to-victims-video/"
    title: "LifeStance Health Data Breach: Millions of Mental Health Records Reportedly Exposed as Attackers Email Download Links to Victims + Video"
    publisher: "Undercode News"
  - url: "https://undercodenews.com/lifestance-health-data-breach-millions-of-mental-health-records-reportedly-exposed-as-ransomware-attack-escalates-video/"
    title: "LifeStance Health Data Breach: Millions of Mental Health Records Reportedly Exposed as Ransomware Attack Escalates + Video"
    publisher: "Undercode News"
  - url: "https://alobbs.com/post/2026-12-02/"
    title: "2026-12-02 Briefing"
    publisher: "alobbs.com"
related: ["security"]
---

Millions of mental-health records appear to have been published online after a ransomware negotiation involving LifeStance Health apparently failed. The incident surfaced on 2 December 2026, when Troy Hunt, founder of breach-notification service HIBP, said concerned people had started contacting him about an apparent breach at the large US mental-health provider.

LifeStance Health itself has confirmed nothing about the incident. The threat actor, the way in, the ransom demand and the exact timeline all remain unknown. What follows is what Hunt and other reporting describe so far — reported, not confirmed.

```callout
tone: red
title: "Do not click the download links"
icon: warning
body: |
  Emails offering a download of the LifeStance dataset are circulating. Do not open them or follow the links — they may carry malware or lead to phishing pages. Nothing leaked needs downloading to stay safe.
```

## What Hunt reported

Hunt's early assessment: the stolen material was put online once talks over a ransom payment seemed to fail — a familiar pattern in which publication follows a collapsed negotiation.

The alarming twist is distribution: download links for the dataset are reportedly being emailed widely, rather than simply posted on a leak site. Hunt called the email campaign large, pointing to the size of the mailing list and the volume of messages already reaching him.

Attackers presenting themselves as the Redwire ransomware group claim the leak covers records for more than 2.1 million patients, in a 2.5 GB package also containing surveys and reviews. That figure is the attackers' own claim, not independently verified. Separate reporting says a patient told Hunt that leaked material matched their own personal, provider, insurer and appointment details, with no notice from LifeStance. LifeStance has not commented.

```stats
wide: true
caption: "Reported figures, none confirmed"
items:
  - value: "Millions"
    label: "Records reportedly published"
    note: "Exact count unverified"
    tone: red
  - value: "2.1M"
    label: "Patients claimed in the leak"
    note: "Attackers' own claim, not confirmed"
    tone: red
```

```timeline
title: "How the reported incident unfolded"
items:
  - date: "Before 2 Dec 2026"
    title: "Reported intrusion and data theft"
    body: "Attackers allegedly entered LifeStance systems and collected sensitive information."
  - date: "2 Dec 2026"
    title: "Hunt reports the incident"
    body: "Hunt says concerned people have started contacting him, and describes millions of records as published."
  - date: "2 Dec 2026"
    title: "Download links reportedly emailed"
    body: "Links to the dataset are said to be circulating by email."
  - date: "Still open"
    title: "Confirmation and notification awaited"
    body: "LifeStance has not commented; an official notice and a regulatory filing are next."
```

## What could be in the data — and what is not confirmed

No category has been confirmed as actually appearing in the published dataset. Categories that could appear, based on the kind of records a mental-health provider holds, include patient names and contact details, email addresses and phone numbers, appointment and treatment history, mental-health assessments, clinical notes, and insurance and billing information. Record counts are not patient counts.

## Why this kind of data carries extra weight

Mental-health records can expose details people never intended to share: diagnoses, treatment histories, therapy notes. Beyond identity theft, exposure can open the door to targeted phishing, harassment, discrimination and extortion attempts built around deeply personal information.

```steps
title: "If you are a LifeStance patient"
items:
  - title: "Do not click download links"
    body: "Delete emails offering the dataset. Do not open attachments or follow links in unsolicited breach messages."
  - title: "Check exposure safely"
    body: "Search for your email address at [HIBP](https://haveibeenpwned.com) instead of downloading anything."
  - title: "Watch for phishing"
    body: "Treat unexpected messages about appointments, billing or insurance with suspicion, and verify through contact details found independently."
  - title: "Protect reused passwords"
    body: "Change any password reused elsewhere and turn on two-factor authentication."
  - title: "Monitor accounts and statements"
    body: "Check insurance statements and financial accounts for unfamiliar activity."
  - title: "Wait for official word"
    body: "Expect an official notice from LifeStance, and possibly a filing with the US Department of Health and Human Services."
```

## What is still unknown

The patient count, the dataset's contents, the attackers, the intrusion method and the ransom demand all remain unconfirmed. Hunt has also asked how long LifeStance may have known patient data was compromised before the material became public.
