---
title: "Inception names Delta, Hilton, Vail Resorts, Texas Roadhouse and Roche, threatens data leak in 48 hours"
summary: "On 2 December, extortion group Inception named Delta and four other companies and set a 4 December deadline. Delta's share is listed as 144GB, including 138,594 passport numbers and 1.16 million SkyMiles codes."
date: "2026-12-03T03:05:00Z"
updated: "2026-12-03T07:23:26Z"
section: "breach-watch"
tags: [delta-air-lines, inception, data-breach, ransomware, skymiles, passports, hilton, roche]
layout: "feature"
accent: "red"
kicker: "Data extortion"
pointsTitle: "In short"
points:
  - "Inception named five large companies on the same night of 2 December and set a 4 December deadline to publish the data if the companies do not make contact within 48 hours."
  - "Delta's listed share is 144GB, including 138,594 passport numbers, 982 full card numbers and 1.16 million SkyMiles codes."
  - "No company has commented, and there is no independent evidence that any data was actually taken — every figure is the attack group's own claim."
  - "The files have not been published yet: all five listings are in warning status, not leaked."
affects:
  - { name: "Delta Air Lines" }
  - { name: "Hilton Hotels & Resorts" }
  - { name: "Vail Resorts" }
  - { name: "Texas Roadhouse" }
  - { name: "F. Hoffmann-La Roche" }
image:
  file: "delta-a350-la28.jpg"
  alt: "A Delta Airbus A350 in the special LA28 livery on the runway"
  caption: "Image: Delta Air Lines"
sources:
  - url: "https://breachnews.com/breaches/delta-hilton-roche-inception-leak-site-claim/"
    title: "Inception Claims Delta Air Lines Passport and Card Data"
    publisher: "BreachNews"
  - url: "https://www.okta.com/blog/threat-intelligence/former_shinyhunters_cluster_moves_to_new_inception_site/"
    title: "Former ShinyHunters-affiliated cluster O-UNC-053 moves to new INCEPTION leak site"
    publisher: "Okta Threat Intelligence"
  - url: "https://qpulse.quasarcybertech.com/news/9688/ransomware-group-inception-claims-data-theft-from-delta-air-lines-inc"
    title: "Ransomware Group Inception Claims Data Theft from Delta Air Lines, Inc."
    publisher: "QPulse"
related: ["security"]
---

On the night of 2 December, US Eastern time, data extortion group Inception added five more big names to its leak site: Delta Air Lines, Hilton Hotels & Resorts, Vail Resorts, Texas Roadhouse and drugmaker F. Hoffmann-La Roche. The group gave the companies 48 hours to make contact, or the data "will be available to download". The deadline on the site is 4 December.

This is the group's biggest posting round so far, according to BreachNews, which viewed the leak site directly on the evening of 2 December. As of then, none of the five companies had commented, and there was no independent evidence that any data had actually been taken. Every figure below is the attack group's own claim, unverified.

```stats
wide: true
caption: "Figures the Inception group listed itself on its site, unverified"
items:
  - value: "144GB"
    label: "Delta data"
    note: "108,964 files"
    tone: red
  - value: "138,594"
    label: "Passports"
    note: "In the Delta data"
    tone: red
  - value: "1.16 million"
    label: "SkyMiles codes"
    tone: yellow
  - value: "5"
    label: "Companies named"
    note: "In a single night"
    tone: blue
  - value: "4 Dec"
    label: "Deadline given"
    tone: neutral
```

## Delta: passports, cards and booking codes

Delta's listed share carries the heaviest personal risk. According to the leak-site description, the 144GB package includes about 433,000 customer email addresses, names and phone numbers; 138,594 passport numbers, of which 80,745 are tied to full identity profiles; 982 full payment card numbers; and 109,793 gift card or eCredit codes.

Alongside those are about 1.16 million SkyMiles account codes and nearly 395,000 booking codes, plus about 95,000 items the group describes as medical support or sensitive personal information. On the internal side, the group claims 53,712 employee records with phone numbers and emails, and about 127,000 internal documents, including payroll tables, password vault management procedures and 10GB of network traffic logs.

The passport numbers are the most worrying part. Combined with a name and date of birth, a passport number helps a scammer impersonate someone more convincingly, and unlike a password, a passport cannot be changed overnight. The group does not say how it obtained the data, or when, and it does not name a ransom amount.

One detail worth noting: in late November, research firm ReversingLabs published a list of lookalike domains it links to this group's campaign, including one using Delta's name in the "legal" pattern the group often uses. A lookalike domain only shows Delta was in the group's sights; it does not prove the company's systems were breached.

```chart
type: hbar
title: "Data claimed, by company"
unit: GB
source: "Inception leak site, via BreachNews"
labels: [Vail Resorts, Roche, Delta, Hilton, Texas Roadhouse]
series:
  - name: "GB claimed"
    values: [270, 169, 144, 101, 70]
```

## The other four names

**Texas Roadhouse.** The group says it took 70GB across 5,132 files and calls it the restaurant chain's entire customer digital estate. The figures include 57 million orders from 2023 to 2026 and 27.4 million customer records from 2018 to 2026, including 25.5 million distinct email addresses, 16.5 million phone numbers and about 66,000 home addresses. The group also lists about 18,300 card tokens, including card brand, last four digits and verification code, plus 40GB of company OneDrive files. By customer count, this is the largest share in this round.

**Roche.** The Swiss drugmaker is listed at 169GB across 406,147 files, with 3,061,816 distinct people the group says it identified. About 2.89 million of them are described as patients, the rest as healthcare professionals, employees, carers and partners. The listing does not say which country or programme these records belong to.

**Vail Resorts.** The ski resort operator has the largest package by size: 270GB across 154,595 files. The group says it includes more than 120,000 employee records with salaries and payroll tables, more than 329,000 customer email addresses, 1,798 password reset emails, 69GB of data pulled from business systems, and about 24,700 internal wiki pages and 7,100 work tickets covering security, staffing and pricing.

**Hilton.** The group lists about 101GB across 43,000 files, mostly company OneDrive data: training and event videos, presentations, finance spreadsheets and security documents, plus a 120,000-row extract of customer accounts from Salesforce. The Hilton share alone lists no guest passports or payment data.

## The data has not been published yet

One important difference from earlier incidents: all five new listings are in red warning status on the leak site, not leaked. That means, on the group's own word, the files have not been published, and unlike the earlier Costco and Walmart listings, this round comes with no archive to download. The site currently lists 19 companies in total. The group also does not say it encrypted any of the five companies' systems — the listings describe only data theft.

Before this round, the group had named AMD, PepsiCo and Cigna, then GoDaddy, Walmart and Costco, of which Walmart and Costco are now marked as leaked. Mattel remains in warning status.

## Who the Inception group is

On 23 November, Okta's threat intelligence team said a group it tracks as O-UNC-053, previously linked to the ShinyHunters brand, most likely moved its extortion posts to the new Inception site. The group calls employees and poses as IT support, tricking them into entering login details and one-time codes on a phishing page, then takes data from cloud applications. Okta says the main defence remains phishing-resistant authentication, such as security keys and passkeys. Inception has publicly denied any link to ShinyHunters.

There is no public evidence that this method was used against the five companies in this round. Only the companies themselves can confirm whether their data was accessed, and how.

```timeline
title: "How the Inception group developed"
items:
  - date: "16 Nov 2026"
    title: "Inception leak site appears"
    body: "Okta records a new leak site called Inception, with targets the O-UNC-053 group had previously aimed at."
  - date: "23 Nov 2026"
    title: "Okta publishes the link"
    body: "Okta says the O-UNC-053 group most likely moved its extortion posts to the Inception site."
  - date: "Late Nov 2026"
    title: "Lookalike domains surface"
    body: "ReversingLabs publishes lookalike domains tied to the campaign, including one using Delta's name."
  - date: "Evening of 2 Dec 2026"
    title: "Five new companies appear"
    body: "BreachNews views the leak site directly at about 18:55 Eastern time and records the five new listings."
  - date: "4 Dec 2026"
    title: "Deadline the group set"
    tone: red
    body: "The group gives the companies 48 hours to make contact, or the data will be available to download."
```

## What customers and employees should do

```callout
tone: red
title: "Do not click odd links that mention the incident"
icon: warning
body: |
  Scammers often exploit leak news to send fake emails and messages about refunds, locked accounts or booking problems. Open the company's app or type its web address instead of clicking a link in those messages.
```

```steps
title: "Four things to do now"
items:
  - title: "Go straight to the official site"
    body: "Open the company's app or type its web address, instead of clicking a link in an email, message or call that mentions the leak."
  - title: "Switch on two-step verification"
    body: "Switch it on for SkyMiles, Hilton Honors and Epic Pass accounts, and change any password that was also used elsewhere."
  - title: "Watch your card statements"
    body: "Check for unfamiliar card transactions, even small ones, and tell your bank at once about any you do not recognise."
  - title: "Be wary of IT support calls"
    body: "Staff at the five companies should treat any unexpected call claiming to be IT support as suspicious, and never read out a password or one-time code over the phone."
```

BreachNews says it will update its report if any of the five companies comments. Until then, the whole incident remains the attack group's word alone — serious in the scale claimed, but unverified.
