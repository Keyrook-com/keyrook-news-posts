---
title: "N0n names 23 companies in one night — TransUnion says the data is not its own"
summary: "Extortion group N0n named 23 companies on its leak site on 2 December 2026, including Zillow and Criteo. TransUnion denied the claim the same day, saying the data came from a third party."
date: 2026-12-03T00:11:00Z
section: breach-watch
tags: [n0n, ransomware, extortion, transunion, zillow, criteo, breach-claim]
layout: standard
accent: yellow
kicker: "Claim wave"
points:
  - "N0n named 23 companies in a single batch, most of them in about 15 minutes, with a deadline near 9 December."
  - "Every claim is unverified, and the datasets look more like marketing and advertising data than files taken from each company's own network."
  - "TransUnion denied its listing the same day, saying the data belongs to a third party that sends it marketing information."
affects:
  - { name: "TransUnion" }
  - { name: "Zillow", logo: "zillow" }
  - { name: "Criteo" }
sources:
  - url: "https://breachnews.com/breaches/n0n-kroger-zillow-criteo-leak-site-claims/"
    title: "N0n Names Kroger, Zillow, Criteo and 20 Others on Leak Site"
    publisher: "BreachNews"
  - url: "https://newsroom.transunion.com/transunion-statement/"
    title: "Setting the Record Straight on Cyber Claim"
    publisher: "TransUnion"
  - url: "https://www.ransomware.live/group/n0n"
    title: "Ransomware.live: N0n"
    publisher: "Ransomware.live"
related: ["security"]
---

One extortion group put 23 company names on its leak site in a single night. Most of the names appeared late on 1 December, Eastern Time — 22 listings in roughly a quarter of an hour, with National Instruments added a few hours later as the 23rd. Every entry carries the label "NOT PAID, EXPOSED" and a countdown of about 182 hours, which points to files going public around 9 December. BreachNews found no data actually posted for these companies in its check on the morning of 2 December.

```callout
tone: yellow
title: "Claims, not confirmed breaches"
icon: warning
body: |
  Every listing below is an allegation by the group that posted it. None has been verified, none of the named companies except TransUnion has commented, and TransUnion denies its listing outright. Treat the figures as the group's own numbers until the companies or investigators say more.
```

## The biggest numbers in the batch

```chart
type: hbar
title: "Largest claims in the wave"
unit: "millions"
source: "N0n leak-site listings, via ransomware.live and BreachNews"
labels: ["TransUnion", "Black Swan", "Outlook Therap.", "Zillow", "National Instr."]
series:
  - name: "Records claimed"
    values: [596, 500, 500, 38.1, 2.9]
```

The chart compares claimed scale, not like-for-like records: TransUnion's 596 million is an identity graph, Black Swan's 500 million-plus is social posts, Outlook's 500 million-plus is rows in a claims warehouse, Zillow's 38.1 million is advertising IDs, and National Instruments' 2.9 million is email addresses.

## TransUnion answers back

TransUnion was the first named company to respond, and it denied the listing outright on 2 December, at 14:57 UTC. The company said the data belongs to a third party that periodically sends it marketing information, and that no sensitive information or credit data is involved.

```quote
tone: blue
text: "It is not TransUnion data, and our systems have not been compromised."
by: "TransUnion"
role: "Company statement, 2 December 2026"
```

The denial matches the shape of the data N0n describes. The listing talks about 95 marketing linkage export files, 190,729,377 device-to-hashed-email records, and an identity graph of 596,078,306 records pairing mobile advertising IDs with email addresses hashed three ways, plus demographic exports and GPS location records. That reads like marketing linkage files, not credit files — and TransUnion says the material came from a marketing sender, not from its own systems.

## The most sensitive claims

```cards
columns: 3
wide: true
items:
  - title: "Outlook Therapeutics"
    icon: warning
    tone: red
    body: "Claims a retinal market claims warehouse for July and August 2026: over half a billion rows, including 127.6 million medical claim rows and diagnoses such as opioid dependence tied to identified patients."
  - title: "Avant"
    icon: warning
    tone: red
    body: "Claims applicant credit files holding names, home addresses, birth dates, full borrowing histories and social security numbers."
  - title: "Gilead and Sebela"
    icon: warning
    tone: red
    body: "Claims patient-level diagnosis and prescription claims data from two drug makers. No patient counts are given in the listings."
  - title: "Black Swan Data"
    icon: warning
    tone: yellow
    body: "Claims over 500 million consumer social posts with author usernames, from a UK consumer analytics firm."
  - title: "Zillow and Criteo"
    icon: warning
    tone: yellow
    body: "Zillow: 38.1 million mobile advertising IDs and 12.8 million hashed emails. Criteo: 100.8 GB of identity graph feeds in 591 daily files."
  - title: "Airwavz and others"
    icon: warning
    tone: yellow
    body: "Airwavz Solutions: the group claims the complete security configuration of its network gateway, including remote-access accounts. Brinet Financial of Canada was also named."
```

Beyond those, the batch reaches across retail, advertising and healthcare. The Zillow entry describes mobile advertising identifiers and hashed email addresses tied to users of a home shopping app, from 2019 and 2021. The Criteo entry describes cross-device identity graph feeds dated 20 September to 13 October 2026. On the retail side, the group claims 1,195,216 shopper search queries from American Eagle, tracked shopper records for more than 10,000 Williams-Sonoma shoppers, and loyalty records for 1,033,984 Home Box customers. National Instruments is listed with 2,938,326 customer email addresses and 183 million invoice and booking line items.

Kroger and American Eagle Outfitters were named in the same batch; each has its own post ([Kroger](https://keyrook.com/news/kroger-ransomware-claim-n0n-customer-data/), [American Eagle](https://keyrook.com/news/american-eagle-outfitters-n0n-ransomware-claim/)).

## One source behind many names?

Look at what the listings actually describe and a pattern emerges: marketing exports, advertising feeds and shopper analytics, not the internal systems of 23 different companies. The retail entries even repeat the same phrases about search sessions and revenue per query, as if they were pulled from one shared pipeline. A researcher who reviewed the batch told BreachNews it looks like a single third-party breach, though the group has named no supplier and BreachNews could not prove the listings share one origin.

There is precedent for that reading. After N0n listed Expedia, the travel company confirmed an attack through a vendor. Visa, JPMorgan Chase and Mastercard each confirmed incidents at outside providers after appearing on the same leak site. And Eli Lilly said the data N0n attributed to it came from a third-party data provider rather than its own network.

## Why the claims need caution

N0n only surfaced in September 2026, yet its leak site already carries 300-plus names. Bitdefender examined files from a server the group itself left exposed and found far fewer genuine victims than the leak site advertises. And counts drawn from advertising IDs and identity graphs are routinely padded with duplicates and dormant entries.

A check of the SEC's EDGAR database on 2 December found no material-incident filing from Kroger, Zillow, Williams-Sonoma, American Eagle, Autodesk, Gilead or Dynavax.

## What to watch for

```steps
title: "If you use one of the named companies"
items:
  - title: "Expect targeted phishing"
    body: "If any of the claimed data is real and gets published, the likeliest risk is phishing that mentions your orders, loyalty account or rewards. Do not click links in such messages or share a login code."
  - title: "Check the sender before you act"
    body: "Go to the company's site or app yourself instead of following a link in an email or text. A real company will not ask for your password or a one-time code by message."
  - title: "Tighten the accounts that matter"
    body: "Turn on two-factor authentication on shopping, banking and health accounts, and change any password you reused elsewhere."
```

Patients of the named drug makers need take no action unless the company contacts them directly — but should be just as wary of medical-themed messages asking for personal details. The story will be updated if any named company responds or if N0n publishes data.
