---
title: "LifeStance confirms breach after 1.7 million email addresses surface in leak"
summary: "LifeStance confirmed on 2 Dec 2026 that attackers reached patient data through a marketing vendor, as 1.7 million email addresses landed in Have I Been Pwned."
date: "2026-12-03T08:55:00Z"
section: "breach-watch"
tags: [lifestance-health, data-breach, healthcare, ransomware, mental-health, phishing]
layout: "standard"
accent: "red"
kicker: "Confirmed breach"
pointsTitle: "In short"
points:
  - "LifeStance confirmed on 2 Dec 2026 that an intruder reached patient data through a third-party marketing vendor."
  - "Have I Been Pwned loaded the leaked data the same day: 1.7 million unique email addresses, plus names, phone numbers and appointment dates."
  - "LifeStance says health records, Social Security numbers, insurance details and financial data were not affected."
  - "Patients can now check exposure safely through Have I Been Pwned instead of opening any emailed download link."
affects:
  - { name: "LifeStance Health" }
sources:
  - url: "https://techcrunch.com/2026/12/02/hacking-group-claims-data-breach-at-therapy-platform-lifestance-by-mass-emailing-patients/"
    title: "Hacking group claims data breach at therapy platform LifeStance by mass-emailing patients"
    publisher: "TechCrunch"
  - url: "https://wtbx.com/2026/12/02/telehealth-platform-lifestance-health-discloses-data-breach/"
    title: "Telehealth platform LifeStance Health discloses data breach"
    publisher: "Reuters"
  - url: "https://haveibeenpwned.com/Breach/LifeStance"
    title: "LifeStance Data Breach"
    publisher: "Have I Been Pwned"
related: ["security"]
---

LifeStance Health has confirmed a data breach, a day after a hacking group emailed patients directly to tell them their information had been stolen. The US mental-health provider, which runs clinics and telehealth services in 35 states and supports more than 8,000 providers, said on 2 December 2026 that an intruder reached some of its data through an unnamed third-party marketing vendor.

The confirmation changes the picture from the first reports, which described the incident as an unconfirmed claim. LifeStance now says the access happened, while disputing how far it went.

```callout
tone: red
title: "Do not open the download links"
icon: warning
body: |
  Emails offering a download of the LifeStance dataset are still circulating. Delete them. Nothing in the leak needs downloading to check whether you are affected — use the signed-in check described below instead.
```

## What LifeStance confirmed

A company spokesperson told TechCrunch on 2 December that a third party gained unauthorised access to certain LifeStance data through a third-party site. Reuters reported the same day that the breach appeared to stem from a marketing vendor, and that patient names, phone numbers and email addresses were accessed.

LifeStance drew a line around what it says was not touched: Social Security numbers, insurance information, financial data and electronic health records. The spokesperson added that the company launched a review of its own systems at once and found no signs of data being taken from them, and that the review is still running. The vendor has not been named, and the company has not said how many people are affected or when it will send formal notices.

## What the leaked data contains

The group calling itself Redwire says it stole records for about 2.1 million patients and published them after LifeStance refused to pay. That figure is the group's own claim and remains unverified. What is now independently counted is the set loaded by breach-notification service Have I Been Pwned on 2 December: 1.7 million unique email addresses belonging to patients and staff.

Have I Been Pwned lists the leaked material as holding names, email addresses, phone numbers, health-care providers, insurance carriers and appointment dates, along with a large set of survey answers, patient reviews and support tickets, some holding sensitive personal details. TechCrunch examined a copy of the data and verified part of it against public records, finding patient names, email addresses, phone numbers and referral sources, plus the names of some patients' mental-health providers.

One gap between the accounts is still open. LifeStance says insurance information was not affected, while the leaked files as catalogued by Have I Been Pwned include insurance carriers and appointment dates. Neither side has explained the difference yet, so patients should treat insurance details as possibly exposed until LifeStance clarifies.

```chart
type: hbar
title: "Claimed patients vs email addresses loaded"
unit: million
source: "Redwire claim via TechCrunch; Have I Been Pwned"
labels: ["Patients claimed", "Emails loaded"]
series:
  - name: "Records"
    values: [2.1, 1.7]
```

The two numbers count different things: Redwire's 2.1 million is a claimed patient count, while the 1.7 million is the number of unique email addresses in the set Have I Been Pwned received. A patient can appear in one count without appearing in the other.

```timeline
title: "How the incident became public"
items:
  - date: "2 Dec 2026"
    title: "Patients emailed directly"
    body: "Redwire emails patients overnight, saying their data was stolen and linking to a leak site."
  - date: "2 Dec 2026"
    title: "LifeStance confirms the breach"
    body: "The company tells TechCrunch and Reuters that an intruder reached data through a marketing vendor."
  - date: "2 Dec 2026"
    title: "Leak loaded by HIBP"
    body: "Have I Been Pwned adds the breach with 1.7 million unique email addresses and flags it as sensitive."
  - date: "Still open"
    title: "Scope and notices awaited"
    body: "LifeStance has not named the vendor, given a patient count, or said when formal notices will go out."
```

## What patients should do now

Because Have I Been Pwned has flagged this breach as sensitive, it is not publicly searchable: someone else cannot look up whether a given address appears in it. Patients need to sign in to their own Have I Been Pwned dashboard and check the results for their own address there.

```steps
title: "If you are a LifeStance patient"
items:
  - title: "Check exposure safely"
    body: "Sign in to your Have I Been Pwned dashboard and look under Breaches for your own email address. Do not download the leaked files or open emailed links to them."
  - title: "Delete the extortion emails"
    body: "Messages from the group, or pretending to be from it, may carry malware or phishing links. Delete them and do not reply."
  - title: "Change reused passwords"
    body: "Change any password reused on other accounts, and turn on two-factor authentication where it is offered."
  - title: "Watch for targeted phishing"
    body: "Expect messages that quote real appointment or provider details. Verify anything about billing or care through contact details found independently, never through a link in an unexpected message."
  - title: "Check insurance statements"
    body: "Look over insurance and billing statements for unfamiliar activity, and report anything odd to the insurer and to LifeStance."
  - title: "Wait for the formal notice"
    body: "LifeStance has said it will share more as its review continues. A formal breach notice and possibly a filing with the US Department of Health and Human Services should follow."
```

## What is still unknown

How Redwire got in, how long the access lasted, which vendor was involved, and how many patients are affected all remain unanswered. The same group has listed other health-care organisations on its leak site in recent days, so the LifeStance case is part of a wider run of attacks on the sector rather than a one-off.
