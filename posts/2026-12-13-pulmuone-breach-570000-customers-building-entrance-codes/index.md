---
title: "Pulmuone breach exposes 570,000 customers and building entrance codes"
summary: "Pulmuone said on 12 December 2026 that data on about 570,000 Shop Pulmuone customers was viewed after illegal access on 9 December, including encrypted passwords and some building entrance codes."
date: 2026-12-13T12:55:00Z
section: breach-watch
tags: [data-breach, passwords, privacy, phishing]
layout: feature
accent: red
kicker: "Confirmed breach"
toc: true
points:
  - "Pulmuone disclosed the breach on 12 December 2026 through a Shop Pulmuone notice and text messages to customers."
  - "About 570,000 people are affected: roughly 162,000 members, 14,000 gift recipients and 393,000 dormant members."
  - "Fields that may have been viewed include IDs, encrypted passwords, names, phone numbers, emails, birth dates and addresses."
  - "Building entrance codes were at risk only for customers who saved one in delivery details, about 5,800 people in Korean reporting."
  - "Change the Shop Pulmuone password, any reused password elsewhere, and any saved building entrance code."
affects:
  - { name: "Shop Pulmuone" }
  - { name: "Pulmuone" }
image:
  file: "pulmuone-headquarters-sign.jpg"
  alt: "An illuminated Pulmuone sign at the company headquarters in Seoul"
  caption: "Image: Korea JoongAng Daily"
sources:
  - url: https://prod.chosunbiz.com/en/en-retail/2026/12/12/TKPRIE3F45HSPATT2JG7M3AN4U/
    title: "Pulmuone reports data breach affecting 570,000 customers"
    publisher: "ChosunBiz"
  - url: https://theradar.co.kr/en/article/20261213000001
    title: "Pulmuone Data Breach Hits 570,000 People, Following LF Mall, Lotte On and CU"
    publisher: "The Radar"
  - url: https://www.koreajoongangdaily.com/business/data-leak-damage-control/13020276
    title: "Pulmuone says personal data of 570,000 customers was leaked"
    publisher: "Korea JoongAng Daily"
related: [security]
---

Pulmuone has confirmed that personal information belonging to about 570,000 customers of its official online store, Shop Pulmuone, was exposed. The South Korean food company told customers on 12 December 2026 through a notice on the store website and individual text messages, three days after an outsider reached its systems.

In a notice issued in the name of chief executive Lee Woo-bong, Pulmuone said it found at about 8:32 p.m. on 9 December that someone outside the company had entered its systems illegally and looked up customer records without permission. The company has not said how that access was gained, who was behind it, or whether the records have been misused.

```stats
wide: true
caption: "Figures from Pulmuone's 12 December 2026 customer notice"
items:
  - value: "570,000"
    label: "People affected"
    note: "Members, gift recipients and dormant accounts combined"
    tone: red
  - value: "393,000"
    label: "Dormant members"
    note: "About seven in ten of those affected"
  - value: "9 Dec"
    label: "Illegal access found"
    note: "At about 8:32 p.m. Korea time"
  - value: "5,800"
    label: "Entrance codes"
    note: "Approximate figure in Korean reporting"
    tone: yellow
```

## Who is in the affected group

The largest share is not active shoppers. Pulmuone put the group at about 162,000 regular members, about 14,000 people connected with its gift service, and about 393,000 dormant members. Dormant accounts are easy to forget, which is part of the risk here: a customer who has not ordered for a long time may still have an old password, address and phone number on file, and may be slower to act on a warning text.

Gift recipients matter for a different reason. Some of them entered delivery details to receive a parcel without becoming regular shoppers, so their names and addresses were held by a store they may never have chosen to join.

## What may have been viewed

Pulmuone listed every category that could have been exposed, and warned that the actual fields differ from person to person. The list covers account IDs, encrypted passwords, names, phone numbers, email addresses, dates of birth, gender and home addresses.

The most sensitive item is narrower. Shared building entrance codes that customers had typed into delivery information, including for gift deliveries, may also have been viewed. Korean reporting put that subset at about 5,800 people, not the full 570,000. An entrance code on its own opens a shared door; paired with a name and home address from the same record, it tells a stranger exactly which building the code belongs to. That pairing is why Pulmuone singled the codes out in its advice.

The passwords were described as encrypted. Pulmuone has not explained the method, so the safe assumption is the usual one: a weak password, or one reused on other sites, should be treated as at risk even when it was not stored in plain text.

```compare
wide: true
columns:
  - title: "May have been viewed"
    tone: red
    icon: warning
    items:
      - "Account IDs and encrypted passwords"
      - "Names, phone numbers and email addresses"
      - "Dates of birth, gender and home addresses"
      - "Saved building entrance codes, for a subset of customers"
  - title: "Not yet explained"
    tone: yellow
    icon: eye
    items:
      - "How the outsider entered the systems"
      - "Who was behind the access"
      - "Whether any record has been misused"
      - "Exactly which fields were viewed for each person"
```

## What Pulmuone says it has done

The company said it blocked the route used for the access, carried out emergency security measures and set up new servers. It reported the incident to the relevant authorities, including the Personal Information Protection Commission and the Korea Internet and Security Agency, and said it would cooperate with their investigation while reviewing access permissions and personal information management across its systems.

Pulmuone also pointed affected customers to compensation and statutory damages under South Korea's Personal Information Protection Act, and to dispute mediation through the Personal Information Dispute Mediation Committee.

## What customers should do now

```steps
title: "Protect your account and your building"
items:
  - title: "Change the store password first"
    body: "Open Shop Pulmuone through its official site or app, not through a link in a text message, and set a new password that is not used anywhere else."
  - title: "Change every reused password"
    body: "If the same password protects email, banking, shopping or social accounts, change those too, starting with email, because email resets everything else."
  - title: "Replace a saved entrance code"
    body: "If a building entrance code was saved in delivery details, ask building management to change the shared code and update the delivery note afterwards."
  - title: "Treat breach messages as untrusted"
    body: "Pulmuone warned about texts, calls and emails impersonating the company. Do not enter personal details on a page reached from such a message."
  - title: "Watch for targeted scams"
    body: "Names, addresses, birth dates and phone numbers make voice phishing and delivery scams far more convincing. Verify requests through numbers and sites already known to you."
```

The breach is the latest in a run of Korean retail incidents disclosed in December, but its lesson is specific. Delivery notes feel temporary, yet a building code saved for a courier can sit in a retail database for years, next to the address it unlocks. Until Pulmuone explains how its systems were entered, customers who saved such a code should assume it needs changing, not just their password.
