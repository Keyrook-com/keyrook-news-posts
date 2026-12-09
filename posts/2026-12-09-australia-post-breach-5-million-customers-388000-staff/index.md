---
title: "Australia Post breach exposes data of 5 million customers and 388,000 staff"
summary: "Australia Post said on 8 December that attackers reached data of about five million customers and about 388,000 staff through two test environments. No banking or ID documents were taken."
date: 2026-12-09T13:05:00Z
section: breach-watch
tags: [data-breach, privacy]
layout: feature
accent: red
kicker: "Breach Watch"
points:
  - "Australia Post found the intrusion on Friday 4 December and disclosed it on Tuesday 8 December. About five million customers are affected, with data limited to name, address and email."
  - "Chief executive Paul Graham said on 9 December that about 388,000 current and former team members were affected, up from the 335,000 in the written statement. Staff data may include phone numbers, birth dates, salary details and super fund names."
  - "The attackers reached two pre-production test environments, not the core systems. Parcel, mail and post office services are running as usual."
  - "No banking or credit card details and no identity documents were taken. No ransom has been demanded and the attacker is not yet known."
  - "Australia Post has started notifying affected customers and staff, and warns it will never contact anyone seeking personal banking details."
affects:
  - { name: "Australia Post" }
image:
  file: "leura-post-office.jpg"
  alt: "A post office building in Leura, New South Wales, Australia"
  caption: "Image: Dietmar Rabich / Wikimedia Commons"
sources:
  - url: https://newsroom.auspost.com.au/australia-post-statement-regarding-cyber-security-incident
    title: "Australia Post statement regarding cyber security incident"
    publisher: "Australia Post"
  - url: https://financialregister.com.au/news/australia-post-ceo-apologises-after-cyber-attack-took-5-million-customer-data-po-86a901
    title: "Australia Post CEO apologises after cyber attack took 5 million customer data points and 388,000 staff details"
    publisher: "The Financial Register"
---

Australia Post, the government-owned postal service that delivers to almost every address in the country, has confirmed a breach reaching the personal data of about five million customers and hundreds of thousands of its own staff. The company spotted the intrusion on Friday 4 December and disclosed it publicly on Tuesday 8 December, days before the Christmas parcel peak.

The written statement put the staff figure at 335,000 current and former team members. At a press conference on Wednesday 9 December, group chief executive Paul Graham gave a higher number: about 388,000 team member details were taken, alongside five million customer data points. He apologised to customers and staff and said the trust placed in the postal service had been breached.

```stats
wide: true
caption: "Figures from Australia Post and its chief executive"
items:
  - value: "5M"
    label: "Customers affected"
    note: "Name, address and email only"
    tone: red
  - value: "388,000"
    label: "Current and former staff affected"
    note: "Updated figure given on 9 December"
    tone: red
  - value: "2"
    label: "Test environments reached"
    note: "Core systems were not infiltrated"
    tone: yellow
  - value: "0"
    label: "Banking, card or ID documents taken"
    note: "No tax file numbers, passports or licences"
    tone: green
```

## What was taken, and what was not

```compare
wide: true
columns:
  - title: "Customer data"
    tone: red
    icon: warning
    items:
      - "Full name"
      - "Home address"
      - "Email address"
      - "Nothing else, according to Australia Post"
  - title: "Team member data"
    tone: red
    icon: warning
    items:
      - "Name, email, phone, address and date of birth"
      - "Employment information"
      - "Salary information in some cases"
      - "Superannuation fund name in some cases"
      - "Next of kin details in some cases"
  - title: "Not taken"
    tone: green
    icon: shield-check
    items:
      - "Bank account details"
      - "Credit card details"
      - "Tax file numbers"
      - "Passports and driver licences"
```

The two systems the attackers reached sat outside the core network. One was a pre-production environment where business customers test their connections to Australia Post systems before going live. The other was used for payroll remediation and software changes. Graham said the core systems that run the business every day were not infiltrated, and parcel, mail and post office services are operating as usual. The incident has been contained and the affected systems secured.

Australia Post has notified the Office of the Australian Information Commissioner and reported the incident to the relevant authorities and regulators, including the national cybercrime agency and the Australian Federal Police. It has set up helplines on 1800 867 025 for customers and 1800 867 019 for team members, and has started contacting affected people directly.

```callout
tone: yellow
title: "What is still not known"
icon: warning
body: |
  Australia Post has not said who was behind the attack, where it came from, or how the attackers got into the test environments. It has not said whether the stolen data has been published or used, and the investigation is continuing. The company confirmed it has received no ransom demand so far.
```

Graham also defended the timing of the disclosure. The company picked up the intrusion quickly on 4 December but waited until it knew what data had been taken before going public, and government ministers were not told until Monday. He said the company followed all the normal protocols for notifying the authorities within the required timeframes.

## What to do now

The data taken is enough to build convincing scam messages: a name and a home address, plus an email address to send it to. Staff face a sharper risk, because salary and super fund details let a scammer pose as a payroll or superannuation contact.

```steps
title: "If you are an Australia Post customer or team member"
items:
  - title: "Expect phishing that knows your name and address"
    body: "The leaked fields let scammers address you by name, quote your home address and claim to be Australia Post. Treat any unexpected message about the breach, a parcel or a refund with suspicion."
  - title: "Never share banking details"
    body: "Australia Post says it will never contact you seeking personal banking details. A message asking for them is a scam, whatever it claims to be about."
  - title: "Go to the source yourself"
    body: "Do not click links in messages about the breach. Open the Australia Post website or app yourself, or call the helpline on 1800 867 025 for customers or 1800 867 019 for team members."
  - title: "Report scam messages"
    body: "Forward scam texts and emails to Scamwatch, Australia's scam-reporting service, so the messages can be tracked and blocked."
```

The breach is the third major Australian incident in a week. Woolworths disclosed a breach of a database holding about 14 million records on 4 December and shut its online shopping on 8 December after finding possible intruder activity in more systems. Coles disclosed a separate incident in November. With the Christmas trading period at its busiest, the timing puts pressure on every retailer still counting its exposure.
