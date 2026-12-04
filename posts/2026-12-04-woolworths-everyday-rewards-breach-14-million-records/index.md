---
title: "Woolworths confirms Everyday Rewards database breach holding 14 million records"
summary: "Woolworths said on 4 December 2026 that criminals got into a customer database holding about 14 million Australian records. Names, birth dates, addresses and card numbers were accessed; passwords and payment details were not."
date: 2026-12-04T12:30:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
points:
  - "Criminals got into a Woolworths customer database holding about 14 million Australian member and customer records."
  - "Names, birth dates, home addresses, email addresses, phone numbers and Everyday Rewards card numbers were accessed. How many people are affected is still being counted."
  - "Passwords, payment card details, bank details and ID documents were not touched. Customers in New Zealand are not affected."
  - "The Everyday Rewards app and website are restricted while the database stays offline. Shops and online ordering work as usual."
affects:
  - { name: "Woolworths Group" }
image:
  file: "woolworths-store-bentleigh.jpg"
  alt: "A Woolworths supermarket storefront in Bentleigh, Victoria, with the green apple logo above the entrance"
  caption: "Image: Celco85 / Wikimedia Commons"
sources:
  - url: https://www.woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2026/woolworths-group-cyber-incident.html
    title: "Woolworths Group Investigating cyber security incident"
    publisher: "Woolworths Group"
  - url: https://www.bleepingcomputer.com/news/security/woolworths-discloses-data-breach-affecting-14-million-australians/
    title: "Woolworths discloses data breach affecting up to 14 million Australians"
    publisher: "BleepingComputer"
  - url: https://www.theregister.com/cyber-crime/2026/12/04/woolworths-suspends-loyalty-program-as-14-million-members-pii-compromised/5314540
    title: "Woolworths suspends loyalty program as 14 million members' PII compromised"
    publisher: "The Register"
  - url: https://aapnews.aap.com.au/news/woolworths-hit-by-cyber-attack-hours-after-court-ruling
    title: "Woolworths hit by cyber attack hours after court ruling"
    publisher: "AAP"
---

Australia's biggest supermarket chain has confirmed a break-in at its customer database, days before Christmas shopping peaks. Woolworths Group said on Friday 4 December 2026 that criminals reached a database holding about 14 million Australian member and customer records, roughly half the country's population. The company has not yet said how many people are actually affected, only that the count is under way. Fourteen million is the size of the database, not a confirmed victim count.

The database sits behind Everyday Rewards, the loyalty scheme members use to collect points at Woolworths supermarkets and partner businesses. The fields the intruders reached are the raw material of identity fraud: a full name, a birth date and a home address, plus the email address and phone number needed to reach the person afterwards. The loyalty card number was in the mix too.

```stats
wide: true
caption: "Figures from Woolworths Group and BleepingComputer"
items:
  - value: "14M"
    label: "Records in the database"
    note: "People actually affected still being counted"
    tone: red
  - value: "6"
    label: "Kinds of personal detail accessed"
    note: "Name, birth date, address, email, phone, card number"
    tone: yellow
  - value: "0"
    label: "Passwords or payment details taken"
    note: "Cards, bank details and ID documents untouched"
    tone: green
```

## What was taken, and what was not

```compare
wide: true
columns:
  - title: "What was accessed"
    tone: red
    icon: warning
    items:
      - "First name and surname"
      - "Date of birth"
      - "Home address"
      - "Email address"
      - "Phone number"
      - "Everyday Rewards card number"
  - title: "What was not touched"
    tone: green
    icon: shield-check
    items:
      - "Credit card information"
      - "Bank details"
      - "Passwords"
      - "Drivers licences and passports"
      - "Records of customers in New Zealand"
```

Woolworths has restricted access to the Everyday Rewards app and website as a precaution, to protect customer data and points balances. The database itself has been contained and will stay offline until the investigation ends. Shops and online ordering are open as usual, and customers can still scan their card and earn points.

```timeline
title: "How the breach unfolded"
items:
  - date: "3 Dec 2026"
    title: "Unusual activity spotted"
    body: "Australian news reports say Woolworths spotted unusual activity on Thursday night."
  - date: "4 Dec 2026"
    title: "Breach confirmed and disclosed"
    body: "Woolworths confirms the break-in on Friday morning and tells the stock exchange and customers the same day. The database is taken offline and Everyday Rewards access is restricted."
  - date: "4 Dec 2026"
    title: "Regulators notified"
    body: "The Australian Cyber Security Centre and the Office of the Australian Information Commissioner are told, and outside cybersecurity specialists are brought in to investigate."
```

## What to do now

```steps
title: "If you have an Everyday Rewards account"
items:
  - title: "Expect phishing that knows your name"
    body: "The leaked fields let scammers address you by name, quote your birth date and mention your loyalty card. Treat any message about the breach, your points or a refund with suspicion."
  - title: "Do not click links in breach messages"
    body: "Woolworths says it will never ask for a password, or ask anyone to click a link and share data. Open the Everyday Rewards app or website yourself once access returns, or contact Woolworths through its published channels."
  - title: "Change a password you use elsewhere"
    body: "Passwords were not part of this breach. Even so, if the password on the Everyday Rewards account is one used anywhere else, change it on those other accounts."
  - title: "Check the points balance when access returns"
    body: "Access is restricted to protect points balances. When the app and website reopen, check the balance and recent activity, and tell Woolworths about anything unfamiliar."
  - title: "Report scam messages"
    body: "Forward scam texts and emails to Scamwatch, Australia's scam-reporting service, so the messages can be tracked and blocked."
```

The disclosure lands in a rough week for Australian retail. Two days earlier, Dan Murphy's confirmed unauthorised access to its My Dan's membership platform, affecting under 0.5 per cent of its members. Coles, the second-largest grocer, is working to secure its own network after a separate incident disclosed in November, with no customer data known to have been taken. Woolworths has not named a threat actor, and chief executive Amanda Bardwell said no ransom demand had been received so far. No known criminal group has claimed the breach.

Woolworths says it is notifying all customers about the incident, and will update affected customers directly as the investigation goes on. The company's [statement](https://www.woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2026/woolworths-group-cyber-incident.html) carries the full list of what was accessed and what was not, plus answers to common questions.
