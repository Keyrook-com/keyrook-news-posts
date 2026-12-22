---
title: "Voya Financial breach exposed Social Security numbers of advisors"
summary: "Voya told the SEC on 21 December 2026 that attackers reached two portals in October; state notices say names and Social Security numbers were taken."
date: 2026-12-22T12:56:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Voya filed an 8-K on 21 December 2026 about unauthorised access to two online portals."
  - "State notices name the VPro advisor portal and say names and Social Security numbers were obtained."
  - "Data was accessed on 26 and 27 October 2026; Voya identified the incident on 29 October."
  - "State counts seen so far add up to at least 9,921 people; no nationwide total is published."
  - "Affected people are offered 24 months of Equifax monitoring, with 90 days to activate it."
affects:
  - { name: "Voya Financial" }
sources:
  - url: https://severitydaily.com/voya-financial-8-k-december-21-2026-item-8-01-two-online-portals-california-ag-notice-december-15-names-one-vpro-name-social-security-number-access-october-26-27-no-count/
    title: "Voya 8-K names two breached portals, and the notice it filed six days earlier names one"
    publisher: "Severity Daily"
  - url: https://theweatherreport.ai/incidents/2026-12-16-voya-financial-advisors-inc/
    title: "Voya VPro portal breached, names and Social Security numbers exposed"
    publisher: "The Weather Report"
related: [security]
---

The people at risk here are not retail customers. They are the financial advisors who use Voya for Professionals, known as VPro, and the data taken from that portal pairs each name with a Social Security number.

Voya Financial put the incident on the public record for investors on 21 December 2026, filing a Form 8-K that describes unauthorised access to two online portals, identified on 29 October. The sharper detail sits in the notification letter Voya Financial Advisors filed with state regulators from 15 December: an unauthorised third party accessed VPro and obtained data between 26 and 27 October, and the personal information involved was name and Social Security number.

```stats
wide: true
caption: "State counts published so far are a floor, not a nationwide total"
items:
  - value: "9,921"
    label: "People in five state counts combined"
    tone: red
  - value: "6,356"
    label: "Texas residents listed"
  - value: "26-27 Oct"
    label: "Days data was accessed and obtained"
    tone: yellow
  - value: "24 months"
    label: "Equifax monitoring offered"
```

## Two documents, two scopes

The 8-K says two portals. The notification letter names one, VPro. Neither document, as read in the reporting, names the second portal or explains whether data was obtained from it as well. Voya says customer funds stayed secure, operations and customer account access were not disrupted during business hours, and the incident has not had a material effect on the company.

Those reassurances answer the customer question. They do not answer the advisor question, because an advisor name and Social Security number support new-account fraud and tax refund fraud, and also help an impersonator pose as the advisor clients expect to hear from.

```chart
type: hbar
title: "Residents listed in state breach counts"
unit: people
source: "State notices reported 15 to 18 December 2026"
labels: [Texas, Iowa, South Carolina, New Hampshire, Oregon]
series:
  - name: Residents
    values: [6356, 1824, 1340, 400, 1]
```

The five state counts add up to 9,921 people. That is a floor built from the states whose counts are public, not a total: Voya has described the affected group only as a significant number of financial advisors, and other states may hold further notices.

## Timeline

```timeline
title: "From portal access to the SEC filing"
items:
  - date: "26-27 Oct 2026"
    title: "Data accessed and obtained"
    body: "An unauthorised third party reached VPro and obtained names and Social Security numbers, according to the notification letter."
    tone: red
  - date: "29 Oct 2026"
    title: "Incident identified"
    body: "Voya identified unauthorised access to two online portals and began containment, with outside forensics help and law enforcement notified."
  - date: "15 Dec 2026"
    title: "State notices and letters"
    body: "Voya Financial Advisors filed its notification letter with California and other states; affected people were notified by post around this date."
  - date: "21 Dec 2026"
    title: "SEC filing"
    body: "Voya Financial filed a Form 8-K describing two portals, a significant number of advisors affected, and no material effect on the company."
```

How the portal was reached has not been disclosed. Voya says it contained the incident, tightened access restrictions and authentication, and is not aware of misuse of the information or unauthorised financial activity tied to it.

## What affected advisors should do

```steps
title: "Steps if a Voya letter arrived"
items:
  - title: "Freeze credit at all three bureaus"
    body: "A freeze at Equifax, Experian and TransUnion blocks new accounts being opened in a name. Monitoring only reports after an account exists."
  - title: "Activate the Equifax offer in time"
    body: "The letter offers 24 months of Equifax Credit Watch Gold with up to 1 million dollars of identity theft insurance. Activation uses the code in the letter and must happen within 90 days of its date."
  - title: "Consider an IRS Identity Protection PIN"
    body: "A name and Social Security number are the core ingredients for tax refund fraud. An IRS PIN makes a fraudulent return harder to file."
  - title: "Warn clients through known channels"
    body: "An impersonator holding advisor details can sound convincing. Tell clients how genuine contact will arrive, and treat unexpected instructions about accounts as unproven until checked independently."
```

Two gaps remain worth pressing Voya on: the nationwide count, and the identity of the second portal in the 8-K. Until both are published, advisors holding a letter that names only VPro cannot tell whether it describes their full exposure.
