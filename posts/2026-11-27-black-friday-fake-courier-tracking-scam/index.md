---
title: "Black Friday fake couriers hand out tracking numbers for parcels that never existed"
summary: "NordVPN found 54 fake courier brands issuing tracking numbers for parcels that never existed, backing up scam Black Friday shops. Check the courier before trusting the tracking page."
date: 2026-11-27T00:10:00Z
section: threat-brief
tags: [black-friday, scams, delivery]
points:
  - "NordVPN's research team found 54 fake courier brands handing out tracking numbers for parcels that never existed."
  - "The fake couriers make scam Black Friday shops look like real retailers after checkout."
  - "There is no public list of the 54 brands, so check any unfamiliar courier yourself before trusting its tracking page."
affects:
  - { name: "NordVPN", logo: nordvpn }
image:
  file: "main-diagram.webp"
  alt: "A four-step diagram of the fake-courier scam, from a fake shop advertising a deal to the shop going silent"
  caption: "How the fake-courier scam works, step by step."
sources:
  - url: https://www.techradar.com/vpn/vpn-services/black-friday-delivery-scams-nordvpn
    title: "Still waiting for that Black Friday delivery? It may be a scam, warns NordVPN"
    publisher: "TechRadar"
  - url: https://windowsforum.com/news/black-friday-scam-warning-nordvpn-reports-54-fake-couriers-supplying-bogus-tracking-numbers.454236/
    title: "Black Friday Scam Warning: NordVPN Reports 54 Fake Couriers Supplying Bogus Tracking Numbers"
    publisher: "WindowsForum"
---

A tracking number used to mean a parcel was on its way. NordVPN's Threat Intelligence research team says that is no longer a safe assumption this Black Friday: the team found 54 fake courier brands that hand out tracking numbers and made-up transit histories for parcels that never existed, TechRadar reported on 26 November. The couriers exist to make fraudulent online shops look legitimate after a shopper has already paid.

![A four-step diagram of the fake-courier scam, from a fake shop advertising a deal to the shop going silent](main-diagram.webp "How the fake-courier scam works, step by step.")

## What happened

NordVPN's researchers uncovered the network after studying complaints from victims posted online. The picture they describe is a delivery service built backwards: instead of moving parcels, 54 courier brands — mostly operated out of China, according to NordVPN's findings — sell the appearance of a delivery. A shopper buys from a fake storefront, often after clicking a social media advert for a steep Black Friday discount, and the shop sends back a tracking number tied to one of the bogus courier brands, complete with a parcel journey that never took place.

The fake tracking record does two jobs for the scammers. It buys time: while the buyer watches a parcel supposedly move through depots, the shop can clear the card payment. And it gives the shop something to point at when the buyer complains, a delivery record the shop can use to argue the goods were sent. By the time the buyer accepts that nothing is coming, the shop has stopped answering messages, and the courier behind the tracking page never existed at all.

NordVPN's researchers traced the core platform behind the scheme to a single server in Hong Kong, which they linked to at least five of the 54 brands. Marijus Briedis, NordVPN's chief technology officer, put the trick plainly in comments reported by TechRadar:

> "Tracking numbers are something we've all learned to rely on, and almost always they're exactly what they seem. This scam takes advantage of that trust."

The scale and the geographic attribution are NordVPN's own findings: the company has not published a technical paper on the network, and there is no public list of the 54 courier domains. That matters, because it means no one can look a suspicious courier name up in a list and get a yes-or-no answer. The defence is checking the courier itself, not the tracking number.

This is the second large fake-shopping network NordVPN has described in a week. On 23 November, the company's researchers detailed more than 10,000 fake fashion storefronts, 1,574 of which were still active in early November, built from cloned shop templates and pushed through search results and social adverts.

## What this means for you

A tracking number is no longer proof that a shop is real. In this scam, the tracking page is part of the fraud, not evidence against it: the parcel journey it shows was written by the same people who took the payment. A shop that sends a tracking number promptly and then goes quiet deserves the same suspicion as one that never replies at all.

The warning lands at the worst moment of the shopping year. Black Friday deals arrive through social media adverts that copy the look of well-known retailers, and the pressure to buy before a deal ends leaves little time to check a shop. The fake couriers are designed for exactly that moment: a plausible tracking page calms the buyer for the days it takes the payment to clear.

It also changes what counts as a warning sign. A courier name that means nothing to you, a tracking site that only exists to show one parcel's journey, and a shop that names no recognisable carrier before checkout are all reasons to stop. A real retailer usually says plainly which carrier will deliver the order, and that carrier's name is one a search engine recognises.

## What to do

![A five-step checklist for checking a delivery before trusting it](steps-diagram.webp "Check a delivery before you trust it.")

1. **Check the courier before you buy.** If a shop names a courier you have never heard of, search the courier's name on its own and see whether it exists as a real delivery company with depots, reviews and a history. A courier with no footprint outside its own tracking page is a reason not to order.
2. **Type the tracking number into the real carrier's site.** Never trust a tracking link in an email or a text message. Go to the carrier's own website or app and enter the number there. If the carrier's own site has no record of the parcel, treat the order as suspect.
3. **Be wary of deals that look too good to be true.** A steep discount on a popular gadget, pushed through a social media advert from a shop you have never heard of, is the classic entry point for this scam. Open a fresh tab and check whether the same sale exists on the retailer's known official website.
4. **Pay by card or PayPal.** A credit card or PayPal payment can be disputed if the goods never arrive. Never pay an unfamiliar shop by gift card, wire transfer or cryptocurrency, where the money cannot be pulled back.
5. **If the shop stops replying, dispute the charge at once.** Take screenshots of the shop, the order confirmation, the tracking timeline and every message, then contact the card issuer or PayPal and open a dispute. Do not let a stalling shop drag the exchange out past the dispute deadline. Report the shop and the fake tracking site to the US Federal Trade Commission at [ReportFraud.ftc.gov](https://reportfraud.ftc.gov/) so investigators can map the operation.
