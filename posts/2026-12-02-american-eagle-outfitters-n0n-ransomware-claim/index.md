---
title: "Ransomware group N0n claims American Eagle shopper data; retailer has not confirmed it"
summary: "The N0n ransomware group claims it took 112.6 million shopper behaviour records from American Eagle Outfitters, in a leak-site listing found on 2 December 2026. The retailer has not confirmed a breach."
date: 2026-12-02T09:05:00Z
section: breach-watch
tags: [ransomware, american-eagle-outfitters, data-breach, retail]
layout: standard
accent: red
kicker: "Ransomware claim"
pointsTitle: "In short"
points:
  - "N0n posted American Eagle Outfitters on its leak site on 2 December 2026, with a tag reading 'NOT PAID — EXPOSED'."
  - "The group claims shopper search and behaviour data plus a staff directory — no passwords or payment details are named in the listing."
  - "American Eagle has not confirmed a breach, and the claim has not been independently verified."
  - "Shoppers should watch for phishing that quotes their searches, and change any reused password."
affects:
  - name: "American Eagle Outfitters"
image:
  file: "american-eagle-store.jpg"
  alt: "An American Eagle Outfitters storefront inside a shopping mall"
  caption: "Image: TaurusEmerald / Wikimedia Commons"
sources:
  - url: https://www.hookphish.com/blog/ransomware-group-n0n-hits-american-eagle-outfitters-inc/
    title: "American Eagle Outfitters, Inc. Data Breach: N0n Ransomware Claim (Dec 2026)"
    publisher: "HookPhish"
  - url: https://www.zerofox.com/intelligence/profile-n0n/
    title: "n0n: AI-Built Ransomware Collective Profile"
    publisher: "ZeroFox"
  - url: https://www.infosecurity-magazine.com/news/ransomware-gang-uses-backup/
    title: "Emerging Ransomware Gang Uses Backup Destruction Threats"
    publisher: "Infosecurity Magazine"
related: [security]
---

The ransomware group N0n has named American Eagle Outfitters on its leak site, claiming to hold large volumes of the clothing retailer's shopper data. The listing surfaced on 2 December 2026, and [threat trackers picked it up](https://www.hookphish.com/blog/ransomware-group-n0n-hits-american-eagle-outfitters-inc/) within minutes. It is a claim, not a confirmed breach: American Eagle has not confirmed that any of its systems were broken into, and no outside party has independently checked the data the group says it holds.

That distinction matters. Leak-site posts are the pressure tool of double-extortion gangs: publish a victim's name, describe the haul, and demand payment to keep the files private. Some listings turn out to be real; others exaggerate, recycle old data, or name a company the group never reached. Until the retailer speaks or evidence appears, shoppers should treat this as a warning to act on, not as proof their details were taken.

```callout
tone: red
title: "An unconfirmed claim"
icon: warning
body: |
  Everything in this post about the data itself comes from the group's own listing, as reported by threat trackers. American Eagle Outfitters has not confirmed a breach, and the claim has not been independently verified.
```

## What the listing says was taken

According to the listing, the haul is built from the retailer's search and shopping systems rather than its tills. The figures the group gives are large, and they are the group's own numbers — none of them has been checked against the retailer's records.

```stats
wide: true
caption: "Figures as claimed in the N0n listing"
items:
  - value: "1,195,216"
    label: "Search-query lines"
    note: "From August 2026, each with a relevance score"
    tone: red
  - value: "112,570,398"
    label: "Behaviour records"
    note: "Daily shopper aggregates across 11 days"
    tone: red
  - value: "373,522"
    label: "Vector passages"
    note: "From the AI search corpus"
    tone: yellow
```

The three sets describe different parts of the same picture: what shoppers typed into search, how they behaved on the site day by day, and the passages the retailer's AI search system uses to match questions with products. The listing also mentions a staff directory holding names and work email addresses.

```chart
type: hbar
title: "Records the group claims to hold"
unit: "million records"
source: "N0n leak-site listing, as reported by HookPhish"
labels: [Search queries, Behaviour data, Vector passages]
series:
  - name: "Claimed records"
    values: [1.2, 112.6, 0.4]
```

The behaviour records dominate the count, but the search queries may matter more to individual shoppers. A record of what someone searched for — sizes, styles, gifts, prices — tells a scammer exactly which message that person is likely to open.

## What this is not

Nothing in the listing, as reported, mentions passwords or payment card details. That is a meaningful gap: the data described is search and analytics material, not checkout credentials. A breach of that kind would be far worse, and there is no sign of one here.

Even so, search and behaviour data has real value to criminals. A phishing email that names the exact jeans a shopper looked at last month, or the exact gift they searched for, is far more convincing than a generic "your order has a problem" message. Staff names and work email addresses, meanwhile, give attackers a starting point for messages aimed at employees. That is why the practical advice below focuses on phishing, not on cancelling cards.

## Who N0n is

N0n is a new and busy extortion group. Researchers at [ZeroFox](https://www.zerofox.com/intelligence/profile-n0n/) trace it back to at least 21 September 2026, when its leak site first appeared, and count at least 105 claimed attacks by 13 November — roughly two a day. A leak-site tracker puts the group's total named victims at about 390, and the same day's listings also named another large American retailer, Kroger.

The group follows the familiar double-extortion playbook: take data first, then encrypt files, so the victim faces two demands at once. Researchers who studied its early attacks, [as reported by Infosecurity Magazine](https://www.infosecurity-magazine.com/news/ransomware-gang-uses-backup/), add a sharper edge: the group also threatens to wipe backups and shadow copies, aiming to leave victims with no way back except paying. Some victims have refused anyway, and data from earlier countdowns has been published. The group appears to be financially driven, with no political message in its postings, and it picks targets opportunistically — retail, finance, technology, healthcare and more, mostly in the United States.

## What shoppers should do

The listing is unconfirmed, so there is no need to panic — but the steps below cost little and cover the real risk, which is targeted phishing built from search history.

```steps
title: "If you shop at American Eagle"
items:
  - title: "Treat search-specific messages with suspicion"
    body: "A message that quotes something you searched for, or offers a discount on an item you browsed, is not proof it comes from the retailer. Go to the shop's site or app yourself instead of following the link."
  - title: "Change your password if you reused it"
    body: "If your American Eagle password is the same one you use anywhere else, change it everywhere it appears, starting with email and banking."
  - title: "Turn on two-factor authentication"
    body: "Switch on the extra sign-in check on your American Eagle account and your email account, so a stolen password alone is not enough to get in."
  - title: "Watch your inbox and statements"
    body: "Look out for password-reset emails you did not ask for, and check card statements for charges you do not recognise."
```

## Questions shoppers are asking

```faq
items:
  - summary: "Were passwords or payment cards taken?"
    body: "Not according to the listing as reported. It describes search queries, behaviour records, search-system passages and a staff directory. No passwords or payment details are named in it."
  - summary: "Has American Eagle confirmed a breach?"
    body: "No. The retailer has not confirmed anything, and the claim has not been independently verified. The listing is the group's own statement."
  - summary: "What is N0n?"
    body: "A ransomware and extortion group active since at least September 2026. It steals data, encrypts files, threatens backups, and publishes victims on a leak site to force payment."
  - summary: "Should shoppers stop using the site?"
    body: "There is no evidence the shopping site itself is unsafe to use. The sensible move is to harden your account and be extra careful with messages that seem to know what you searched for."
```
