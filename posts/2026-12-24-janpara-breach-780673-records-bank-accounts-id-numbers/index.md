---
title: "Janpara breach leaks 780,673 records, including bank accounts and ID numbers"
summary: "Janpara confirmed on 23 December 2026 that 780,673 customer and staff records leaked through a website contractor, including bank details and ID numbers for some."
date: 2026-12-24T12:55:00Z
section: breach-watch
tags: [data-breach, passwords, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Janpara announced the leak on 23 December 2026; access came on 11 December through a website contractor."
  - "The 780,673 records are not a headcount: 690,642 are member records with names, addresses and hashed passwords."
  - "Bank account details sit in 3,420 records, and 2,250 records also hold an identity document type and number."
  - "All member passwords were invalidated on 15 December, so members must set a new one to sign in."
  - "My Number cards and images of identity documents were not included, Janpara said."
affects:
  - name: "Janpara"
sources:
  - url: https://smartscope.blog/en/blog/janpara-780-673-record-data-breach-some-bank-2026/
    title: "Janpara 780,673-Record Data Breach: Some Bank Accounts Exposed, Password Reset Required"
    publisher: "SmartScope"
  - url: https://itdef.net/en/learn/janpara-data-breach-2026
    title: "Janpara Data Breach (780,673 Records)"
    publisher: "ITD"
related: [security]
---

Janpara, the Japanese retailer that buys and sells used computers and phones, said on 23 December 2026 that personal information leaked after an intruder reached its servers through the development environment of the contractor that builds its website. The company put the total at 780,673 records covering customers and staff.

That figure counts records, not people. One person who used several Janpara services can appear in more than one group, and Janpara has not said how many individuals the records represent.

```chart
type: hbar
title: "Records leaked, by group"
unit: records
source: "Janpara notice, 23 December 2026"
labels: [Members, Free appraisal, New registrants, Employees, Mail-in buyback, Online store, Bank details 2007]
series:
  - name: Records
    values: [690642, 72969, 7324, 4859, 3304, 1459, 116]
```

## What each group lost

Member records make up most of the leak. For those 690,642 records, Janpara listed names, postal addresses, email addresses and passwords stored as hashes. Members who had used the buyback service also had details such as dates of birth and occupation in scope.

Older services account for the rest. Free appraisal users from October 2002 to March 2017 lost names, email addresses and phone numbers across 72,969 records. A smaller set of 1,459 online store customers from 2001 lost names, email addresses, phone numbers and addresses, while 7,324 people who registered for the member service in mid-2007 had email addresses exposed. Staff records, including former employees, cover employee numbers and names for 4,859 people.

The sharpest exposure sits in two small groups. Applicants for the mail-in buyback service, 3,304 records from the same 2002 to 2017 period, had bank name, branch name and account number taken alongside name, contact details, address, occupation category and date of birth. Within that group, 2,250 records also include the type and number of an identity document. Another 116 records from July 2007 hold an email address plus bank, branch, account number and account holder name. Janpara said My Number cards and images of identity documents were not part of the leak.

## How it unfolded

```timeline
title: "Janpara breach timeline"
items:
  - date: "11 Dec 2026"
    title: "Access through the contractor"
    body: "An intruder reached Janpara servers by way of the website contractor development environment."
  - date: "14 Dec 2026"
    title: "Breach discovered"
    body: "Janpara cut the connections involved and changed authentication credentials."
  - date: "15 Dec 2026"
    title: "Member passwords invalidated"
    body: "Every existing member password stopped working, forcing a reset at sign-in."
  - date: "16 Dec 2026"
    title: "Regulator notified"
    body: "Janpara reported the case to the Personal Information Protection Commission and consulted police."
  - date: "23 Dec 2026"
    title: "Leak announced"
    body: "The company published the 780,673-record breakdown and said affected people would be contacted in turn."
```

Janpara said the incident is separate from unauthorised access to its order status lookup page, which it disclosed on 17 December. The contractor has not been named, and the company has not explained how the development environment itself was entered, or whether the leaked data has been published or offered for sale.

## What to do now

```steps
title: "Steps for Janpara customers"
items:
  - title: "Reset the member password on the official site"
    body: "Old passwords no longer work. On the member sign-in page, use the forgotten-password link, enter the registered email address, then set a new password after signing in with the temporary one sent by email. Only follow a reset email that was requested personally."
  - title: "Change any reused password elsewhere"
    body: "Member passwords were hashed, not plain text, but a weak or reused password can still be guessed or tried on other services. Change it anywhere else it was used, starting with email and banking."
  - title: "Watch bank accounts if buyback details were given"
    body: "Anyone who sent bank details for a mail-in buyback, or registered them in 2007, should check statements for unfamiliar transfers and ask the bank about alerts or limits on the account."
  - title: "Treat Janpara-themed contact as untrusted"
    body: "Names, addresses, birth dates and service history make impersonation easy. Do not open links or enter passwords from unexpected email, text messages or calls claiming to be Janpara; check through the official site instead."
```

The entry point is the lesson beyond Janpara. A contractor development environment held a route into production data spanning more than two decades of customers, including bank and identity details from services that ended in 2017. Until Janpara explains how that route was protected, the safe assumption for affected customers is that the details listed above are in unknown hands, and password resets plus bank monitoring are worth doing now rather than after a notification letter arrives.
