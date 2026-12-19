---
title: "OhioHealth breach copied Social Security numbers of about 3 million people"
summary: "OhioHealth said on 18 December 2026 that an intruder copied personal data of about 3 million patients and providers in July, including Social Security and medical record numbers."
date: 2026-12-19T12:50:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "OhioHealth is mailing letters to about 3 million patients, physicians and advanced practice providers."
  - "An intruder accessed and copied data between 20 and 24 July 2026, at OhioHealth and a business associate."
  - "Fields may include name, birth date, Social Security number, provider name and medical record number."
  - "Some people also had other clinical information copied, OhioHealth said on 18 December 2026."
  - "Free credit monitoring and identity protection are offered; no misuse has been seen so far."
affects:
  - { name: "OhioHealth" }
image:
  file: "ohiohealth-hospital-wall-sign.jpg"
  alt: "A circular OhioHealth sign on a wooden hospital wall"
  caption: "Image: OhioHealth"
sources:
  - url: https://newsroom.ohiohealth.com/ohiohealth-takes-steps-to-protect-individuals-following-data-security-incident/
    title: "OhioHealth Takes Steps to Protect Individuals Following Data Security Incident"
    publisher: "OhioHealth"
related: [security]
---

OhioHealth is notifying about 3 million people after an intruder copied personal information from the Columbus health system and one of its business associates in July. The announcement came on 18 December 2026, almost five months after the intrusion and more than six weeks after OhioHealth confirmed that personal information was involved.

The group is unusually broad. It covers patients as well as physicians and advanced practice providers, so staff and clinician records sit alongside patient records in the same copied material.

## What was copied

OhioHealth says the fields differ by person. They may include a name, date of birth, Social Security number, healthcare provider name and medical record number. For some people, other clinical information was also accessed and copied.

That combination is more sensitive than a typical account leak. A Social Security number paired with a birth date can support credit applications and tax fraud, while a medical record number and clinical details can make impersonation of a patient, insurer or hospital far more convincing. None of those identifiers can be changed as easily as a password.

```stats
wide: true
caption: "Figures from the OhioHealth announcement of 18 December 2026"
items:
  - value: "3 million"
    label: "People being notified"
    note: "Patients and providers"
    tone: red
  - value: "20-24 Jul"
    label: "Intruder access window"
    note: "Data copied in 2026"
    tone: yellow
  - value: "2 Nov"
    label: "Personal data confirmed"
    note: "Letters followed in December"
    tone: blue
```

## Five days in July, answers in December

OhioHealth spotted suspicious activity on 22 July 2026, during the access window itself. It brought in an independent forensic firm and told law enforcement. Investigators later placed the unauthorised access between 20 and 24 July, across certain OhioHealth systems and systems run by a business associate that the announcement does not name.

Patient care was not interrupted, OhioHealth says. The long gap came afterwards: the health system says it confirmed on 2 November that personal information was involved, then worked through who was affected before mailing letters in December.

```timeline
title: "From intrusion to notification"
items:
  - date: "20 Jul 2026"
    title: "Access begins"
    body: "An unauthorised individual reaches certain OhioHealth and business associate systems."
  - date: "22 Jul 2026"
    title: "Suspicious activity spotted"
    body: "OhioHealth starts an investigation with an outside forensic firm and notifies law enforcement."
  - date: "24 Jul 2026"
    title: "Access window ends"
    body: "The investigation later puts the copying between 20 and 24 July."
  - date: "2 Nov 2026"
    title: "Personal information confirmed"
    body: "OhioHealth confirms personal data was involved and prepares notifications."
  - date: "18 Dec 2026"
    title: "About 3 million notified"
    body: "Letters are mailed with credit monitoring and identity protection offers."
    tone: red
```

OhioHealth says it has no indication that the copied information has been misused. That is a statement about what has been seen so far, not proof that copies were destroyed. The announcement also does not say how the intruder got in, which business associate was involved, or whether a ransom demand was made.

## What to do now

Letters are being mailed to everyone whose information was accessed or copied, according to OhioHealth. Anyone who believes they were affected but has no letter by mid-January 2027 is directed to the incident page at ohiohealth.com/notice. A dedicated line, 1-855-720-0090, runs Monday to Friday, 8 a.m. to 8 p.m., except select United States holidays.

```steps
title: "Steps for OhioHealth patients and providers"
items:
  - title: "Read the letter closely"
    body: "The notice should say which fields were involved for that person. Keep it with identity documents; the exact mix decides how much risk to assume."
  - title: "Enroll in the free monitoring"
    body: "Use the enrollment details in the letter for the credit monitoring and identity protection OhioHealth is offering, and save the confirmation."
  - title: "Consider a credit freeze"
    body: "With a Social Security number and birth date involved, a freeze at Equifax, Experian and TransUnion blocks most new credit opened in that name."
  - title: "Watch medical statements"
    body: "Check insurer explanations of benefits and patient portal activity for visits, tests or prescriptions that never happened, and dispute them quickly."
  - title: "Verify health-related contact"
    body: "A caller quoting a provider name or medical record number is not automatically genuine. Call the hospital or insurer on a number from a bill or card."
  - title: "No letter by mid-January"
    body: "Check ohiohealth.com/notice or call 1-855-720-0090, especially after a move, rather than assuming the absence of a letter means safety."
```

```callout
tone: yellow
title: "Correct details do not prove a caller is real"
icon: shield-check
body: |
  Breach data lets a scammer sound like a hospital billing office or an
  insurer. Hang up and call back on a number taken from a statement,
  insurance card or the OhioHealth site typed by hand.
```

## The unanswered supplier question

The unnamed business associate is the largest gap in the announcement. Patients choose a hospital; they rarely know which outside companies hold copies of their records, and they cannot audit those companies themselves. Naming the associate, the entry route and the safeguards added since July would let affected people judge whether the same records remain exposed elsewhere.

Until then, the practical position is clear: about 3 million people should treat their Social Security numbers and medical identifiers as copied, take the monitoring on offer, and put a freeze in place rather than waiting for misuse to appear.
