---
title: "Fortinet: 4,400 malicious domains are waiting for holiday shoppers"
summary: "Fortinet counted more than 24,000 new holiday-shopping domains in 90 days, with 4,400 of them malicious, ahead of Black Friday on 27 November 2026. Fake delivery notices and copycat stores are the main traps."
date: 2026-11-27T00:20:00Z
section: threat-brief
tags: [black-friday, scams, shopping]
points:
  - "More than 4,400 of 24,000 new holiday-shopping domains were classed as malicious."
  - "Delivery and parcel wording was the most common theme, at 34.88% of the new domains."
  - "About 1.72 million stolen retail login records were found for sale between August and October 2026."
affects:
  - name: "Fortinet"
    logo: "fortinet"
image:
  file: "holiday-shopping-scams.png"
  alt: "A laptop showing a delivery notice among wrapped holiday parcels"
  caption: "A laptop showing a delivery notice among holiday parcels."
sources:
  - url: https://www.fortinet.com/content/dam/fortinet/assets/threat-reports/threat-report-holiday-season-cyber-2026.pdf
    title: "Holiday Season Cyber Threats Report 2026"
    publisher: "FortiGuard Labs"
  - url: https://www.helpnetsecurity.com/2026/11/26/fortinet-holiday-shopping-cyber-threats-report/
    title: "More than 4,400 malicious domains are waiting for holiday shoppers"
    publisher: "Help Net Security"
---

Holiday shopping has barely begun and the traps are already in place. FortiGuard Labs, Fortinet's research team, counted more than 24,000 newly registered domains built around seasonal shopping in the 90 days before its Holiday Season Cyber Threats Report 2026, published in November 2026. More than 4,400 of them were classed as malicious. With Black Friday falling on 27 November and Cyber Monday on 30 November, the report lands at the exact moment shoppers are clicking fastest.

![A laptop showing a delivery notice among wrapped holiday parcels](holiday-shopping-scams.png "A laptop showing a delivery notice among holiday parcels.")

## What happened

The most common lure is the parcel that never quite arrives. Words linked to parcels, delivery and shipping turned up in 34.88% of the newly registered holiday domains, more than any other theme. Sales and discounts came next at 16.20%, followed by retailer names at 13.90%. The researchers found domains that borrow the names of DHL, UPS, FedEx and USPS, built to look like courier tracking pages. A visitor to one of those pages can be asked for payment details to release a missed parcel, pay a customs charge or rearrange a delivery that never existed.

Copycat shops are the second lure. The researchers found a fake site dressed up as Walmart and advertising Black Friday deals, copying the retailer's branding, colours and product listings closely enough to pass as the real store. Shoppers who reach such a page through an advert, a search result or a promotional email can be talked into handing over login details, paying for goods that never arrive, or both. Almost half of the malicious domains, 45.77%, ended in .com, the ending shoppers trust most.

The report also looked underground, where stolen shopping accounts change hands. Between August and October 2026, the researchers collected about 1.72 million infostealer log entries linked to seven large online marketplaces from a Russian marketplace. Infostealer malware pulls passwords, session cookies and saved form details out of an infected device, and sellers sort the haul by shop, country and account type so buyers can pick the records they want. Amazon accounted for the largest share by far.

```chart
type: bar
title: Retail infostealer log entries by marketplace, Aug-Oct 2026
unit: millions of log entries
source: https://www.fortinet.com/content/dam/fortinet/assets/threat-reports/threat-report-holiday-season-cyber-2026.pdf
labels: [Amazon, eBay, AliExpress]
series:
  - name: Log entries
    values: [1.49, 0.083, 0.066]
```

The same underground forums advertise the tools that keep the fraud running: phishing kits that claim to get around multi-factor authentication, services that check stolen cards automatically, and a refund service that promises to claw money back from retailers, food delivery firms and travel sites for a cut of the refund. Stolen gift card codes and banking logins are on sale too.

## What this means for you

A message about a missed parcel is the most likely trap a shopper will meet this week, because delivery wording dominates the new malicious domains. A request to pay a redelivery fee or a customs charge from a message link is a sign the page is fake: couriers do not collect card details that way. A store offering a well-known product far below its usual price deserves the same suspicion, even when the page looks right.

The stolen login records matter even for shoppers who never visit a fake site. A password or session cookie taken from an infected device can let someone else into a shopping account, order goods and spend stored payment details. That risk is highest on the biggest marketplaces, simply because that is where most of the stolen records come from.

## What to do

1. Shop through a retailer's official app, or type the store's address into the browser yourself. Never reach a shop through a link in a message or an advert.
2. Do not tap links in delivery messages. Check a parcel in the courier's own app or on the courier's own site, using the tracking number from the original order confirmation.
3. Never pay a redelivery fee, customs charge or storage fee from a message link. If a delivery is genuine, the courier's own site will show the charge after the parcel is tracked there.
4. Give every shopping account a password used nowhere else, and switch on multi-factor authentication on each one.
5. Turn on purchase notifications from the bank and check them. Report any charge not recognised straight away, and change the password on that shopping account.
6. If a deal looks far cheaper than the same item everywhere else, close the page and check the price on the retailer's own site first.
