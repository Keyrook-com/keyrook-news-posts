---
title: "SmartPLAY breach exposes personal data of 90,000 Hong Kong leisure accounts"
summary: "Hong Kong's Leisure and Cultural Services Department said on 27 November that hackers reached about 90,000 legacy Leisure Link accounts through SmartPLAY's reactivation function."
date: 2026-11-28T09:00:00Z
section: breach-watch
tags: [hong-kong, smartplay, data-breach, privacy]
layout: standard
accent: red
kicker: "Breach"
toc: true
pointsTitle: "At a glance"
points:
  - "Hackers reached about 90,000 legacy Leisure Link accounts through SmartPLAY's account reactivation function."
  - "Dates of birth, phone numbers, addresses, gender and email addresses were exposed, plus the names of about 1,500 users."
  - "No identity-document details were involved, and SmartPLAY holds no payment card data."
  - "The reactivation function has been cancelled, and the legacy data will be deleted for good."
image:
  file: "victoria-park-tennis.jpg"
  alt: "Victoria Park tennis centre court in Hong Kong, one of the public sports facilities booked through SmartPLAY"
  caption: "Image: Nath87 / Wikimedia Commons"
sources:
  - url: https://www.info.gov.hk/gia/general/202611/27/P2026112700684.htm
    title: "LCSD reports information security incident"
    publisher: "Hong Kong SAR Government News"
  - url: https://hkbusinesswire.com/lcsd-probing-smartplay-incident/
    title: "LCSD probing SmartPLAY incident"
    publisher: "HK Businesswire"
  - url: https://hkbusinesswire.com/90000-users-compromised-in-smartplay-data-breach/
    title: "90,000 users compromised in SmartPLAY data breach"
    publisher: "HK Businesswire"
---

Hong Kong's sports and leisure booking platform SmartPLAY was broken into through a feature built to help old users move across — and the personal details of about 90,000 people went with it. The Leisure and Cultural Services Department (LCSD) [said on 27 November](https://www.info.gov.hk/gia/general/202611/27/P2026112700684.htm) that its contractor had reported the illegal access the day before.

```stats
wide: true
items:
  - value: "90,000"
    label: "Legacy accounts reached"
    note: "Leisure Link records held inside SmartPLAY"
    tone: red
  - value: "1,500"
    label: "Names exposed"
    note: "Names of about 1,500 of those users"
    tone: yellow
  - value: "0"
    label: "Payment records taken"
    note: "SmartPLAY stores no card or payment data"
    tone: green
```

## How the break-in happened

SmartPLAY replaced the old Leisure Link booking system in 2023, and the old system's account records were carried over to the new platform when it launched. To make the move easier, SmartPLAY offered a "Reactivate Leisure Link Account" function: a returning user applying for a SmartPLAY account could let the platform pull their old details across automatically, instead of typing them in again.

Preliminary findings point to that function as the way in. The contractor told the department on 26 November that the system had been illegally accessed, and took immediate steps to stop the intrusion and check that the system was running normally. The department went public the next day, and the privacy watchdog said it had received notification on 27 November and opened an investigation.

```timeline
title: "How the incident unfolded"
items:
  - date: "26 Nov 2026"
    title: "Contractor reports the intrusion"
    body: "SmartPLAY's contractor tells the Leisure and Cultural Services Department the system was illegally accessed."
  - date: "27 Nov 2026"
    title: "Department goes public"
    body: "The department publishes the incident and notifies the police, the Security Bureau, the Digital Policy Office and the privacy watchdog."
  - date: "27 Nov 2026"
    title: "Watchdog opens an investigation"
    body: "The privacy commissioner's office says it received notification and has started an investigation."
  - date: "27 Nov 2026"
    title: "Functions switched off"
    body: "The reactivation function is cancelled, and the password-reset function is disabled while checks run."
```

## What was taken, and what was not

```compare
wide: true
columns:
  - title: "What was exposed"
    tone: red
    icon: warning
    items:
      - "Dates of birth"
      - "Telephone numbers"
      - "Home addresses"
      - "Gender"
      - "Email addresses"
      - "Names of about 1,500 users"
  - title: "What was not"
    tone: green
    icon: shield-check
    items:
      - "Identity-document information"
      - "Credit card details"
      - "Any other payment information"
  - title: "The code emails"
    tone: blue
    icon: info
    items:
      - "Verification codes sent to users by email"
      - "Triggered by misuse of the password-reset function"
      - "No personal data in that part of the incident"
```

## What to do if you use SmartPLAY

```callout
tone: yellow
title: "A code you did not ask for"
icon: warning
body: |
  If a SmartPLAY verification-code email arrives and you never asked for a password reset, ignore it. The department says those messages were triggered by misuse of the reset function, not by a request from the account holder.
```

```steps
title: "Three things to do now"
items:
  - title: "Ignore an unasked-for code"
    body: "A verification code you did not request needs no reply and no click. Delete the message."
  - title: "Reset properly if you forgot"
    body: "If you genuinely need a new password, take your Hong Kong identity card to a leisure venue or a District Leisure Services Office with a Smart Self-Service Station."
  - title: "Watch for follow-up scams"
    body: "The exposed details — names, phone numbers, email addresses — are the raw material for phishing calls, texts and emails. Treat unexpected messages that quote those details with suspicion, and change the password anywhere else you used the same one."
```

The department says the reactivation function is cancelled for good, because most Leisure Link users have already created SmartPLAY accounts, and the legacy Leisure Link data will be permanently removed from the platform. The password-reset function stays disabled while checks run, with a separate announcement promised when it returns. Affected people are being contacted, and the contractor has been asked to investigate in detail and file a report.

## A second hit for the same department

SmartPLAY is the second LCSD system to be broken into in three days. On 25 November the department [said its ticketing platform URBTIX had been illegally accessed](https://www.info.gov.hk/gia/general/202611/25/P2026112500565.htm), with personal data of around 1.3 million users involved. With both systems hit in the same week, the department says it will ask the police to look into whether serious illegal activity lies behind the two incidents.

```faq
items:
  - summary: "Was my SmartPLAY account itself broken into?"
    body: "The department's account so far points to the legacy Leisure Link records held inside SmartPLAY, not to current SmartPLAY accounts. It has not said current account passwords were taken."
  - summary: "Will the legacy data stay in SmartPLAY?"
    body: "No. The department says the reactivation function is cancelled and the Leisure Link data will be permanently removed from the platform."
  - summary: "Who has been told about the breach?"
    body: "The police, the Security Bureau, the Digital Policy Office and the privacy watchdog have all been notified, and the department says arrangements are being made to inform the people affected."
```
