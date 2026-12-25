---
title: "Supre breach: card details skimmed from 32,462 shoppers"
summary: "Supre confirmed on 24 December 2026 that a fake checkout form may have captured card details from 32,462 shoppers between 10 November and 24 December."
date: 2026-12-25T12:56:00Z
section: breach-watch
tags: [data-breach, phishing, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Supre says 32,462 online shoppers may be affected and that all of them were contacted directly on 24 December 2026."
  - "A fake payment form sat over the real checkout fields from 10 November to 24 December, through the busy pre-Christmas weeks."
  - "The code collected full card numbers, expiry dates and security codes, plus names, emails, phone numbers and postal addresses."
  - "Researchers say the skimmer arrived through SkyGlue, an outside analytics service, and targeted about 30 percent of site traffic."
  - "No sign was found that Apple Pay, Google Pay or PayPal payments were captured the same way."
affects:
  - name: "Supre"
  - name: "Cotton On Group"
image:
  file: "supre-online-checkout.jpg"
  alt: "A laptop showing an online checkout beside folded clothes and delivery parcels"
  caption: "Image: Sydney Dispatch"
sources:
  - url: https://www.sydneydispatch.com/news/supre-website-hack-32000-shoppers-card-details/
    title: "Supre apologises to 32,000 online shoppers after hackers skimmed card details for six weeks"
    publisher: "Sydney Dispatch"
  - url: https://www.merchantfraudjournal.com/supre-card-skimmer-skyglue-quickfetch/
    title: "Supre data breach: skimmer hit 32,462 shoppers"
    publisher: "Merchant Fraud Journal"
related: [security]
---

Australian fashion retailer Supre, part of the Cotton On Group, confirmed on 24 December 2026 that hackers captured payment details entered on its website for more than six weeks before Christmas. The company says 32,462 online shoppers may be affected and that it contacted all of them directly on Christmas Eve.

The checkout was compromised from 10 November to 24 December. That window covers the Black Friday and pre-Christmas rush, when a clothing store's online checkout is at its busiest.

```stats
caption: "Figures reported by Supre and researchers"
items:
  - value: "32,462"
    label: "Shoppers who may be affected"
    note: "All contacted on 24 December"
    tone: red
  - value: "44 days"
    label: "Skimmer active"
    note: "10 November to 24 December 2026"
    tone: yellow
  - value: "30%"
    label: "Of site traffic targeted"
    note: "Share the code was shown to"
    tone: blue
```

## How the fake form worked

Supre's own website was not broken into directly. Researchers say the malicious code arrived through SkyGlue, an outside service the shop used to monitor and analyse how people use its pages. Supre switched that service off on 24 December and says its own specialists and independent experts have since verified the site is operating securely.

At the payment step, the code hid the real card fields and laid look-alike boxes over them. A shopper typed into the fake form, the details went to the attackers, and then the genuine payment window appeared, so the order still went through as normal. Security firm Dvuln, which examined the code for the ABC, said the only giveaway was being asked to enter the details a second time.

What the code collected was enough for online card fraud: full card numbers, expiry dates and security codes, together with names, email addresses, phone numbers and postal addresses. Analysis of the code indicated it targeted about 30 percent of the website's traffic, which is why Supre's figure counts everyone who may be affected rather than confirmed victims. How many cards were actually captured or used has not been established.

The ABC reported no sign that shoppers who paid with Apple Pay, Google Pay or PayPal had their details taken the same way, because wallet payments do not expose card numbers to the checkout page.

Independent researchers documented the skimmer on 23 December: Scott Helme in the UK and Dutch firm Sansec, which says it confirmed the skimmer that day and traced it to an altered SkyGlue script. Sansec links the operation to a group it calls QuickFetch, which it says has placed skimmers on online stores since at least June, with other retailers among its targets.

Supre says it notified the Office of the Australian Information Commissioner and the Australian Cyber Security Centre.

## What to do now

```steps
title: "Steps for Supre shoppers"
items:
  - title: "Check whether you paid by card"
    body: "Anyone who typed card details into the Supre website between 10 November and 24 December 2026 should treat that card as exposed, even if the order completed normally."
  - title: "Ask the bank about a replacement card"
    body: "A skimmed card number with its expiry date and security code can be used until the card is cancelled. Contact the bank, explain the dates, and ask whether to replace the card."
  - title: "Watch statements closely"
    body: "Look for small or unfamiliar online transactions and dispute anything unrecognised promptly. Fraud from skimmed cards often surfaces weeks after the theft."
  - title: "Expect convincing scams"
    body: "Names, addresses, phone numbers and order details make fake delivery, refund or bank messages believable. Verify through official apps and sites opened directly, not links in messages."
```

The lasting lesson sits with every online store: a third-party analytics script on a checkout page carries the same trust as payment code. For the 32,462 shoppers Supre contacted, the practical fix runs through their banks, because only a cancelled card ends the value of what was skimmed.
