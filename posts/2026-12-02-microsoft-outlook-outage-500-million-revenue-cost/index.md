---
title: "Microsoft puts a price on the November Outlook outage: nearly $500 million"
summary: "Microsoft said on 1 December that the nearly daylong Outlook outage of 12-13 November will cost almost $500 million, mostly in service credits owed to business customers."
date: 2026-12-02T06:05:50Z
section: tech
tags: [microsoft, outlook, microsoft-365, outage, cloud]
layout: feature
accent: red
kicker: "The cost of downtime"
points:
  - "The November outage will cut Microsoft 365 Commercial Cloud revenue growth by 1 to 2 points."
  - "CNBC puts the cost at more than $200 million at the low end and nearly $500 million at the high end."
  - "Business customers are owed service credits, but they must claim them by 31 December."
  - "Microsoft blames a defect introduced in July, not a cyberattack."
affects:
  - { name: Microsoft Outlook, logo: microsoftoutlook }
  - { name: Microsoft 365 }
image:
  file: "outlook-icon.png"
  alt: "The Microsoft Outlook app icon"
  caption: "Image: Microsoft"
sources:
  - url: https://newsfilter.io/articles/microsoft-outlook-outage-could-cost-nearly-500-million-in-lost-revenue-exec-says-6fcee5e1523f5ebe995a9ae275dee276
    title: "Microsoft Outlook outage could cost nearly $500 million in lost revenue, exec says"
    publisher: "CNBC"
  - url: https://aistockwire.com/blog/microsoft-msft-outlook-outage-cost-365-growth-althoff-december-2026
    title: "Microsoft (MSFT) outage to trim 365 growth by up to 2 points"
    publisher: "AIStockWire"
---

For three weeks, nobody outside Microsoft knew what the November Outlook outage had cost. On 1 December, Judson Althoff, chief executive of Microsoft's commercial business, put a number on it at the UBS Global Technology Conference in Scottsdale, Arizona: the nearly daylong failure should cut year-over-year revenue growth for Microsoft 365 Commercial Cloud by 1 to 2 percentage points. CNBC estimated that at more than $200 million at the low end, and nearly $500 million at the high end.

```stats
wide: true
items:
  - value: "Nearly $500M"
    label: "Estimated cost at the high end"
    tone: red
  - value: "1-2 points"
    label: "Cut to 365 cloud revenue growth"
    tone: yellow
  - value: "1,430 min"
    label: "Outage length, 12-13 November"
    tone: blue
  - value: "31 Dec"
    label: "Deadline to claim service credits"
    tone: green
```

## What Microsoft said

Althoff was speaking to UBS analyst Karl Keirstead. He did not hide behind the numbers. Microsoft's "brand trades on trust" and "we let the world down", he said, adding that it was "not a fine moment for Microsoft". Chief executive Satya Nadella had already told customers he was extremely sorry for the downtime.

The market noticed. Microsoft shares ended 1 December down about 2%, the worst showing on the Dow Jones Industrial Average that day.

## What the outage was

The failure ran from 11:20 a.m. Eastern time on 12 November to 11:10 a.m. on 13 November — 1,430 minutes, just short of a full day. Outlook email went down, and parts of Teams, SharePoint, OneDrive and Copilot went with it.

Microsoft's own incident report traces the failure to a latent defect introduced in July on its Microsoft 365 gateway servers. The defect surfaced under heavy load, knocked servers offline and overloaded the ones still running. Microsoft has said plainly that it was not a cyberattack. Althoff added that Europe and Asia had worse experiences than the United States, and that teams worked through the night to restore service before the next day's market open. Microsoft has since declared a "Code Red" internally, aiming to contain any future worldwide incident within an hour.

## What business customers are owed

The $500 million is not a fine. It is mostly the cost of service credits. Microsoft's service agreements promise business customers a credit when availability falls below set levels, and Althoff confirmed the company will pay: "We stand behind our commitments, and accordingly, we will pay the price with the SLA."

The credits are not automatic. A customer has to file a claim with Microsoft support, giving the time and length of the downtime and the number and location of affected users. For Exchange Online, the claim is due by the end of the month after the incident — 31 December for a November outage. Microsoft says it usually processes claims within 45 days, and the terms in a customer's own agreement govern the claim.

The size of the credit depends on how far uptime fell. Under the agreement in force during the outage, Exchange Online customers get 25% of that month's fees back if uptime drops below 99.9%, 50% below 99%, and 100% below 95%. An organisation whose users could not send or receive mail for the whole 1,430 minutes would have sat at about 96.7% uptime for November — in the 50% tier. That is a calculation, not a promised payout; each claim rests on the customer's own measured downtime.

```callout
tone: yellow
title: "The deadline is the story"
body: |
  The money only moves if customers claim it. A November incident must be
  claimed by 31 December 2026, and the claim needs the downtime window and
  the affected users. Admins who wait until January will be too late.
```

```steps
title: "Claim the Outlook outage credit"
items:
  - title: "Check the admin centre"
    body: "Confirm the incident window for your tenant: 11:20 ET on 12 November to 11:10 ET on 13 November, and which users were affected."
  - title: "Gather the evidence"
    body: "Note the downtime, the number of affected users and their locations. Uptime is measured in user-minutes across the month."
  - title: "File before 31 December"
    body: "Open a claim with Microsoft support under the service level agreement for online services. Expect a decision within about 45 days."
```

[AIStockWire's write-up](https://aistockwire.com/blog/microsoft-msft-outlook-outage-cost-365-growth-althoff-december-2026) walks through the credit tiers and the claim steps in detail.
