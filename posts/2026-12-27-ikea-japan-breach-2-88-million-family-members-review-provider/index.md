---
title: "IKEA Japan breach may expose 2.88 million Family members"
summary: "IKEA Japan said on 25 December 2026 that names, email addresses and order details for about 2.88 million IKEA Family members may have leaked at its review provider."
date: 2026-12-27T00:50:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "IKEA Japan disclosed the possible leak on 25 December 2026; the break-in was at the outside firm that manages product reviews."
  - "About 2.88 million IKEA Family members are in scope: those emailed a review request on or before 31 August 2024."
  - "Names or nicknames, email addresses and order details for the reviewed product may have leaked."
  - "IKEA Japan says addresses, phone numbers, birth dates, login passwords and card details were not included."
  - "No misuse had been confirmed, and IKEA says no immediate action is needed beyond watching for fake messages."
affects:
  - name: "IKEA Japan"
    logo: ikea
image:
  file: "ikea-kitchen.webp"
  alt: "An IKEA kitchen and dining display with white cabinets, a wooden table and colourful stools"
  caption: "Image: IKEA"
sources:
  - url: https://coki.jp/article/column/104540/
    title: "IKEA information leak affects 2.88 million people, even without writing a review"
    publisher: "coki"
  - url: https://japancyberwatch.com/articles/casio-yotpo-breach-japanese-online-stores-2026
    title: "IKEA and Casio are among at least nine companies in Japan hit by the Yotpo breach"
    publisher: "Japan Cyber Watch"
related: [security]
---

IKEA Japan said on 25 December 2026 that personal data for about 2.88 million customers may have leaked after unauthorised access at the outside company that manages its product reviews. The people in scope are IKEA Family members who were emailed a request to review a product on or before 31 August 2024.

That definition matters. A member does not need to have written a review to be included, and many people will not remember a review request from more than two years ago. IKEA Japan is contacting affected customers in turn, so the absence of a message so far does not settle whether a given member is in the group.

```stats
wide: true
caption: "Figures from IKEA Japan's notice of 25 December 2026"
items:
  - value: "2.88M"
    label: "Members who may be affected"
    note: "Possible leak, not confirmed theft for each person"
    tone: red
  - value: "31 Aug 2024"
    label: "Review-request cutoff"
    note: "Requests sent on or before this date"
    tone: yellow
  - value: "25 Dec"
    label: "Public disclosure"
    tone: blue
  - value: "14 Dec"
    label: "Access contained at the provider"
    note: "Per the review provider's statement"
    tone: blue
```

## What may have leaked

IKEA Japan listed three kinds of information: a name or nickname, an email address, and order information for the product covered by the review request. It said postal addresses, telephone numbers, dates of birth, login passwords and credit card information were not included, and that no misuse had been confirmed.

The notice does not name the review company. IKEA operations in other countries have named Yotpo, the reviews and loyalty platform hit in a wider December incident affecting many retailers, and Yotpo has said a third party downloaded shopper order data from some merchant stores before the access was contained by 14 December 2026. IKEA Japan has not confirmed that name in its own notice, so the link rests on the wider IKEA disclosures rather than the Japanese statement alone.

The age of the data raises its own question. Review requests sent by August 2024 were still held by the provider in December 2026, long after the review itself would have been written or ignored. A name, an email address and a real product order are enough to make a later refund, delivery or warranty message look genuine.

## What IKEA Family members should do now

```steps
title: "Protect yourself after the IKEA Japan disclosure"
items:
  - title: "Expect messages quoting a real product"
    body: "A message that names something actually bought has not proved it came from IKEA. Open the official site or app yourself instead of using links in the message."
  - title: "Do not hand over codes or card details"
    body: "IKEA Japan says passwords and card details were not in the leaked set. A request to confirm either one to secure an account is a warning sign."
  - title: "Wait for direct contact, then verify it"
    body: "IKEA Japan is contacting affected customers in turn. Check any notice against the official site before acting on it."
  - title: "Use the official support line"
    body: "IKEA Japan listed its customer support centre, 050-4560-0494, open 10:00 to 18:00 Japan time, for questions about this incident."
```

No password change is forced by this disclosure, because IKEA Japan says login passwords were not included. The practical risk is targeted phishing built on a real name, a real email address and a real order, arriving months later when the disclosure has been forgotten.

## Why this one matters

The break-in was not at IKEA itself, yet it reached millions of IKEA customers. That is the pattern of the wider review-provider incident: each retailer handed over the names, addresses and order details needed to ask for reviews, and a single provider compromise turned those separate copies into one large leak.

The open questions are how many of the 2.88 million records were actually taken, why data from review requests sent by August 2024 was still retained, and whether IKEA Japan will name the provider. Until then, members who received a review request by that date should treat any message quoting a past IKEA order with suspicion.
