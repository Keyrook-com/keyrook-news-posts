---
title: "Fidelity International breach: UK investors' birth dates and postcodes taken"
summary: "Fidelity International confirmed on 23 December 2026 that names, emails, birth dates and postcodes of some UK investors were taken via its customer email platform."
date: 2026-12-24T00:55:00Z
section: breach-watch
tags: [data-breach, phishing, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Fidelity International confirmed the breach on 23 December 2026, after emailing affected customers on 22 December."
  - "Names, email addresses, dates of birth and postcodes were taken from a platform used to email customers."
  - "Investment systems were not affected, Fidelity said, and client money and investments remain safe."
  - "Fidelity has not said how many customers are affected; 1.7 million is its whole UK customer base."
  - "The risk now is impersonation: that mix of details makes a fake Fidelity message look genuine."
affects:
  - name: "Fidelity International"
sources:
  - url: https://www.computing.co.uk/news/2026/security/fidelity-data-breach-exposes-uk-customer-details
    title: "Fidelity data breach exposes UK customer details"
    publisher: "Computing"
  - url: https://breachnews.com/breaches/fidelity-international-confirms-data-breach-uk-personal-investing-customers/
    title: "Fidelity International Confirms Data Breach Exposed UK Personal Investing Customer Details"
    publisher: "BreachNews"
related: [security]
---

Fidelity International confirmed on 23 December 2026 that an unauthorised third party obtained personal details belonging to some customers of its UK Personal Investing business. The data did not come from the systems that hold investments. Fidelity said it was taken through a platform used to email customers, which sits apart from its investment platforms, and that the unauthorised access was removed immediately once found.

Affected customers began receiving emails on 22 December, and Fidelity posted a notice on its UK website on 23 December. The company has not said how many people are affected, when the access began, how the intruder got in, or which platform was involved.

```callout
tone: yellow
title: "Watch the headline number"
icon: warning
body: |
  Reports put Fidelity at about 1.7 million UK customers and roughly
  120 billion pounds under management. That is the size of the whole UK
  business, not the number of people in this breach. Fidelity has not
  published an affected count.
```

## What was taken, and what was not

Fidelity's investigation confirmed four kinds of information were obtained:

```compare
wide: true
columns:
  - title: "Taken"
    tone: red
    icon: warning
    items:
      - "Name"
      - "Email address"
      - "Date of birth"
      - "Postcode"
  - title: "Not on Fidelity's list"
    tone: green
    icon: shield-check
    items:
      - "Passwords or login credentials"
      - "Bank details"
      - "National Insurance numbers"
      - "Account balances or holdings"
```

The customers in scope hold retail products such as ISAs, self-invested personal pensions and general investment accounts. Fidelity said its workplace pension and adviser platform businesses were not affected, and that all client money and investments remain safe and secure.

That boundary matters, but it does not make the leak harmless. A name tied to a birth date, a postcode, an email address and a known investment relationship is the raw material for a convincing impersonation: a caller or message that already knows those details sounds like the real firm, and can be used to talk a customer into handing over the credentials and codes that were not taken.

## The third UK investment firm hit in December

Fidelity is the third major UK investment platform to report a breach this month. Hargreaves Lansdown earlier confirmed customer data including National Insurance numbers, birth dates and account balances was stolen, while AJ Bell reported a separate attack exposing a small number of customers and took some services offline. There is no evidence linking the three incidents.

The pattern worth noting is where the data sat. In Fidelity's case the attackers never needed the investment systems: a customer communications platform held enough personal detail to target investors directly. Data held outside core systems, for emailing or servicing customers, is still data an attacker can use.

## What to do now

Fidelity said there is no specific action customers need to take, and that it is contacting affected customers directly. The practical steps are about treating unexpected contact as untrusted until checked:

```steps
title: "Steps for Fidelity International customers"
items:
  - title: "Verify through the site, not the message"
    body: "If an email, text or call claiming to be Fidelity asks for action, do not use its links or numbers. Open fidelity.co.uk yourself, sign in there, and use the contact details on the official site to check whether the request is real."
  - title: "Never share passwords or security codes"
    body: "Knowing a name, birth date and postcode does not prove a caller is Fidelity. Refuse any request for a password, passcode or one-time code, and end the call."
  - title: "Expect pension and ISA themed scams"
    body: "Messages about account reviews, tax allowances, transfers or urgent security checks fit what the stolen data reveals. Slow down on any request to move money, and confirm it through a number already known to be genuine."
  - title: "Keep the notification email"
    body: "Customers emailed on 22 December should keep that message. If a suspicious approach follows, the dates and wording help Fidelity and the bank trace what happened."
```

Two answers are still missing: how many customers had details taken, and how the email platform was entered. Until Fidelity publishes those, customers cannot judge whether the same route puts other firms' mailing lists at risk, so the safe assumption is that any message that knows a birth date and postcode may still be fake.
