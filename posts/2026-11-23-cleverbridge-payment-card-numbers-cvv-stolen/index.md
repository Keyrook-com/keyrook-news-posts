---
title: "Cleverbridge breach exposed card numbers and CVV codes"
summary: "Cleverbridge said that an attacker copied payment card data from its platform, including card numbers, expiry dates and CVV codes. It found the intrusion on 4 November and began notifying people on 20 November."
date: 2026-11-23T15:15:00Z
updated: 2026-11-23T15:20:00Z
section: breach-watch
tags: [data-breach, payment-cards, phishing]
points:
  - "An attacker copied payment card data from Cleverbridge, including card numbers, expiry dates and CVV codes."
  - "Cleverbridge found the intrusion on 4 November and began notifying affected people on 20 November."
  - "The letters come from TransUnion Cyberscout, not Cleverbridge — read them, and never send card details by email, phone or text."
affects:
  - { name: Cleverbridge }
image:
  file: "main.png"
  alt: "Timeline of the Cleverbridge breach and what was copied"
  caption: "Found 4 November, notifications from 20 November. Card numbers, expiry dates and CVV codes were copied."
sources:
  - url: https://grow.cleverbridge.com/incident-update
    title: "Incident Update & FAQs"
    publisher: "Cleverbridge"
  - url: https://www.bleepingcomputer.com/news/security/cleverbridge-warns-hackers-stole-credit-card-numbers-cvvs-in-data-breach/
    title: "Cleverbridge warns hackers stole credit card numbers, CVVs in data breach"
    publisher: "BleepingComputer"
  - url: https://www.theregister.com/cyber-crime/2026/11/23/cleverbridge-admits-attackers-stole-customers-credit-card-and-cvv-numbers-yep-you-read-that-right/5311573
    title: "Cleverbridge admits attackers stole customers' credit card and CVV numbers. Yep, you read that right"
    publisher: "The Register"
---

Cleverbridge, the company that takes payments for software and subscription sellers, said an attacker copied payment card data stored on its platform: card numbers, expiry dates and the CVV security codes. It found unauthorised activity on 4 November, took systems offline and brought them back the same day, and began notifying affected people on 20 November. It has not said how many people are affected or how the attacker got in. The incident was not ransomware, and no systems were encrypted.

## What happened

Cleverbridge is the checkout behind many software and subscription sellers: it takes the payment, often as the merchant of record, which is why its name, not the software brand, can be the one on a card statement. On 4 November it found unauthorised activity in its platform and took the affected systems offline to contain it. All systems were back online the same day. The investigation that followed found that a third party had copied payment card data stored on the platform.

What exactly was copied is where the accounts differ. Cleverbridge's own public page says only that the data "may include payment card details used to make a purchase through Cleverbridge" and refers each person to their own notification letter. A letter seen by BleepingComputer lists the card number, expiry date and card security code (CVV/CVC), and says no other personal data was copied. A letter seen by The Register lists contact details, email addresses, billing addresses and phone numbers as potentially exposed as well, and says account passwords were not taken. Read your own letter for what applies to you.

The CVV is the part that makes this breach stand out. Payment-card rules forbid keeping a card's security code after a payment is authorised, even in encrypted form. Cleverbridge has not said how the attackers obtained the codes — whether they were stored, or intercepted while a payment was being processed — and BleepingComputer reports that the company did not answer that question.

Much is still unknown: how many cards were affected, how the attacker got in, and how long they were inside. What is known is that the incident was not ransomware, and that Cleverbridge is working with payment card networks, data protection authorities, law enforcement and a specialist police cybercrime unit. Affected cardholders are being offered credit monitoring and fraud assistance through TransUnion Cyberscout, for 24 months, and the letters carry the details.

Who could be affected? Anyone who bought software or a subscription through a seller that uses Cleverbridge. Its clients include Red Hat, Sony, SUSE, Veeam, Tenable, Jamf, Parallels and Plesk, but the company has not said which sellers' customers were affected, so do not assume a particular brand was or was not hit.

## What this means for you

If you received a letter, your card number, expiry date and CVV were copied. Those three together are enough to attempt online payments, so treat that card as exposed: check its statements now, and talk to your card issuer.

If you buy software online, you may have paid through Cleverbridge without knowing. Search your card statements for "Cleverbridge" — software you bought from a vendor's website may have been charged under its name.

The letters come from TransUnion Cyberscout, a company Cleverbridge hired to send them. They can look unfamiliar, and Cleverbridge says a letter from Cyberscout on its behalf is legitimate, so read it. But scammers will imitate these letters, so never send card details, passwords or security codes by email, phone or text. Cleverbridge says it will never ask for them that way:

> Cleverbridge will never ask you for your card details, passwords, or security codes by email, phone, or text message.

No count has been published, so no one can tell you whether you are affected except your own letter or your own statement. If you received no letter and see no unfamiliar charges, there is nothing to do beyond the usual checks.

## What to do

![If your card was in the Cleverbridge breach, do this first](steps.png "Check your statements, tell your issuer, ask about a replacement card, watch for phishing.")

1. If you received a letter from TransUnion Cyberscout about Cleverbridge, read it. It names the affected card by its last four digits and says what was taken.
2. Check the statements for that card now, and keep checking for the next few weeks. Tell your card issuer right away about any transaction you do not recognise.
3. Contact your card issuer about the incident and follow its advice — it may decide to replace your card.
4. Take up the free credit monitoring: Cleverbridge offers credit or identity monitoring through TransUnion Cyberscout, and your letter says how to take it up.
5. Search your statements for "Cleverbridge". Software you bought may have been charged under its name, not the software brand's, and that is the card to watch.
6. Treat unexpected messages about this breach as suspicious. Do not click links in them; go to your bank's own app or site instead.

![A spoken summary of what to do](summary.mp3)
