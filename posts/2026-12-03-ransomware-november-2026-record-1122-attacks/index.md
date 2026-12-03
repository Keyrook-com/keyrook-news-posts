---
title: "Ransomware hit a record 1,122 attacks in November — N0n led the wave"
summary: "Ransomware groups logged 1,122 attacks in November 2026, the highest monthly total Comparitech has recorded, with the US hit 543 times."
date: 2026-12-03T05:45:00Z
section: threat-brief
tags: [ransomware, data-breach, n0n, healthcare, finance]
layout: feature
accent: red
kicker: "Record month"
points:
  - "November logged 1,122 ransomware attacks, the most in a single month on Comparitech's count."
  - "Only 74 of them were confirmed by the victims; the rest are claims posted by the gangs."
  - "The United States took 543 attacks, close to half of the month's total."
sources:
  - url: https://www.comparitech.com/news/ransomware-roundup-november-2026/
    title: "Ransomware roundup: November 2026"
    publisher: "Comparitech"
  - url: https://ransomware.comparitech.com/trends/monthly/2026-11
    title: "Ransomware in November 2026"
    publisher: "Comparitech"
---

November was the busiest month for ransomware that researchers at Comparitech have ever counted. Gangs posted 1,122 attacks during the month, passing the 1,040 recorded in October and the 1,038 from August. September, by comparison, saw 829. That works out to more than 37 attacks a day, every day, for a month.

Most of the total is claims rather than confirmed incidents. Only 74 of the 1,122 were confirmed by the organisation involved. The rest sit on gang leak sites, where a listing is a threat as much as a fact: pay up, or the stolen files go public.

```stats
wide: true
caption: "Comparitech's November 2026 ransomware roundup"
items:
  - value: "1,122"
    label: "Attacks logged"
    note: "All-time monthly high"
    tone: red
  - value: "74"
    label: "Confirmed"
    note: "By the victims involved"
    tone: blue
  - value: "543"
    label: "US attacks"
    note: "48% of the total"
    tone: yellow
  - value: "37+"
    label: "Attacks a day"
    note: "Average across November"
    tone: green
```

```chart
type: bar
title: "Ransomware attacks logged, August to November 2026"
unit: attacks
source: "Comparitech"
labels: [Aug, Sep, Oct, Nov]
series:
  - name: "Attacks"
    values: [1038, 829, 1040, 1122]
```

## A new gang set the pace

Much of the jump comes from N0n, a group that first appeared in September. It named 124 victims in November, up from 85 in October, and pushed the previous leaders off the top of the table. The group actually posted more than 180 claims during the month, but Comparitech only counts the ones that name a victim, to avoid double-counting or logging claims with no substance behind them. N0n has a habit of teasing a target first — industry and country only — and revealing the name about a week later, which puts pressure on the victim to settle before the name goes public.

The Gentlemen came second with 116 claims, down from 141 in October, and Qilin fell further, from 129 to 78. INC moved the other way, jumping 183 percent from 29 attacks in October to 82 in November, making it the month's third most active group. Several new groups also surfaced during the month, including PixelLeaks with 43 claims, Soul with 29 and Aoqin with 20 — none of those claims has been confirmed so far.

```chart
type: hbar
title: "Most active ransomware groups in November 2026"
unit: attacks
source: "Comparitech"
labels: [N0n, The Gentlemen, INC, Qilin]
series:
  - name: "Claims"
    values: [124, 116, 82, 78]
```

## Where the attacks landed

Healthcare had its worst month of the year, with 94 attacks on providers — up from 87 in October. Eleven were confirmed, including three in Germany, a hospital in Guadeloupe that had to return to pen and paper and postpone non-urgent surgery, and hospitals in France, Spain, Malaysia, the United States and Belgium.

Finance saw the sharpest rise in business. Attacks on financial firms climbed 48 percent, from 69 in October to 102, a new high for the sector. Four of the confirmed American finance cases ran through the same third-party technology provider: JPMorgan Chase, Visa, Mastercard and Delta Dental of Missouri all acknowledged incidents that came in through a supplier rather than their own systems. Legal firms also set a new high at 61 attacks, retail passed its previous peak with 92, and manufacturing stayed the most-targeted corner of business, with 198 attacks.

Transport moved the other way, dropping from 61 attacks in October to 24. Maersk was one of the month's cases there: the shipping giant confirmed an attack after WhiteArmor posted it to a leak site and demanded $5 million for 100 GB of data. Government attacks held steady at 41, with 21 confirmed, including a Spanish council whose website, tax system and case files went down for weeks after a $5 million demand it said it would not pay. Education fell from October's high of 53 to 33.

By country, the United States dominated with 543 attacks — the highest figure recorded there this year. Canada was second with 60, nearly double its October count, and Germany third with 49, of which 11 were confirmed.

## What this means for everyone else

A record month built on gang claims does not mean every listed company was breached. It does mean the pressure is rising, and that the entry points are familiar: leaked credentials, unpatched software, phishing emails and suppliers with weaker defences than their customers. The finance cases are the clearest warning — four household names were hit through one shared provider.

```steps
title: "Cut the odds of becoming a statistic"
items:
  - title: "Patch on schedule, not when convenient"
    body: "Apply vendor security updates promptly, especially on internet-facing systems and the tools your suppliers use to reach you."
  - title: "Turn on phishing-resistant sign-in"
    body: "Use passkeys or hardware security keys where they are offered, and keep multi-factor authentication on for email, VPN and admin accounts."
  - title: "Keep backups offline and test them"
    body: "A backup that has never been restored is a hope, not a plan. Test restores regularly and keep at least one copy the network cannot reach."
  - title: "Ask your suppliers hard questions"
    body: "Find out which third parties hold your data, what access they have, and how they would tell you about an incident."
  - title: "Treat breach emails with suspicion"
    body: "After any widely reported breach, expect phishing that trades on it. Go to the company's own site or app instead of following links in messages."
```

Comparitech's researchers expect 2026 to close as a record year for ransomware. December has already opened with more than 120 gang claims in barely a day. The count will keep climbing; the defences that matter are the unglamorous ones, done on time.
