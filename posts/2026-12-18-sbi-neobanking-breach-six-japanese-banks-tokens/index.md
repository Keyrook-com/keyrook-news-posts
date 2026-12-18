---
title: "SBI Neobanking breach hits six Japanese banks, tokens and accounts leaked"
summary: "SBI Neobanking System disclosed on 17 December 2026 that attackers used an unpatched flaw to steal banking app logs and tokens; a sixth bank, Nanto, confirmed leaked account numbers on 18 December."
date: 2026-12-18T13:06:00Z
section: breach-watch
tags: [data-breach, privacy, phishing, passwords]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "SBI Neobanking System disclosed the intrusion on 17 December 2026 after detecting it on 16 December."
  - "Five regional banks stopped their apps on 17 December; Nanto Bank became the sixth to confirm a leak on 18 December."
  - "Stolen server logs held names, birth dates, email addresses, account numbers, transfer details and transaction memos."
  - "Access tokens were also taken and used to probe for further access, the company and banks say."
  - "No unauthorised outflow of customer funds has been confirmed, and the total number affected is still undisclosed."
affects:
  - { name: "SBI Neobanking System" }
  - { name: "Ehime Bank" }
  - { name: "Nanto Bank" }
image:
  file: "ehime-bank-branch-japan.jpg"
  alt: "An Ehime Bank branch building in Japan"
  caption: "An Ehime Bank branch in Japan. Ehime is one of the regional banks that stopped its app. Image: Suikotei, Wikimedia Commons, CC BY-SA 4.0"
sources:
  - url: https://iolite.net/en/news/sbi-neobanking-app-breach-regional-banks
    title: "Unauthorized Access Hits SBI-Affiliated Bank App Platform; Nanto Bank Discloses Account Number Leak, Bringing Total to Six Banks"
    publisher: "Iolite"
  - url: https://www.itmedia.co.jp/news/article/2612/18/2000004170/
    title: "SBI banking app unauthorized access: account numbers and tokens may have leaked from five regional banks"
    publisher: "ITmedia NEWS"
related: [security]
---

Customers of six Japanese regional banks are facing a breach that began inside the shared platform behind their banking apps, not inside each bank alone. SBI Neobanking System, an SBI Holdings subsidiary that supplies white-label apps to 13 financial institutions, disclosed on 17 December 2026 that a third party broke into a development management system and took server log data containing personal information.

Five banks disclosed leaks or possible leaks the same day and stopped their apps: Yamaguchi Bank, Momiji Bank, Kitakyushu Bank, Ehime Bank and Miyazaki Bank. On 18 December, Nanto Bank became the sixth, saying account numbers for 19 people, covering 22 accounts, had leaked. Nanto said names and addresses were not in the material taken from its customers.

## A known flaw, patched at some banks and not others

The most troubling detail is timing. SBI Neobanking System said a review in October 2026 found several vulnerabilities and fixes were being rolled out. Eight of the 13 institutions had applied the fix; the intrusion hit institutions where patching was not yet complete. The company detected unauthorised access on 16 December and stopped some bank systems the same day.

What was taken was not a customer database in the usual sense. It was server log data, and those logs contained real customer details. Confirmed items across the company and bank notices include names, gender, dates of birth, phone numbers, email addresses, customer numbers, account numbers, some transfer recipient details, transfer amounts, passbook or transaction memos, and access tokens. The exact list differs by bank, which is why customers need to read their own bank notice rather than a general summary.

Tokens raise the stakes beyond a privacy leak. A token can act as proof that an app session was already authenticated. SBI Neobanking System said stolen token information was used to search for and carry out further unauthorised access. Miyazaki Bank said its tokens were invalidated. No unauthorised outflow of funds has been confirmed so far, but that statement covers what investigators have found to date, not a guarantee that every token attempt failed.

```compare
wide: true
columns:
  - title: "What leaked"
    tone: red
    icon: warning
    items:
      - "Names, birth dates, phone numbers and email addresses at several banks"
      - "Account numbers, transfer recipient details, amounts and transaction memos"
      - "App access tokens, later used to probe for more access"
  - title: "What is still unclear"
    tone: yellow
    icon: eye
    items:
      - "How many customers are affected across the five banks from 17 December"
      - "Whether more of the 13 institutions will confirm leaks"
      - "When each stopped app will restart, and what sign-in steps will change"
```

## Why transfer details help scammers

Account numbers alone are sensitive. Transfer history is more useful to a fraudster: it can reveal who a customer pays, how much, and what note was attached. A fake bank call that quotes a real recent transfer sounds far more convincing than a generic warning. Banks involved are warning customers about suspicious calls, emails and texts, and stress that they do not ask for PINs, passwords or one-time codes through those channels.

Customers whose app is stopped should use the alternatives their bank names, such as internet banking, ATMs or a branch, and should reach those services directly rather than through links in messages about the outage. An app shutdown notice is exactly the kind of event scammers copy to push people toward a fake sign-in page.

```callout
tone: yellow
title: "Do not sign in from an outage message"
icon: shield-check
body: |
  If a text or email says a banking app has moved, reopened or needs
  re-registration, ignore its link. Open the bank site by typing the
  address, use internet banking already set up, or call the number on
  a bank card or passbook.
```

## What to do now

```steps
title: "Steps for customers of the six banks"
items:
  - title: "Check the notice from your own bank"
    body: "Data fields differ by bank. Yamaguchi, Momiji and Kitakyushu listed tokens and passbook memos; Ehime listed transfer details and access tokens; Nanto listed account numbers only."
  - title: "Review recent transfers and balances"
    body: "Look for unfamiliar transfers, new payees or changed limits, even though no unauthorised outflow has been confirmed. Report anything unfamiliar to the bank immediately."
  - title: "Treat bank contact as suspect by default"
    body: "Hang up on unexpected calls asking for a PIN, password or one-time code. Call the bank back on a number from its official site, card or passbook."
  - title: "Expect a fresh sign-in when apps return"
    body: "Stolen tokens mean old sessions should not be trusted. Follow the bank re-registration process only inside the official app or site, and change the app password if the bank allows it."
  - title: "Watch email and phone for targeted scams"
    body: "Names, birth dates, email addresses and transfer details can be combined into precise phishing. Be wary of messages that quote real payments or account fragments."
```

## A shared platform means shared risk

White-label banking apps let regional banks offer modern mobile services without building every system themselves. This incident shows the other side: one vendor flaw, left unpatched at some institutions, can stop apps and expose customers across several banks at once. The unanswered questions are practical ones: how many people are affected in total, why patching lagged at the hit institutions, and why customer data and tokens were present in logs reachable from a development management system.

Until SBI Neobanking System and the banks publish those answers, customers of the six named banks should assume their contact and account details could be quoted back by scammers, monitor transfers closely, and use only official channels while apps remain stopped.
