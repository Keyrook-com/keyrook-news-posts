---
title: "Minkabu breach may have exposed 153,000 emails and linked bank and brokerage balances"
summary: "Minkabu said on 27 November that unauthorized access may have exposed about 153,000 email addresses and 19,000 linked bank and brokerage account records. No passwords were found leaked, but expect tailored scam messages."
date: 2026-11-28T00:00:00Z
section: breach-watch
tags: [breach, japan, finance, phishing]
points:
  - "Unauthorized access hit Minkabu and its Asset Planner service."
  - "About 153,000 email addresses may have leaked, plus 19,000 linked account records."
  - "No passwords were found leaked, and no money can be taken directly — but expect tailored scam messages."
affects:
  - name: "Minkabu"
sources:
  - url: https://minkabu.jp/announcement/1104
    title: "当社サービスへの不正アクセスによる個人情報等の漏洩の可能性に関するお知らせとお詫び"
    publisher: "MINKABU THE INFONOID"
  - url: https://smartscope.blog/en/blog/minkabu-about-153-000-email-addresses-potentially-leaked-2026/
    title: "Minkabu: About 153,000 Email Addresses Potentially Leaked"
    publisher: "SmartScope"
image:
  file: "minkabu.png"
  alt: "The Minkabu wordmark over pages from its stock information site"
  caption: "Image: Minkabu"
---

MINKABU THE INFONOID, the company behind Minkabu, one of Japan's best-known financial information sites, said on 27 November that someone got into the systems behind Minkabu and its asset-management service, Minkabu Asset Planner. About 153,000 email addresses may have leaked, along with about 19,000 records showing which banks and brokerages Asset Planner users had linked, and the amounts involved.

![The Minkabu wordmark over pages from its stock information site](minkabu.png "Image: Minkabu")

## What happened

Minkabu spotted unusual use of its service on 25 November and started investigating the same day. The investigation found that an outside party had gained unauthorized access to the systems of both Minkabu and Minkabu Asset Planner, and that personal information held by the two services may have leaked outside the company.

The records Minkabu has confirmed so far are about 153,000 email addresses, and about 19,000 records from Asset Planner that appear to show the financial institutions users had linked and the amounts involved. The company says the counts come from the records it has checked so far and may include duplicates.

```chart
type: bar
title: Records that may have leaked
unit: records
source: https://minkabu.jp/announcement/1104
labels: [Email addresses, Linked accounts]
series:
  - name: Records
    values: [153000, 19000]
```

Minkabu has found no trace so far of passwords leaking, and the investigation into that continues. Asset Planner does not hold the login IDs or passwords for users' bank or brokerage accounts, so the incident cannot directly lead to money being taken from those accounts. The risk is different: an email address tied to a picture of what someone holds, and where, is exactly what a convincing investment scam is built from. Minkabu warned that the data could be used for investment solicitations tailored to a person's asset situation, and for fraud impersonating financial institutions.

To stop the unauthorized use spreading, Minkabu suspended the affected Asset Planner functions on 26 November and will decide whether to restart them once safety is confirmed. It is working with the businesses involved and outside specialists to find the cause and pin down the scope, and is also looking into its authentication systems. The incident has been reported to Japan's Personal Information Protection Commission, and Minkabu says it will contact affected users in turn.

## What this means for you

If you have a Minkabu account, or you linked a bank or brokerage account to Asset Planner, your email address may be among those exposed, and someone else may now know roughly what you hold and where you hold it.

That does not mean your money is at risk directly — no bank or brokerage login details were held by Asset Planner, so nobody can use this leak alone to move money out of your accounts. What it does mean is that the messages aimed at you can now sound unusually well informed. An email, text or phone call that names your bank or broker and pitches an investment that fits your portfolio is the pattern Minkabu itself warned about. Treat any such approach as a scam until you have checked it through a channel you trust.

Minkabu has not asked users to change passwords, and none have been found leaked. If you use the same password on Minkabu as anywhere else, changing it is still good practice — but it is not something this incident forces.

## What to do

1. Do not click links in emails or text messages that claim to be from Minkabu or your bank, and do not open their attachments or type in personal details or passwords. Open the service's own app or type its address yourself instead.
2. If someone calls or writes with an investment pitch that refers to your assets, your bank or your broker, hang up or delete it. Do not send money or share account details, however plausible the caller sounds.
3. Check your bank and brokerage accounts for changes you do not recognise — new payees, changed contact details, transactions you did not make — and tell your bank at once if anything looks wrong.
4. If you notice an account change you do not recognise, or you receive a suspicious message claiming to be from Minkabu, contact [Minkabu's inquiry desk](https://minkabu.co.jp/contact/).
