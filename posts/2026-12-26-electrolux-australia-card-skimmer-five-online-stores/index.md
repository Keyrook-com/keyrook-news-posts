---
title: "Electrolux Australia card skimmer ran on five online stores"
summary: "Electrolux confirmed on 25 December 2026 that it is investigating a card-skimming attack on five Australian online stores, with code present since at least 30 November."
date: 2026-12-26T00:56:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Malicious checkout code was found on the Electrolux, Westinghouse, AEG, BeefEater and Unilux Australian online stores."
  - "Researchers say the skimmer was live on 25 December 2026 and present on the Westinghouse store since at least 30 November."
  - "Electrolux stopped access to payment gateways on all five sites while it investigates whether card data was taken."
  - "Anyone who typed card details into these stores since late November should check statements and consider a replacement card."
affects:
  - name: "Electrolux Australia"
image:
  file: "electrolux-australia-kitchen-store.jpg"
  alt: "An Electrolux kitchen range hood above a tiled splashback and worktop"
  caption: "Image: Electrolux"
sources:
  - url: https://beinsure.com/news/electrolux-suspends-online-payments-after-card-skimming-attack/
    title: "Electrolux suspends online payments after card-skimming cyberattack hits five websites"
    publisher: "Beinsure"
  - url: https://ozbreach.com/reports/electrolux-card-skimmer
    title: "Suspected card-skimming code was on five Electrolux online shops by 9 September, OzBreach finds"
    publisher: "OzBreach"
related: [security]
---

Electrolux confirmed on 25 December 2026 that it is investigating a suspected data breach across five of its Australian online stores, after security researchers found card-skimming code running on their checkouts. The company stopped access to the payment gateways on all five sites as a precaution.

The affected stores sell parts and accessories under the Electrolux, Westinghouse, AEG, BeefEater and Unilux brands, and they share the same underlying shopping platform. That shared platform is why one compromise could put the same hidden code on every storefront at once.

## What researchers found

UK researcher Scott Helme documented the malicious activity on 24 December, and Australian security firm Dvuln independently verified a live payment card skimmer on the checkouts of all five stores. Dvuln said the code was still active at 3pm Australian Eastern Daylight Time on 25 December, and that it had been present on the Westinghouse store since at least 30 November 2026.

That timing covers the Cyber Monday sales period and most of the Christmas shopping season. A separate check by OzBreach, which examined the stores on the morning of 25 December, found the same script on all five shops and reported evidence it may have been present far earlier, by 9 September. Electrolux has not confirmed when each store was compromised.

```stats
wide: true
caption: "The five affected Australian stores and the known window"
items:
  - value: "5"
    label: "Online stores affected"
    note: "Electrolux, Westinghouse, AEG, BeefEater, Unilux"
    tone: red
  - value: "30 Nov"
    label: "Skimmer present on Westinghouse by"
    note: "Earliest date confirmed by Dvuln"
    tone: yellow
  - value: "25 Dec"
    label: "Still live, then gateways stopped"
    tone: blue
```

## How a checkout skimmer works

A skimmer does not break into a shopper's computer or fake the store's address. It runs inside the genuine checkout page, so the address bar, the branding and the order confirmation all look normal. In this case, researchers described a fraudulent look-alike payment window that appeared first, captured the card number, expiry date and security code, and sent them to the attackers before the real payment went through.

That is why shoppers rarely notice anything. The purchase succeeds, the goods arrive, and the first sign of trouble is usually a small unfamiliar charge weeks later, or a bank alert. It is also why the number of victims is hard to state early: Electrolux has not yet said how many shoppers used the five stores while the code was present, or whether card data was actually taken.

```callout
tone: yellow
title: "A successful order proves nothing"
icon: warning
body: |
  With a checkout skimmer, the real payment still completes. If you bought
  from one of the five stores since late November, a normal confirmation
  email does not mean your card details stayed private.
```

## What Electrolux has done

Electrolux Group said it was made aware of a potential breach on five of its online portals on 25 December and began investigating. As a precaution, it stopped access to the payment gateways on all sites until the investigation is complete. The stores were taken offline during 25 December and later returned, with researchers reporting the code gone by late that evening.

The company has not confirmed how the code got in, how long it ran on each store, or whether customer payment information was exfiltrated. Those answers decide whether this stays a contained scare or becomes a formal breach notification to affected shoppers.

## What shoppers should do now

Anyone who typed payment card details into the Australian online stores for Electrolux, Westinghouse, AEG, BeefEater or Unilux since late November 2026 should treat the card as potentially exposed. Given the OzBreach finding, checking statements back to September is prudent.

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

This is the second Australian checkout skimming case confirmed within days, following the Supre breach disclosed on 24 December, in which a fake payment form may have captured card details from 32,462 shoppers. Both cases exploited code running inside real stores during the busiest shopping weeks of the year, when transaction volumes are high and security teams are thinly staffed.

For Electrolux shoppers, the immediate question is narrow: did you enter card details on one of the five stores, and has anything unfamiliar appeared since? Until the company finishes its investigation and says whether data was taken, checking statements and replacing the card are the steps that do not depend on its answer.
