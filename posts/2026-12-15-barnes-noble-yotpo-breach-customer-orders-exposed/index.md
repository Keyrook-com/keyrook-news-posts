---
title: "Barnes and Noble breach at Yotpo exposes customer orders"
summary: "Barnes and Noble told customers on 14 December 2026 that a breach at reviews provider Yotpo exposed names, emails, some phone numbers and order details, but no payment data."
date: 2026-12-15T12:50:00Z
section: breach-watch
tags: [data-breach, phishing, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Yotpo confirmed an outsider accessed an internal system and downloaded shopper data from some merchants."
  - "Barnes and Noble says names, emails, some phone numbers and order details were exposed, not payment data."
  - "Expect phishing that cites a real order. Do not use links in the message to check it."
  - "Yotpo says the access was contained on 14 December and merchants should rotate API keys."
affects:
  - name: "Barnes and Noble"
  - name: "Yotpo"
image:
  file: "barnes-noble-yotpo-breach.jpg"
  alt: "Illustration of a Barnes and Noble bookstore storefront in red and black"
  caption: "Image: BleepingComputer"
sources:
  - url: https://www.yotpo.com/blog/notice-of-security-incident/
    title: "Notice of Security Incident"
    publisher: "Yotpo"
  - url: https://www.bleepingcomputer.com/news/security/barnes-and-noble-discloses-data-breach-exposing-customer-info/
    title: "Barnes and Noble discloses data breach exposing customer info"
    publisher: "BleepingComputer"
  - url: https://www.calcalistech.com/ctechnews/article/esivr5cyu
    title: "Yotpo breach exposes customer data at Barnes and Noble and retailers across Europe"
    publisher: "Calcalist Ctech"
related: [security]
---

A breach at a reviews supplier has turned into a phishing risk for book buyers. Barnes and Noble told customers on **14 December 2026** that Yotpo, the company behind ratings and reviews on bn.com and Paper Source, had suffered a data breach. The bookseller said the data it shares with Yotpo is limited to first and last name, email address and, for some shoppers, a phone number, and that payment data was not part of that set. Its warning went further, though: names, contact details and order details were in the affected data, so a scam message could mention a genuine purchase.

That distinction matters. No card number needs to change hands for this to work. A message that names the right book, the right store and the right customer only has to persuade that customer to tap a delivery link, confirm an address or hand over a password on a lookalike page.

## What Yotpo has confirmed

Yotpo said it first told its merchant customers on 10 December that an outside party claimed to have reached its data. The investigation that followed, run with external specialists including incident response firm Code Blue, confirmed unauthorised access and a download from an internal system. Affected merchants received a report and a list of affected shoppers on 12 December. On 14 December, Yotpo said its experts had confirmed the access was contained, and it advised every merchant customer, not only those named as affected, to rotate Yotpo API keys as a precaution.

The company has not published a total number of shoppers, a start date for the intrusion, or how the attacker got in. Barnes and Noble has not given a customer count either, and no extortion group had claimed the attack when BleepingComputer reported the notice on 15 December. Treat any precise victim total circulating elsewhere as unconfirmed until Yotpo or a merchant publishes one.

Barnes and Noble is also not the only retailer caught in this. Calcalist reported on 15 December that Paper Source, the British brand Filter by Molly-Mae and several Finnish retailers, including cosmetics maker Lumene, have sent their own customer notices. Lumene told its shoppers that names, emails and some phone numbers were involved, while card details, passwords and purchase history were not. The exact fields vary by merchant, because each store shared a different slice of order data with Yotpo.

```timeline
title: "How the Yotpo breach came to light"
items:
  - date: "10 Dec 2026"
    title: "Yotpo alerts merchants"
    body: "The company says an outside party claims to have accessed its data."
  - date: "12 Dec 2026"
    title: "Affected stores get reports"
    body: "Merchants named as affected receive a summary and a list of shoppers."
  - date: "14 Dec 2026"
    title: "Access contained, shoppers warned"
    tone: green
    body: "Yotpo says experts confirmed containment. Barnes and Noble notifies customers the same day."
```

## What was exposed, and what was not

```compare
wide: true
columns:
  - title: "In the exposed data"
    tone: red
    icon: warning
    items:
      - "First and last names of shoppers"
      - "Email addresses, and phone numbers for some customers"
      - "Order and product details, varying by merchant"
  - title: "Not in the exposed data"
    tone: green
    icon: shield-check
    items:
      - "Payment card data, Barnes and Noble says"
      - "Passwords, according to Lumene's notice"
      - "Any confirmed count of affected shoppers, so far"
```

One more visible effect: Barnes and Noble took its Barnes and Noble Press self-publishing site offline in response, leaving authors unable to sign in or manage projects for now. The company has not tied that shutdown to a separate intrusion, and Yotpo says its own platform stayed available throughout.

## How to handle a message that knows your order

```steps
title: "If a delivery or refund message cites your purchase"
items:
  - title: "Leave the link alone"
    body: "Do not tap links, open attachments or reply, however accurate the order detail looks. Accuracy is exactly what this breach supplies."
  - title: "Check through the store directly"
    body: "Open the retailer's site or app yourself, by typing the address or using a saved bookmark, and look at the order there."
  - title: "Never send secrets by message"
    body: "Barnes and Noble says it never asks for passwords or payment details by email or text. A request like that settles the question on its own."
  - title: "Report and delete"
    body: "Forward a suspicious message to the retailer through its official contact route, then delete it. Yotpo asks merchants who hear from the attacker to do the same and not engage."
```

There is no password reset to rush into on the strength of these notices, since passwords were not in the data described so far. The useful moves are narrower: watch the inbox and phone number you used at checkout, be sceptical of order-themed messages for the next few months, and make sure the email account itself has a unique password and two-factor authentication, because that address is now paired with a real name and a real purchase.

Merchants who use Yotpo have a separate job. Rotate the API secret and any loyalty keys, check for the 12 December report if your store was named, and review who inside the business can reach shopper exports. Yotpo says some merchants have already received messages from the outside party; those belong with investigators, not in a negotiation thread.

The open questions are the size of the download and the way in. Until Yotpo answers both, the safest reading is the one Barnes and Noble gave its own customers: assume a convincing message may know what you bought, and verify every order claim somewhere the sender does not control.
