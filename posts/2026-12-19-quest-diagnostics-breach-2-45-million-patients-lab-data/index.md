---
title: "Quest Diagnostics breach exposed lab data of 2.45 million patients"
summary: "Quest Diagnostics said on 18 December 2026 that it is notifying about 2.45 million people after October access to Quanum Lab Services Manager exposed test, diagnosis and insurance data."
date: 2026-12-19T12:52:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Quest Diagnostics is notifying about 2.45 million people, it disclosed in a filing on 18 December 2026."
  - "An intruder accessed Quanum Lab Services Manager between 12 and 21 October 2026."
  - "Data may include Social Security numbers, tests ordered, results, diagnosis codes and insurance IDs."
  - "Quest says card, banking and driving licence details were not involved in this incident."
  - "Letters offer free Kroll identity monitoring; Quest reports no sign of misuse or publication."
affects:
  - { name: "Quest Diagnostics" }
sources:
  - url: https://www.questdiagnostics.com/links/quanum-notice
    title: "Quanum notice"
    publisher: "Quest Diagnostics"
  - url: https://forethreat.com/news/quest-diagnostics-quanum-lab-services-manager-breach-2-45-million/
    title: "Quest Diagnostics says breach of Quanum Lab Services Manager affects about 2.45 million people"
    publisher: "ForeThreat"
related: [security]
---

Quest Diagnostics has put a number on the October breach of its Quanum Lab Services Manager system: about 2.45 million people are being notified by mail. The scale was disclosed on 18 December 2026 in a regulatory filing and an updated notice on the company site, almost two months after the intrusion was first reported without a count.

Quanum Lab Services Manager, or LSM, is the system some Quest clients use to place test orders and look up results. That makes the exposed material clinical as well as personal: not just who a patient is, but which tests a clinician ordered and what those tests found.

## What the intruder could see

Quest says the information differs by person. It may include name, contact details, gender and date of birth, a Social Security number, test information such as the test ordered, results or diagnosis codes, and health insurance plan name or group and member identification numbers.

Two categories were not involved, according to Quest: financial information such as credit card or banking details, and driving licence numbers. The company also says it has no evidence that personal information remains with an unauthorised party, or that it was misused, sold, offered for sale or published.

```stats
wide: true
caption: "Figures from the Quest Diagnostics disclosure of 18 December 2026"
items:
  - value: "2.45 million"
    label: "People being notified"
    note: "Direct mailed notices"
    tone: red
  - value: "12-21 Oct"
    label: "Access to Quanum LSM"
    note: "Found on 21 October 2026"
    tone: yellow
  - value: "23 Oct"
    label: "System restored"
    note: "Passwords reset, Quest says"
    tone: green
```

## Known in October, counted in December

Quest first disclosed the incident on 22 October 2026, a day after identifying unauthorised access. At that point there was no affected count and no list of data types, so patients could not tell whether their records were involved.

The updated notice fills in the window: access ran from 12 to 21 October, Quest terminated it and restored the system by 23 October, reset user passwords, engaged a forensics firm and notified federal law enforcement. What the December disclosure still does not explain is how the intruder got into LSM in the first place.

```timeline
title: "From access to the December count"
items:
  - date: "12 Oct 2026"
    title: "Access begins"
    body: "An unauthorised third party reaches patient information in Quanum Lab Services Manager."
  - date: "21 Oct 2026"
    title: "Quest identifies the access"
    body: "Incident response starts, access is terminated and a forensics firm is engaged."
  - date: "22 Oct 2026"
    title: "First disclosure, no count"
    body: "Quest reports the incident to regulators without saying how many people were affected."
  - date: "23 Oct 2026"
    title: "System restored"
    body: "Quest says LSM was remediated and securely restored, with user passwords reset."
  - date: "18 Dec 2026"
    title: "2.45 million notified"
    body: "A new filing gives the count and data types; mailed letters offer Kroll monitoring."
    tone: red
```

## Why lab data needs extra care

A test order can reveal a suspected condition before a diagnosis is confirmed, and results or diagnosis codes can be deeply private. Combined with a Social Security number and insurance member ID, the same record can support identity theft, insurance fraud and phishing that quotes a real test or clinic visit.

That last risk is the one most likely to reach people first. A message that mentions a genuine lab test will feel trustworthy, even when it comes from a scammer asking for payment, login details or more documents.

```callout
tone: yellow
title: "A real test name does not make a message real"
icon: shield-check
body: |
  Treat unexpected calls, texts or emails about lab results, balances
  or insurance checks as suspect. Contact Quest or the insurer through
  a number on a statement or card, not a link in the message.
```

## What to do now

People whose information was involved and who have a valid mailing address on file will receive a letter, Quest says. The letter explains how to enroll in complimentary Kroll identity monitoring, including credit monitoring, fraud consultation and identity theft restoration. A dedicated call centre, (844) 971-8703, runs Monday to Friday, 8 a.m. to 5:30 p.m. Central Time, excluding major United States holidays.

```steps
title: "Steps for Quest Diagnostics patients"
items:
  - title: "Watch for the mailed letter"
    body: "The notice is sent by direct mail to people with a valid address on file. Keep the letter; it carries the Kroll enrollment details."
  - title: "Enroll in Kroll monitoring"
    body: "Use the instructions in the letter for the free identity monitoring, credit monitoring and restoration help, and save the confirmation."
  - title: "Consider a credit freeze"
    body: "Where a Social Security number may be involved, a freeze at Equifax, Experian and TransUnion makes new credit in that name much harder to open."
  - title: "Check insurance activity"
    body: "Review explanations of benefits for lab work or services never received. Insurance member IDs can be misused to bill care to the wrong person."
  - title: "Guard result-related messages"
    body: "Do not sign in through links in texts or emails about results. Open the patient portal or app directly, or call a number from a statement."
  - title: "Ask Quest directly with questions"
    body: "The dedicated line is (844) 971-8703, Monday to Friday, 8 a.m. to 5:30 p.m. Central Time, excluding major United States holidays."
```

## What remains unexplained

Quest has now answered the scale question it left open in October, but not the entry question. Patients still do not know whether LSM was reached through stolen credentials, a software flaw or a client account, and each answer points to a different fix.

For the 2.45 million people receiving letters, the immediate work does not wait on that answer: enroll in the monitoring, freeze credit where a Social Security number was involved, and treat any contact quoting a real test as unverified until checked through a known number.
