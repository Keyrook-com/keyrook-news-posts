---
title: "Cocos Japan breach: 1.15 million takeout records likely viewed by intruder"
summary: "Cocos Japan said on 22 December 2026 that 1,149,405 takeout records were likely viewed, including 285,278 readable names and phone numbers."
date: 2026-12-23T12:56:00Z
section: breach-watch
tags: [data-breach, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Cocos Japan said on 22 December 2026 that 1,149,405 takeout records were likely viewed."
  - "285,278 records held readable names and phone numbers; 65,869 also had email or card fragments."
  - "864,127 records held only hashed email addresses and phone numbers."
  - "Access was detected on 17 December and blocked 39 minutes later, the company says."
  - "Advance card and PayPay payment for takeout orders remains suspended."
affects:
  - { name: "Cocos Japan" }
sources:
  - url: https://www.cocos-jpn.co.jp/news/2026/notice/1222-126271.html
    title: "Apology and notice regarding the leak of personal information due to unauthorised access"
    publisher: "Cocos Japan"
  - url: https://www.cocos-jpn.co.jp/news/2026/notice/1218-125949.html
    title: "Notice of temporary suspension of advance payment for Cocos Takeout"
    publisher: "Cocos Japan"
related: [security]
---

Cocos Japan, the family-restaurant chain, said on 22 December 2026 that an intruder very likely viewed 1,149,405 customer records from its takeout ordering site. The records sat in a temporary file used to pass takeout customers' details to another system, and the company is treating the viewing as a personal data leak.

Most of those records were hashed contact details. The sharper risk sits in the smaller group: 285,278 records held a customer's name and phone number in readable form, and 65,869 of those also included an email address or part of a payment card number. That is enough to target people by text message, email or phone while sounding like the restaurant.

```chart
type: hbar
title: "Records likely viewed, by contents"
unit: records
source: "Cocos Japan notice, 22 December 2026"
labels: [Hashed email and phone, Name and phone readable]
series:
  - name: Records
    values: [864127, 285278]
```

## What happened

Cocos Japan said the access was detected at 10:51 Japan time on 17 December 2026, emergency measures including a server shutdown began at once, and the intruder was cut off by 11:30. The takeout site returned at 18:10 on 18 December after safety checks.

Those 39 minutes run from detection, not from entry. The notice does not say when the access began, how the intruder reached the transfer file, or who was responsible. It also gives no period covering which orders or registrations were in the file, so customers cannot work out from dates alone whether they are included.

As of the 22 December notice, the company had confirmed neither publication of the data nor misuse of it. Parent company Zensho Holdings published the same figures and expects only a minor effect on its results.

## What was in the file

```compare
wide: true
columns:
  - title: "864,127 records"
    tone: yellow
    icon: lock
    items:
      - "Email addresses stored hashed and unreadable"
      - "Phone numbers stored hashed and unreadable"
      - "No name in readable form"
  - title: "285,278 records"
    tone: red
    icon: warning
    items:
      - "Name in kana script, readable"
      - "Phone number, readable"
      - "65,869 also included an email address or part of a card number"
      - "Card fragment: first six and last two digits only"
```

The file held no card expiry dates, cardholder names or security codes, and Cocos Japan says misuse from the visible card digits alone is extremely difficult. That is fair for payment fraud. It does not reduce the phishing risk from readable names paired with phone numbers.

Hashing also deserves a plain reading. A hashed email address or phone number cannot simply be read back, but phone numbers and email addresses come from a limited set of possibilities, so a weak hashing setup can be tested guess by guess. Cocos Japan has not said which method it used, so the hashed group should be treated as lower risk, not no risk.

## What to do now

Only the 285,278 customers in the readable group will be contacted, by text message or email. That creates an awkward overlap: a genuine notice and a fake one may arrive through the same channel, so the safe move is to verify through the company directly rather than through any link in the message.

```steps
title: "Steps for Cocos Takeout customers"
items:
  - title: "Do not act on links in a breach message"
    body: "Cocos Japan warns against opening links or attachments, entering member details or passwords, giving personal information by phone, or making bank transfers in response to messages claiming to be from the company."
  - title: "Verify by calling the company yourself"
    body: "The customer desk is 0120-222-214, open 9:00 to 21:00 Japan time every day. Dial it directly instead of using a number supplied in a text message or email."
  - title: "Expect takeout-themed scams"
    body: "A message quoting a real name and phone number, or referring to a takeout order, is not proof of a genuine sender. Check order and payment claims in the official site, opened directly."
  - title: "Pay at the restaurant for now"
    body: "Advance payment by credit card and PayPay for online takeout orders has been suspended since 17 December with no restart date; orders are paid for at pickup. A message asking for advance payment elsewhere should be treated as suspect."
```

The unanswered questions are the entry route and the file's coverage period. Until Cocos Japan explains how a temporary transfer file holding more than a million records could be reached from outside, other retailers using similar hand-off files have the same design to audit: keep such files short-lived, encrypted, and unreachable from the public internet.
