---
title: "Trezor breach grows to 114,133 customers, home addresses and phishing texts"
summary: "Trezor said on 14 December 2026 that shipping partner Skladon leaked 114,133 more customer records with names, home addresses, phones and order details."
date: 2026-12-15T00:50:00Z
section: breach-watch
tags: [data-breach, phishing, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Trezor updated its Skladon breach notice on 14 December 2026 with 114,133 customers in two further datasets."
  - "Names, phone numbers, delivery addresses, emails and order details were exposed, including the device bought."
  - "Most records are older orders, mainly from 2021, that Skladon should have anonymized but had kept."
  - "Wallet backups, PINs and passphrases were not involved, but phishing texts using real order details have begun."
affects:
  - { name: "Trezor" }
image:
  file: "trezor-shipping-data-breach.jpg"
  alt: "Shipping data breach wording beside an orange parcel box outline on a dark background"
  caption: "Trezor's notice graphic for the Skladon shipping breach. Image: Trezor"
sources:
  - url: https://trezor.io/blog/news/data-breach-at-trezor-shipping-partner-skladon
    title: "Data breach at Trezor shipping partner, Skladon"
    publisher: "Trezor"
  - url: https://crypto.news/trezor-skladon-data-breach-114133-customers/
    title: "Trezor data breach hits 114,133 customers in Skladon leak"
    publisher: "crypto.news"
related: [security]
---

A hardware wallet is meant to keep coins away from the internet. The delivery record for that wallet has now become the risk. Trezor said on **14 December 2026** that its shipping partner Skladon confirmed two further leaks of customer order data, covering **114,133 customers** whose names, phone numbers, home delivery addresses, email addresses and order details were exposed.

The update widens a breach Trezor first disclosed in November, when about 27,000 orders placed between 9 August and 7 November 2026 were affected. The two datasets confirmed on 9 and 13 December sit outside that window, and Trezor has not published a single combined total.

```stats
caption: "The two datasets Trezor confirmed on 14 December 2026"
items:
  - value: "114,133"
    label: "customers in the new datasets"
    tone: red
  - value: "10,169"
    label: "ordered 8 November to 4 December 2026"
    tone: yellow
  - value: "103,964"
    label: "older orders, mostly from 2021"
    tone: blue
  - value: "24 hours"
    label: "new Skladon retention after delivery"
    tone: green
```

## What leaked, and what did not

Both datasets hold the same fields: name, phone number, delivery address, email address and order details, down to which product was bought. For a crypto customer that combination is unusually pointed. A scammer who can quote a real name, a street address and the exact wallet model sounds like support staff, and the address also signals that crypto hardware was delivered to that home.

Trezor says wallet backups, PINs and passphrases were not involved, and neither company ever holds them. Its own systems were not compromised, according to the notice. The danger is therefore not a drained wallet by itself. The danger is a convincing call, text, email or letter that talks an owner into typing a wallet backup somewhere it should never go.

```callout
tone: red
title: "A backup request is the scam"
icon: warning
body: |
  Trezor says it never cold-calls customers and never asks for a wallet backup. Any message about an order that asks for backup words, a PIN or a passphrase is fraudulent, however accurate the order details sound.
```

## The 2021 records should not have existed

The larger dataset is the harder one to excuse. Trezor says the 103,964 older orders, mostly from 2021, had not been anonymized even though its data policy required deletion or anonymization. Records kept years beyond their purpose turned a shipping partner incident into a much larger exposure.

Trezor also notified 7,161 customers who chose Anonymous Pickup. For that group the home address and phone number were never in the data, and for most the real name was absent too, leaving the order name, email address and order details. German Discreet Pickup is the exception, because shipping there requires a real name.

Skladon now keeps order data for 24 hours after delivery, down from 90 days, and Trezor says new security measures are in place with its security team. Skladon's investigation is still running, so the figures may change again.

```timeline
title: "How the Skladon breach unfolded"
items:
  - date: "7 Nov 2026"
    title: "Unauthorized access at Skladon"
    tone: red
    body: "The breach at the shipping partner took place, Trezor later said."
  - date: "15 Nov 2026"
    title: "Skladon tells Trezor"
    body: "Skladon notified Trezor about access to systems holding customer shipping data."
  - date: "Nov 2026"
    title: "About 27,000 orders disclosed"
    tone: yellow
    body: "The first notice covered orders placed between 9 August and 7 November 2026."
  - date: "9 and 13 Dec 2026"
    title: "Two more datasets confirmed"
    tone: red
    body: "Skladon confirmed further leaks covering recent orders and older records from mainly 2021."
  - date: "14 Dec 2026"
    title: "114,133 customers, emails sent"
    body: "Trezor updated its notice and emailed every confirmed affected customer it could reach."
```

## Phishing has already started

Some customers have already received phishing text messages that use their name and the hardware wallet they bought, and scam calls were reported after the November disclosure. Trezor warns about contact by phone, text, email and post, and about physical security where an address is tied to crypto ownership. Anyone who receives a threat should contact local police first, the company says.

```steps
title: "What affected customers should do now"
items:
  - title: "Check for Trezor's email, then verify it yourself"
    body: "Trezor emailed confirmed affected customers on 14 December. Do not follow links in any message about the breach; type the support address into a browser yourself."
  - title: "Treat order contact as hostile"
    body: "A caller or texter who knows the device model and delivery address has proved nothing. Hang up and reach support through the official site."
  - title: "Never enter backup words"
    body: "Wallet backup words belong only on the device itself during recovery, never on a website, in an app prompt from a message, or read aloud to support."
  - title: "Reduce what an address reveals"
    body: "Avoid public posts linking a home address to crypto holdings, and consider anonymous pickup or a parcel locker for future hardware orders."
  - title: "Watch phone and email accounts"
    body: "The leaked phone and email pair invites SIM-swap and account-recovery attempts, so lock both down with strong, unique passwords and passkeys where offered."
```

The lasting lesson reaches past one wallet maker. Order data feels mundane beside private keys, yet name plus address plus product is exactly the material a targeted scam needs. Short retention and anonymous delivery are not paperwork details; in this breach they are the difference between 10,169 recent records and more than 100,000 customers pulled back into risk from orders placed five years ago.
