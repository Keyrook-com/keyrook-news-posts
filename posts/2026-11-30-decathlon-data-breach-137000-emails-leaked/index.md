---
title: "Decathlon breach exposes 137,535 customer emails from French online orders"
summary: "Decathlon confirmed a breach at an external partner exposed 137,535 customer email addresses from French online orders, with names, phone numbers and delivery details dating back to 2021."
date: 2026-11-30T06:05:00Z
updated: "2026-12-01T18:00:00Z"
section: breach-watch
tags: [breach, decathlon, phishing, france, retail]
layout: standard
accent: red
kicker: "Black Friday season"
pointsTitle: "In short"
points:
  - "137,535 email addresses were exposed, alongside names, phone numbers and postal addresses."
  - "Passwords and bank details were not in the stolen files, Decathlon said."
  - "The files include order and delivery details going back to 2021, including notes left for couriers."
  - "Expect phishing messages that quote real order details — check before clicking anything."
affects:
  - { name: Decathlon }
image:
  file: "decathlon-store.jpg"
  alt: "A Decathlon sports store front with the retailer's blue branding"
  caption: "Image: Windmemories / Wikimedia Commons"
sources:
  - url: https://haveibeenpwned.com/Breach/Decathlon
    title: "Decathlon Data Breach"
    publisher: "Have I Been Pwned"
  - url: https://www.redpacketsecurity.com/decathlon-137-535-breached-accounts/
    title: "Decathlon - 137,535 breached accounts"
    publisher: "RedPacket Security"
  - url: https://en.hacks.gr/diarroi-prosopikon-dedomenon-pelaton-epivevaionei-i-decathlon/
    title: "Decathlon confirms leak of customer personal data"
    publisher: "Hacks.gr"
---

French sporting goods retailer Decathlon has confirmed that customer data from its French online store was taken from a partner's systems and posted on a hacking forum. The files cover shoppers who ordered through decathlon.fr, and some records go back to 2021. [Have I Been Pwned](https://haveibeenpwned.com/Breach/Decathlon) added the incident to its database on 29 November, listing 137,535 affected email addresses.

```stats
wide: true
caption: "Figures from Have I Been Pwned and analysis of the leaked files"
items:
  - value: "137,535"
    label: "Email addresses exposed"
    tone: red
  - value: "163,646"
    label: "Contact and delivery records"
    tone: red
  - value: "255,011"
    label: "Order lines in a separate file"
    tone: yellow
  - value: "2021"
    label: "Earliest records in the files"
    tone: neutral
```

## How it unfolded

```timeline
title: "From partner systems to a hacking forum"
items:
  - date: "22 Nov 2026"
    title: "Customer data accessed"
    body: "An attacker reached customer data held on the infrastructure of an outside partner used by Decathlon France."
  - date: "23 Nov 2026"
    title: "Files posted online"
    body: "The files appeared on the PwnForums hacking forum, posted by an account using the name 4me1."
  - date: "29 Nov 2026"
    title: "Breach listed publicly"
    body: "Have I Been Pwned added the incident to its database, listing 137,535 affected email addresses."
```

Decathlon said the breach did not happen on its own central systems, but on a partner's infrastructure. The retailer said it has blocked the unauthorised access, will email the customers affected, and plans to notify the CNIL, France's data protection authority.

## What was in the files

```compare
wide: true
columns:
  - title: "Exposed"
    tone: red
    icon: warning
    items:
      - "Names, email addresses and phone numbers"
      - "Postal addresses"
      - "Order details and delivery information"
      - "Delivery notes left for couriers"
  - title: "Not exposed"
    tone: green
    icon: shield-check
    items:
      - "Passwords, according to Decathlon"
      - "Bank or card details, according to Decathlon"
```

Analysis of the files found 163,646 contact and delivery records holding 137,535 distinct email addresses, plus a separate file with 255,011 order lines. Some of the material dates back to 2021, which means the files describe years of real shopping history rather than a single recent order.

```chart
type: hbar
title: "Scale of the leaked files"
unit: records
source: "Have I Been Pwned and FrenchBreaches analysis"
labels: [Emails, Contact records, Order lines]
series:
  - name: "Records"
    values: [137535, 163646, 255011]
```

## Why the timing makes it worse

The leak landed right in the Black Friday shopping rush, when inboxes are already full of order confirmations, shipping updates and delivery notices. That is exactly the noise a fake message needs. With genuine order history in hand, a scammer can write to a customer by name, mention a real product they bought, quote their address, and even repeat the delivery note they left for the courier. A message that specific is easy to trust and hard to spot.

```callout
tone: red
title: "Delivery messages deserve a second look"
icon: warning
body: |
  Be extra careful with any message about a failed delivery, a missed parcel or an order that needs confirming. Go to the retailer's site or the courier's site yourself instead of following a link in the message, and never type payment or login details into a page that a text or email sent you to.
```

## What to do now

```steps
title: "Three checks for Decathlon shoppers"
items:
  - title: "Check your email address"
    body: "Search your address on [Have I Been Pwned](https://haveibeenpwned.com/) to see whether it appears in this breach."
  - title: "Treat delivery messages with suspicion"
    body: "Do not click links in unexpected messages about orders or parcels, and do not hand over codes, passwords or payment details through them."
  - title: "Sort out reused passwords"
    body: "There is no need to change a Decathlon password because of this breach, since passwords were not exposed. If the same password is used anywhere else, change it there and turn on two-factor authentication."
```

```faq
items:
  - summary: "Do I need to change my Decathlon password?"
    body: "No. Decathlon said passwords were not among the data taken, so a password change is not needed for this incident alone. The risk here is phishing, not account takeover through a stolen password."
  - summary: "Will Decathlon contact me?"
    body: "Decathlon said it will email the customers affected and will notify the CNIL. A genuine message from the retailer will not ask for passwords, payment details or verification codes."
  - summary: "Why are delivery notes a problem?"
    body: "Notes left for couriers often include gate codes, drop-off instructions or a phone number. In a scammer's hands, those details make a fake delivery message look like it comes from someone who really handled the parcel."
```
