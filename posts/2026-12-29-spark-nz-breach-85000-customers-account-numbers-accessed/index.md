---
title: "Spark NZ breach: 85,000 customers had contact and account details accessed"
summary: "Spark said on 28 December 2026 that names, emails, phone and account numbers of about 85,000 customers were accessed, plus home addresses for about 2,000."
date: 2026-12-29T00:55:00Z
updated: 2026-12-29T01:08:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Spark confirmed on 28 December 2026 that information on about 85,000 customers was accessed without authorisation."
  - "The data covers names, email addresses, phone numbers and Spark account numbers, plus physical addresses for about 2,000 people."
  - "Spark says passwords, card and banking details and identity documents were not part of the accessed information."
  - "Both the Spark and Skinny websites were taken offline on 26 December and restored the same evening."
  - "The Privacy Commissioner has been notified and affected customers are being contacted directly."
affects:
  - name: "Spark New Zealand"
image:
  file: "spark-headquarters-wellington.webp"
  alt: "A Spark office building in Wellington with the company star logo on its facade"
  caption: "Image: Wikimedia Commons"
sources:
  - url: https://www.chrislynchmedia.com/news-items/personal-information-of-85000-spark-customers-accessed-in-security-breach/
    title: "Personal information of 85,000 Spark customers accessed in security breach"
    publisher: "Chris Lynch Media"
  - url: https://headline.nz/story/s135473/
    title: "Spark confirms 85,000 customers data accessed in cyber breach"
    publisher: "Headline NZ, compiling 1News, Stuff and NZ Herald"
related: [security]
---

Spark, New Zealand's largest telecommunications company, confirmed on 28 December 2026 that personal information belonging to roughly 85,000 customers had been reached without permission. The disclosure came two days after the company pulled both its own website and that of Skinny, its budget mobile brand, offline on Boxing Day, 26 December, after spotting activity it described as suspicious.

A Spark spokesperson told Chris Lynch Media that the activity was shut down, extra security measures were added, and both sites were back the same evening. The investigation that followed found that customer records had still been accessed. Spark apologised, said all systems were running again with the added measures in place, and said its core systems had not been compromised.

```chart
type: hbar
title: "Customers Spark says were affected"
unit: customers
source: "Spark statement reported 28 December 2026"
labels: ["Names, contacts, account numbers", "Physical addresses as well"]
series:
  - name: Customers
    values: [85000, 2000]
```

## What was accessed, and what was not

For the roughly 85,000 customers, Spark lists first and last names, email addresses, phone numbers and Spark account numbers. For a smaller group of about 2,000, physical addresses were accessed too. That address subset is the sharpest part of the exposure: a name paired with a home address, a phone number and an account number is enough to make a scam call, text or letter look convincingly official.

Spark was explicit about the limits. Passwords were not in the accessed set, and neither were credit card or banking details or identification documents. That means there is no password reset forced by this incident itself, and no card replacement indicated by the evidence published so far. It also means the main risk is impersonation rather than direct account entry: criminals who know a real account number can quote it back to win trust before asking for the things Spark says were not taken, such as a password, a one-time code or payment details.

What Spark has not explained is how the access happened, which system the records came from, whether the data was copied out, or whether Skinny customers are among the 85,000. The company has notified the Office of the Privacy Commissioner and says it is contacting affected customers directly with details of what was accessed and steps to stay safe online.

## What Spark customers should do

```steps
title: "If Spark contacts you, or even if it has not yet"
items:
  - title: "Treat account numbers as public"
    body: "A caller or message quoting your real Spark account number no longer proves it is Spark. Hang up and call Spark back through the app, the website you type yourself, or a number from a bill."
  - title: "Never hand over codes or passwords"
    body: "Spark says passwords were not accessed. Any request for a password, verification code or card details in the name of this breach is a scam pattern, not a recovery step."
  - title: "Watch for address-based scams"
    body: "About 2,000 customers had physical addresses accessed. Be wary of unexpected letters, deliveries or visits that reference your Spark account."
  - title: "Forward scam texts"
    body: "New Zealanders can forward suspicious text messages free to 7726, and report losses to their bank immediately if money or codes were shared."
```

The unanswered question is the route in. A carrier that can take two public websites offline within hours, restore them the same evening and still find 85,000 customer records accessed has a gap somewhere between its public sites and its customer data. Until Spark names that gap, customers should assume the contact and account details listed above can be used against them, and judge every approach claiming to be Spark by the channel it arrives on, not by how much it knows.
