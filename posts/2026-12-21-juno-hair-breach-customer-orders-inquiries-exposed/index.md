---
title: "Juno Hair breach exposed customer orders, inquiries and contact details"
summary: "Juno Beauty said on 20 December 2026 that data leaked from the Juno Hair website after unauthorised access around 16 December, covering accounts, orders and inquiries."
date: 2026-12-21T12:55:00Z
section: breach-watch
tags: [data-breach, phishing, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Juno Beauty confirmed on 20 December 2026 that customer data leaked from the Juno Hair website."
  - "The unauthorised access happened around 16 December 2026; the JUNO app was not affected, the company says."
  - "Account, order and inquiry records were involved, including delivery addresses and tracking numbers."
  - "Resident registration numbers and credit card information were not leaked, according to the company."
  - "The number of customers affected has not been disclosed."
affects:
  - { name: "Juno Hair" }
sources:
  - url: https://www.nbntv.co.kr/en/news/articleView.html?idxno=4029398
    title: "Juno Beauty Confirms Website Data Breach"
    publisher: "NBNTV Global"
  - url: https://haircraftdaily.com/articles/juno-hair-data-breach-exposes-customer-records-across-200-salons
    title: "Juno Hair Data Breach Exposes Customer Records Across 200 Salons"
    publisher: "Haircraft Daily"
related: [security]
---

Juno Beauty, the South Korean operator of the Juno Hair salon chain, said on 20 December 2026 that an investigation had confirmed customer data leaked from its website after unauthorised access around 16 December. The company said the JUNO app was not affected, that access was blocked, servers were isolated and a temporary site put in place, and that the incident was reported to the authorities within 24 hours of discovery.

What has not been said is how many customers are involved, how the website was entered, or whether the records taken match the full account base. The exposed fields differ by customer, and that split decides who faces which risk.

## Three record sets, three different risks

For registered accounts, Juno lists names, login IDs, mobile and other phone numbers, email addresses, dates of birth and gender, along with message subscription choices, the most recent login time and the registration date. That is enough to impersonate the chain convincingly and to target accounts elsewhere that reuse the same email address and phone number.

Customers who ordered through the website face a deeper exposure: recipient names, mobile numbers and delivery addresses, order numbers, dates and contents, the payment method used, shipping tracking numbers, recommended store and stylist names, and order notes or delivery instructions. Where the buyer and the recipient were different people, a third party who never held a Juno account may be in the data as well.

Inquiry records are the most personal of the three. Names, mobile numbers and email addresses were exposed together with inquiry subjects and messages, the store contacted and submission times. A private consultation question written for one salon should now be treated as readable by whoever took the data.

```compare
wide: true
columns:
  - title: "Exposed, depending on the customer"
    tone: red
    icon: warning
    items:
      - "Names, login IDs, birth dates and contact details"
      - "Delivery addresses, orders and tracking numbers"
      - "Inquiry subjects, messages and store names"
      - "Last login times and registration dates"
  - title: "Not leaked, Juno Beauty says"
    tone: green
    icon: shield-check
    items:
      - "Resident registration numbers"
      - "Credit card information"
      - "Data held only in the JUNO app"
```

## Why order details make the scam work

Juno Beauty warned customers about calls, texts and emails impersonating Juno Hair around prepaid balances, product orders, deliveries and refunds. Those are exactly the pretexts the leaked order data supports: a message quoting a real order, a real tracking number or a real stylist name will read like an internal notice, and a refund request can be timed to a genuine purchase.

The payment method field matters here even without card numbers. Knowing how a customer paid lets a scammer ask for the matching detail — a bank transfer confirmation, a card check or a verification code — with a plausible reason attached.

```timeline
title: "From website access to public notice"
items:
  - date: "Around 16 Dec 2026"
    title: "Unauthorised website access"
    body: "An external access attempt reaches the Juno Hair website. The entry route has not been disclosed."
    tone: red
  - date: "20 Dec 2026"
    title: "Leak confirmed and customers told"
    body: "Juno Beauty says its investigation confirmed data leaked, lists the affected record sets and warns about impersonation around orders and refunds."
  - date: "21 Dec 2026"
    title: "Count still undisclosed"
    body: "Servers are isolated behind a temporary site, but no affected total or final scope has been published."
```

## What to do now

```steps
title: "Steps for Juno Hair customers"
items:
  - title: "Check orders through official channels only"
    body: "Open the JUNO app or type the Juno Hair address yourself. Do not follow a delivery, refund or prepaid-balance link sent by text, email or social message."
  - title: "Refuse codes, money and financial details"
    body: "Juno Beauty advises ignoring requests for personal or financial information, verification codes or payment, however accurate the order details quoted may be."
  - title: "Warn anyone named as a recipient"
    body: "Delivery names, addresses and phone numbers were exposed for website orders. Tell recipients to expect delivery and refund scams quoting real details."
  - title: "Guard the email address and phone number"
    body: "Contact details, birth dates and login IDs can be reused against other accounts. Keep two-step verification on the mailbox and watch for password reset messages that were not requested."
```

Until Juno Beauty publishes an affected count and a final list of fields, customers should assume the widest version that fits their own use of the site: account holders the account set, website buyers the order set, and anyone who sent an inquiry the inquiry set as well.
