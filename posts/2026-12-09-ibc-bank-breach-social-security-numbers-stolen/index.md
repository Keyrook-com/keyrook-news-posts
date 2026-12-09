---
title: "IBC Bank breach: Social Security numbers stolen after employee impersonation"
summary: "International Bancshares said in a filing on 8 December that attackers impersonating company staff tricked an employee and copied customer names, account numbers, addresses, Social Security numbers and ID numbers from a cloud account."
date: 2026-12-09T13:05:00Z
section: breach-watch
tags: [data-breach, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
points:
  - "International Bancshares, the parent of Texas-based IBC Bank, said attackers impersonating company personnel tricked an employee into giving them access to an offsite cloud account."
  - "The attackers copied customer names, account numbers, home addresses, Social Security numbers and identifying numbers from government-issued ID documents between 25 and 26 November."
  - "The bank found out on 26 November, when the attackers contacted it claiming to hold customer data and demanding money not to publish it."
  - "No customer funds were accessed or put at risk, and the bank's core operating systems were not involved. The company believes the attackers no longer have access."
  - "The company determined the incident was material on 2 December and disclosed it in a US securities filing on 8 December. It will notify regulators and affected customers as required by law."
affects:
  - { name: "International Bank of Commerce" }
image:
  file: "ibc-headquarters.jpg"
  alt: "The corporate headquarters of IBC Bank in Laredo, Texas"
  caption: "Image: Jorgeelopezk / Wikimedia Commons"
sources:
  - url: https://www.sec.gov/Archives/edgar/data/315709/000110465926135614/iboc-20261202x8k.htm
    title: "Form 8-K: Material Cybersecurity Incident"
    publisher: "U.S. Securities and Exchange Commission"
  - url: https://www.abijita.com/international-bancshares-customer-data-breach/
    title: "International Bancshares Discloses Customer Data Theft"
    publisher: "Abijita"
---

A bank in Texas has told US regulators that attackers who pretended to be its own staff tricked an employee and walked away with customer Social Security numbers, bank account numbers and government ID numbers. International Bancshares Corporation, the holding company for International Bank of Commerce (IBC Bank) in Laredo, disclosed the breach in a Form 8-K filed with the US Securities and Exchange Commission on 8 December 2026.

The company found out on 26 November, when the attackers contacted it claiming to hold customer information and demanding money in exchange for not publishing it. The filing says the attackers used sophisticated social engineering: they impersonated company personnel in communications with an employee to gain access to bank and customer information. The access ran from about 25 November, and the data was copied between 25 and 26 November.

```stats
wide: true
caption: "Figures from the company's Form 8-K filing"
items:
  - value: "2 days"
    label: "Access window"
    note: "25 to 26 November 2026"
    tone: red
  - value: "5"
    label: "Kinds of sensitive detail taken"
    note: "Name, account number, address, SSN, ID number"
    tone: red
  - value: "0"
    label: "Customer funds accessed or at risk"
    note: "Core systems were not involved"
    tone: green
```

The records sat in an offsite cloud account that the company describes as having no active use outside the organisation. The attackers did not reach the bank's core operating systems, operations were not disrupted, and the company says at no time were customer funds at risk. As of the filing date, the company believes the attackers no longer have access to the account or the way in that they used.

```timeline
title: "How the breach unfolded"
items:
  - date: "25 Nov 2026"
    title: "Attackers get in"
    body: "Attackers impersonating company personnel contact an employee and gain access to an offsite cloud account holding bank records."
  - date: "25-26 Nov 2026"
    title: "Customer data copied"
    body: "The attackers copy names, account numbers, addresses, Social Security numbers and government-issued ID numbers."
  - date: "26 Nov 2026"
    title: "Extortion demand arrives"
    body: "The company learns of the incident after the attackers contact it, claim to hold customer data and demand money not to publish it. The incident response plan is activated."
  - date: "2 Dec 2026"
    title: "Incident judged material"
    body: "The company determines the incident is material under US securities law and SEC guidance."
  - date: "8 Dec 2026"
    title: "Breach disclosed"
    body: "International Bancshares files a Form 8-K with the SEC describing the incident. Federal law enforcement has been notified."
```

The filing does not say how many customers are affected, whether a payment was made, or whether the stolen records have been published or used for fraud. The company says it is still working out the full scope of the data involved, and that it will notify regulators and affected individuals as required by law. It expects the investigation and clean-up costs to stay contained and does not believe the incident will materially affect its finances.

```callout
tone: yellow
title: "What is still not known"
icon: warning
body: |
  The filing names no attacker and gives no count of affected customers. It does not say whether the ransom was paid, whether the data has surfaced anywhere, or when affected customers will hear from the bank. The company says the investigation is continuing.
```

Social Security numbers and government ID numbers are the dangerous part of this breach. Unlike a password, they cannot be changed easily, and paired with a name, address and bank account number they are enough to open accounts, file false tax returns or impersonate a victim for years.

## What to do now

```steps
title: "If you bank with IBC Bank"
items:
  - title: "Freeze your credit with all three bureaus"
    body: "A freeze at Equifax, Experian and TransUnion is free and stops anyone opening new accounts in your name. Do all three: a freeze at one bureau does not cover the others."
  - title: "Put a fraud alert in place as well"
    body: "If a freeze is not practical right now, a fraud alert tells lenders to take extra steps to verify identity before opening credit."
  - title: "Watch statements and tax records"
    body: "Check bank and card statements for transactions you do not recognise, and watch for unexpected tax documents or a rejected tax return, which can signal identity theft."
  - title: "Expect a letter from the bank"
    body: "The company says it will notify affected individuals as required by law. A real notice will not ask you to pay anything or read out your Social Security number over the phone."
  - title: "Verify unexpected contact through official channels"
    body: "Do not act on a call, text or email claiming to be from the bank about this breach. Contact IBC Bank through the number on its website or on your card."
```

The case is a reminder that the weakest link is often a convincing message, not a technical flaw. The attackers never needed to break into the bank's systems: impersonating a colleague in a message to one employee was enough to reach the account holding customer records.
