---
title: "Coinbase breach at ID checker Au10tix exposed identity documents"
summary: "Coinbase said on 18 December 2026 that identity checker Au10tix was breached; a Texas filing lists 17,382 people, with names, birth dates, ID numbers and links to ID and selfie images."
date: 2026-12-19T00:56:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Coinbase confirmed on 18 December 2026 that some customer data was involved in a breach at Au10tix."
  - "A Texas filing lists 17,382 people; the notice names ID numbers, birth dates and links to ID images."
  - "Coinbase says funds, logins, Social Security numbers and bank or payment details were not accessed."
  - "Au10tix found unauthorised access on 25 November 2026 and says the flaw was fixed within hours."
  - "Coinbase has stopped sending data to Au10tix and moved identity checks to another provider."
affects:
  - { name: "Coinbase", logo: coinbase }
  - { name: "Au10tix" }
sources:
  - url: https://crypto.news/coinbase-au10tix-customer-data-breach/
    title: "Coinbase drops identity verification provider after customer data breach"
    publisher: "crypto.news"
  - url: https://claimmoney.com/data-breach/coinbase-2026/
    title: "Coinbase data breach reported Dec 2026: 17,382 people"
    publisher: "Claim"
related: [security]
---

Coinbase has cut ties with identity verification provider Au10tix after a breach at the vendor exposed records belonging to some exchange customers. Coinbase confirmed the incident on 18 December 2026 and said notices had gone directly to a small group of potentially affected customers.

Public filings give the incident a sharper outline than the company statement. A Texas Attorney General report published on 18 December lists 17,382 people. The customer notice described in that reporting says the accessed material included names, details from government identity documents such as ID numbers and dates of birth, and links that could be used to view the ID image and the photo submitted for verification.

## A vendor breach, not a Coinbase systems breach

Coinbase says the incident was limited to Au10tix systems and also involved data tied to other Au10tix clients. Its own systems and customer funds remain secure, according to the company, and no Social Security numbers, payment or bank information, or login credentials were accessed.

That boundary matters for immediate account safety: the breach does not by itself hand an attacker a Coinbase password. The longer-term risk sits in the identity material. A name, birth date, licence or passport number and document image cannot be rotated like a password, and together they can support impersonation, account recovery attempts and highly convincing phishing.

```stats
wide: true
caption: "Figures from the Texas filing and company statements"
items:
  - value: "17,382"
    label: "People in Texas filing"
    note: "Published 18 December 2026"
    tone: red
  - value: "25 Nov"
    label: "Au10tix found access"
    note: "Flaw fixed within hours, vendor says"
    tone: yellow
  - value: "18 Dec"
    label: "Coinbase confirmed"
    note: "Customers notified directly"
    tone: blue
```

## How Au10tix says the attacker got in

Au10tix published its own update on 5 December, without naming Coinbase. The vendor said it identified unauthorised access to identity verification data on 25 November through a vulnerability in its platform. Its investigation found that the attack began with legitimate verification links issued through one customer account, then used the flaw to reach information tied to a limited number of other customer organisations.

Au10tix says the vulnerability was repaired within hours, an independent cybersecurity firm completed a forensic review, and authentication, access controls and monitoring were strengthened. It has not published a total across all clients or a full list of fields for every affected verification.

Coinbase says it has stopped providing data to Au10tix, transferred identity verification to another service, and took additional action to safeguard customer information still held by the vendor. Its public vendor list, updated on 15 December, no longer names Au10tix.

## What affected customers should watch for

The notice letter offers free credit monitoring and identity protection through IDX, with an enrollment deadline of 18 March 2027, according to the filing summary. Customers who received a letter should use the personal enrollment code in that letter and keep the notice with identity documents.

Even without a letter, caution is sensible for anyone who verified identity through Coinbase and then receives unexpected contact quoting personal details. Correct information is not proof that a caller or message is genuine, because document data is exactly what this breach put at risk.

```callout
tone: yellow
title: "Coinbase will not need a verification code from you"
icon: shield-check
body: |
  Treat calls, texts and emails asking for a sign-in code, password or
  new identity document as suspect. Open the Coinbase app or type the
  address by hand instead of following a link in the message.
```

## What to do now

```steps
title: "Steps for Coinbase customers"
items:
  - title: "Check for a direct notice"
    body: "Coinbase says potentially affected customers were contacted directly, and Texas lists postal mail as the notice method. Read the letter for the exact data involved and the monitoring offer."
  - title: "Enroll before the deadline"
    body: "Use the personal code in the notice to enroll in the offered IDX monitoring by 18 March 2027. Keep the confirmation and the original letter."
  - title: "Consider a credit freeze"
    body: "A freeze with Equifax, Experian and TransUnion makes new credit in a stolen name harder to open. It does not affect use of existing accounts."
  - title: "Harden the exchange account"
    body: "Use a unique password and a passkey or authenticator app where available. Review active sessions, authorised devices and withdrawal address controls."
  - title: "Verify unexpected contact independently"
    body: "Do not share codes or documents with a caller who quotes a birth date or ID number. Contact Coinbase through the app or an address typed by hand."
  - title: "Watch for identity misuse"
    body: "Review bank, card and credit reports for accounts or checks that were not requested, and dispute unfamiliar entries promptly."
```

## The wider supplier problem

Identity checks require customers to hand over the documents they are told to protect most carefully, often to a company whose name appears only in a privacy notice. When that supplier is breached, the customer cannot simply choose a new birth date or face.

Coinbase has answered the immediate vendor question by moving checks elsewhere. The remaining questions are how many people were affected across every Au10tix client, how long verification records were retained, and whether the links to document images were protected strongly enough. Those answers will decide whether this stays a contained vendor incident or becomes a broader identity theft risk.
