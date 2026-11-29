---
title: "Octopus payment system hit by cyberattack: customer photos and merchant contacts exposed"
summary: "Octopus Cards confirmed on 27 November that a cyberattack exposed names and photographs of about 7,500 customers and contact details of 22,000 merchants. Cards and wallets still work, and no card numbers were taken."
date: 2026-11-28T09:00:00Z
section: breach-watch
tags: [octopus, hong-kong, breach, contactless-payments]
layout: standard
accent: red
kicker: "Breach"
toc: true
pointsTitle: "In short"
points:
  - "Octopus detected the attack on the morning of 27 November and says it moved quickly to contain it."
  - "About 7,500 customers had names and photographs exposed; some also had automatic top-up details exposed."
  - "About 22,000 merchants had contact people's names, job titles, email addresses and phone numbers exposed."
  - "No credit card numbers or bank account details were exposed, and no customer has lost money so far."
  - "Cards, Mobile Octopus and Octopus Wallet keep working as normal."
image:
  file: "octopus-selling-machine.jpg"
  alt: "An Octopus card selling machine at Hong Kong West Kowloon Station"
  caption: "Image: LN9267 / Wikimedia Commons"
sources:
  - url: "https://www.octopus.com.hk/tc/corporate/media/press-releases/2026/20261127.html"
    title: "八達通就資訊保安事件作出通知"
    publisher: "Octopus Cards Limited"
  - url: "https://www.thestandard.com.hk/news/article/349883/Octopus-cyberattack-exposes-data-of-7500-customers-and-22000-merchants"
    title: "Octopus cyberattack exposes data of 7,500 customers and 22,000 merchants"
    publisher: "The Standard"
  - url: "https://news.rthk.hk/rthk/en/component/k2/1879534-20261127.htm"
    title: "Personal data of 7,500 Octopus users leaked"
    publisher: "RTHK"
related: [security]
---

Octopus Cards Limited, the company behind Hong Kong's contactless payment card, said on 27 November that it had detected a cyberattack on its systems that morning. The incident reached two very different groups of people, and the company has been careful to describe them separately: individual customers on one side, and the shops and businesses that accept Octopus on the other. The figures should not be added together into a single count of "customers" — a merchant contact is not a cardholder.

Octopus is woven into daily life in Hong Kong. Its cards and phone wallets pay for trains, buses, ferries, groceries, meals and parking, handling more than 15 million transactions a day across roughly 190,000 acceptance points. That scale is why a breach at the company matters even when the payment cards themselves keep working.

```stats
wide: true
caption: "Figures from Octopus Cards Limited, 27 November 2026"
items:
  - value: "7,500"
    label: "Customers affected"
    note: "Names and photographs exposed"
    tone: red
  - value: "22,000"
    label: "Merchants affected"
    note: "Business contact details exposed"
    tone: yellow
  - value: "0"
    label: "Card numbers exposed"
    note: "No bank account details either"
    tone: green
  - value: "15M+"
    label: "Transactions a day"
    note: "Across about 190,000 acceptance points"
    tone: blue
```

## What was exposed

```compare
wide: true
columns:
  - title: "About 7,500 customers"
    tone: red
    icon: lock
    items:
      - "Names and photographs"
      - "For some, Automatic Add Value Service details: the bank identification code and the automatic top-up amount"
  - title: "About 22,000 merchants"
    tone: yellow
    icon: bell
    items:
      - "Contact persons' names and job titles"
      - "Email addresses and telephone numbers"
```

The customer records are the more sensitive half of the incident. A name paired with a photograph is useful for impersonation, and for the customers whose automatic top-up details were involved, the record also shows which bank the top-up comes from and how much is added each time. Octopus has not said how many of the 7,500 fall into that smaller group.

The merchant records are business contact details rather than payment data: the name, job title, email address and phone number of the person a shop or company lists as its Octopus contact. That is the kind of information that feeds targeted phishing — a message that knows your name, your role and your company is far easier to trust than a generic one.

## What stayed safe

Octopus stressed that no credit card numbers and no bank account details were exposed, and that it has found no customer financial loss so far. Physical Octopus cards, Mobile Octopus and Octopus Wallet all keep working, core services are running normally, and balances in cards and wallets remain protected. A small number of extra features may be briefly unavailable while the company keeps its precautionary measures in place; it has not said which ones.

## What Octopus has not said

The company's notice leaves the important questions open. It has not said how the attacker got in, which system held the data, or whether the information was copied out rather than only viewed. No attacker has been named, and no group has publicly claimed the attack. Octopus says it is running a full investigation, has notified the relevant authorities, and will contact the people affected directly by email or text message.

## What to do now

```steps
title: "If you use Octopus"
items:
  - title: "Watch your accounts"
    body: "Look for activity you do not recognise on your Octopus card, wallet or linked bank account, and report anything odd to your bank as well as to Octopus."
  - title: "Treat unexpected Octopus messages with suspicion"
    body: "Be wary of calls, text messages, emails or links that claim to be from Octopus, especially any that press you to act quickly."
  - title: "Never hand over details to a caller"
    body: "Do not give personal, account or verification details to anyone who calls claiming to represent Octopus, even if they know your name."
  - title: "Use the official enquiry lines"
    body: "Customers can call 2266 2222 and press 6 after choosing a language. Merchants can call 2266 2388."
```

```callout
tone: yellow
title: "A photo and a name are enough to start a scam"
icon: warning
body: |
  The exposed data does not include passwords or card numbers, so nobody can spend from your card with it. What it does give a scammer is the raw material for a convincing message: your name, your face, and — for merchants — your job title and work email. The defence is simple: Octopus will not ask you for verification details by phone, text or email, so treat any such request as a fake.
```

## A third disclosure in three days

The Octopus incident is the third Hong Kong breach disclosure in three days, after ticketing platform URBTIX on 25 November and the government's SmartPLAY sports booking platform on 27 November. The three incidents are separate — different organisations, different systems, different data — but together they make for a rough week for anyone in Hong Kong wondering how many places hold a copy of their name and phone number. Each disclosure is a reminder to check what any one service knows about you, and to assume that a scammer may soon know it too.

Read the company's own notice on the [Octopus press release page](https://www.octopus.com.hk/tc/corporate/media/press-releases/2026/20261127.html) for the full statement in Chinese.
