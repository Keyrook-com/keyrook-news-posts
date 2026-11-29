---
title: "Rakuten Securities breach confirmed: 4.41 million records taken, asset balances included"
summary: "Rakuten Securities confirmed on 24 November that personal data for about 4.41 million people was taken in its breach, including asset balances for 1.68 million accounts — worse than its first report suggested."
date: "2026-11-25T06:15:00Z"
section: "breach-watch"
tags: ["data-breach", "japan", "rakuten-securities"]
points:
  - "Rakuten Securities confirmed on 24 November that personal data for about 4.41 million people was taken."
  - "Asset balances leaked for about 1.68 million accounts; login IDs alone leaked for about 11.98 million."
  - "No passwords or PINs leaked, and no unauthorised account access has been found so far."
  - "More than 60,000 people have signed up for a possible class action against the broker."
affects:
  - name: "Rakuten Securities"
    logo: "rakuten"
image:
  file: "main.png"
  alt: "The Rakuten Securities logo in red on a white background"
  caption: "Image: Rakuten Securities"
sources:
  - title: "お客様の情報漏えいに関するお詫びとお知らせ（第2報）"
    publisher: "Rakuten Securities"
    url: "https://www.rakuten-sec.co.jp/web/company/newsrelease/pdf/press2026112401.pdf"
  - title: "Data on clients' assets also leaked in recent Rakuten Securities breach"
    publisher: "The Japan Times"
    url: "https://www.japantimes.co.jp/news/2026/11/25/japan/crime-legal/rakuten-securities-data-breach/"
  - title: "Rakuten Securities data leak exposes assets in 1.68 mil. accounts"
    publisher: "Kyodo News"
    url: "https://english.kyodonews.net/articles/-/92563"
  - title: "楽天証券、住所・氏名等の漏えいは441万件 口座未開設者も119万件"
    publisher: "Impress Watch"
    url: "https://www.watch.impress.co.jp/docs/news/2158909.html"
---

Rakuten Securities, one of Japan's largest online brokers, confirmed on 24 November that personal data for about 4.41 million people was taken in its breach — including the asset balances of about 1.68 million accounts. A week earlier the company had said only that the data may have leaked. The confirmed picture is worse than that first warning in one important way: the leak reaches people who never opened an account, and the details taken are enough to build a precise profile of who holds assets and which bracket they fall into.

![Rakuten Securities logo](main.png "Rakuten Securities logo")

"Image: Rakuten Securities"

## What happened

Rakuten Securities detected possible unauthorised access on 16 November and cut off the affected system. In its first notice, on 17 November, it said data held in a test environment system may have leaked on 11 November. The company had copied part of its production customer database to a test server during an internal system upgrade, because some functions needed checking against real data. The second report, published on 24 November, changes "may have leaked" to confirmed: the data was taken from its systems.

Personal details — branch and customer codes, login IDs, names in kanji and kana, dates of birth, addresses and phone numbers — were taken for about 4.41 million records, down slightly from the first report's maximum of 4.47 million. About 3.22 million of those belong to people with an account; about 1.19 million belong to people who gave their details when applying but never opened one. The count may include duplicates, for example where someone abandoned an application and applied again.

Separately, branch and customer codes and login IDs alone leaked for about 11.98 million accounts, up from up to 11.25 million in the first notice. The login ID is not the Rakuten ID used across Rakuten Group services.

```chart
type: bar
title: Records taken in the Rakuten Securities breach
unit: million records
source: https://www.rakuten-sec.co.jp/web/company/newsrelease/pdf/press2026112401.pdf
labels: ["Personal data", "Login IDs only", "Asset balances", "Asset brackets", "Income brackets"]
series:
  - name: Records taken
    values: [4.41, 11.98, 1.68, 2.71, 0.014]
```

Asset balances by product — the balance held in each product such as shares or funds, and in total — leaked for about 1.68 million accounts. The leak does not include which individual securities anyone holds, or their trading history. Self-reported asset brackets leaked for about 2.71 million people and self-reported income brackets for about 14,000. Those two figures are only the bracket each person picked from a list when registering, not exact amounts.

The second report also confirms seven types of data the first notice did not list: gender, nationality, fax numbers, deposit account details for the customer's Rakuten Securities account, account opening and closure status, answers to the account registration survey, and registration status.

What was not taken matters too. Rakuten Securities says no passwords, PINs or other information needed to log in or trade were leaked, and it has found no unauthorised access to customer accounts or fraudulent transactions linked to the incident so far. Japan's Financial Services Agency ordered the broker on 19 November to submit a report on the incident. The company has not said how the attacker got in.

More than 60,000 people had registered interest in a possible class action against the broker as of 24 November, according to the law firm organising it. The firm said the breach is more serious than others because it hands wrongdoers a list of people with their assets and addresses, which can be used to run scams.

## What this means for you

If you hold a Rakuten Securities account, or if you ever started an application — even one you abandoned — assume your name, address, date of birth and phone number may now be in someone else's hands, together with your login ID. That combination is what makes targeted scams work: a message can address you by name, quote your real details, and claim to be from the broker or your bank. The asset and income brackets add a further layer — they tell a scammer who is worth targeting and what story to use.

No passwords leaked, so the leak alone does not let anyone into an account. But a login ID plus personal details is a strong start for password-reset tricks and phishing, and the 11.98 million login IDs mean the exposure is far wider than the 4.41 million personal records alone.

## What to do

1. Set up passkey sign-in for the Rakuten Securities account — the broker is making it the standard way to log in because it resists phishing better than a password — and turn on two-factor sign-in everywhere else it is offered.
2. Treat any email, text, call or letter about the account as suspect until checked inside the Rakuten Securities app or on its website, typed in by hand. Do not follow links in messages.
3. Check the account for activity and trades you do not recognise, and keep checking it over the coming weeks.
4. Never hand over a password or PIN: none leaked, so any message asking for one is a scam.
5. If you applied for an account but never opened one, the same advice applies — your details are in the leak too.

![What to do about the Rakuten Securities breach](steps.png "What to do about the Rakuten Securities breach")
