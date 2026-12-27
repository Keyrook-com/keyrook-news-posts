---
title: "Electrolux Australia card skimmer may have hit 18,000 shoppers"
summary: "Electrolux said on 27 December 2026 that about 18,000 Australian shoppers may be affected by card-skimming code that ran on five online stores from 1 September."
date: 2026-12-26T00:56:00Z
updated: 2026-12-27T12:55:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Electrolux put the possible toll at about 18,000 customers in a statement on 27 December 2026."
  - "The malicious script ran on five Australian stores from 1 September to 25 December 2026, the company says."
  - "Names, email and postal addresses, phone numbers and credit card details may have been collected."
  - "Electrolux says the attackers came in through access held by an unnamed third-party supplier."
  - "All five sites were repaired and operating normally, including checkout, from 26 December."
  - "Shoppers who paid by card in that window should check statements and ask their bank about a new card."
affects:
  - name: "Electrolux Australia"
image:
  file: "electrolux-australia-kitchen-store.jpg"
  alt: "An Electrolux kitchen range hood above a tiled splashback and worktop"
  caption: "Image: Electrolux"
sources:
  - url: https://aapnews.aap.com.au/news/credit-cards-among-data-compromised-in-electrolux-hack
    title: "Cards leaked in Electrolux hack, Bunnings buyers warned"
    publisher: "Australian Associated Press"
  - url: https://live.euronext.com/en/financial-news/electrolux-says-cyberattack-australian-online-stores-may-impact-18000-customers
    title: "Electrolux says cyberattack on Australian online stores may impact 18,000 customers"
    publisher: "Reuters"
  - url: https://ozbreach.com/reports/electrolux-card-skimmer
    title: "Suspected card-skimming code was on five Electrolux online shops by 9 September, OzBreach finds"
    publisher: "OzBreach"
related: [security]
---

Electrolux said on 27 December 2026 that about 18,000 customers may be affected by the card-skimming attack on five of its Australian online stores. The company put the exposure window at 1 September to 25 December 2026, far longer than the late-November start first confirmed by researchers, and said the attackers got in through access held by one of its third-party suppliers.

The stores sell parts and accessories under the Electrolux, Westinghouse, AEG, BeefEater and Unilux brands. A malicious script redirected shoppers to an unauthorised form that collected what they typed, which Electrolux says may include names, email and postal addresses, phone numbers and credit card details.

```stats
wide: true
caption: "Figures from Electrolux's statement of 27 December 2026"
items:
  - value: "18,000"
    label: "Customers who may be affected"
    note: "Company estimate at this stage"
    tone: red
  - value: "1 Sep - 25 Dec"
    label: "Script active on the stores"
    note: "Nearly four months"
    tone: yellow
  - value: "5"
    label: "Australian online stores"
    note: "Electrolux, Westinghouse, AEG, BeefEater, Unilux"
    tone: blue
  - value: "26 Dec"
    label: "Sites repaired and trading"
    note: "Checkout and payments included"
    tone: green
```

## What changed in the 27 December statement

When Electrolux first confirmed the incident on 25 December, it stopped access to the payment gateways on all five sites and could not say whether card data had been taken or how many shoppers were involved. Researchers had found the skimmer live that day, present on the Westinghouse store since at least 30 November, with separate evidence pointing to early September.

The new statement settles the window and gives a first headcount. Electrolux said its initial investigations indicate the script was placed without authorisation using access held by a third-party supplier, which it has not named, and that data entered between 1 September and 25 December could have been fraudulently collected. It said there is no evidence its core systems or databases were compromised.

The sites were repaired and have operated normally, including checkout and payment services, since 26 December, with additional security measures and increased monitoring. Electrolux said it will start contacting consumers who may be affected as soon as it has further clarity on contact details, which means affected shoppers may hear from their bank before they hear from the company.

## How a checkout skimmer works

A skimmer does not break into a shopper's computer or fake the store's address. It runs inside the genuine checkout page, so the address bar, the branding and the order confirmation all look normal. In this case, researchers described a fraudulent look-alike payment window that appeared first, captured the card number, expiry date and security code, and sent them to the attackers before the real payment went through.

That is why shoppers rarely notice anything. The purchase succeeds, the goods arrive, and the first sign of trouble is usually a small unfamiliar charge weeks later, or a bank alert. With a window stretching back to 1 September, some skimmed cards may already have been tested or used.

```callout
tone: yellow
title: "A successful order proves nothing"
icon: warning
body: |
  With a checkout skimmer, the real payment still completes. If you bought
  from one of the five stores between September and Christmas Day, a normal
  confirmation email does not mean your card details stayed private.
```

## What shoppers should do now

Anyone who typed payment card details into the Australian online stores for Electrolux, Westinghouse, AEG, BeefEater or Unilux between 1 September and 25 December 2026 should treat the card as potentially exposed. Electrolux recommends checking card statements and contacting the bank or card issuer directly about any suspicious transactions. Do not wait for the company's notification round.

```steps
title: "If you paid on one of the five stores"
items:
  - title: "Check statements back to September"
    body: "Look for small test charges and unfamiliar subscriptions, not only large purchases. Skimmed cards are often tried with a tiny transaction first."
  - title: "Ask your bank about a replacement card"
    body: "A new card number ends the risk from a copied number, expiry date and security code. Mention the skimmer and the purchase date when you call."
  - title: "Turn on transaction alerts"
    body: "Instant alerts for every card transaction make the next unfamiliar charge visible within minutes instead of at statement time."
  - title: "Prefer wallet payments at checkout"
    body: "Apple Pay, Google Pay and similar wallets do not hand the merchant your real card number, so a skimmer has far less to steal."
```

## The wider pattern

This is the second Australian checkout skimming case confirmed within days, following the Supre breach disclosed on 24 December, in which a fake payment form may have captured card details from 32,462 shoppers. Both cases exploited code running inside real stores during the busiest shopping weeks of the year, and the Electrolux case adds a supplier-access route that the company still has not explained in detail.

For Electrolux shoppers, the immediate question is narrow: did you enter card details on one of the five stores between September and Christmas Day, and has anything unfamiliar appeared since? The 18,000 figure is the company's estimate at this stage, and forensic work is continuing, so the count and the window could still move.
