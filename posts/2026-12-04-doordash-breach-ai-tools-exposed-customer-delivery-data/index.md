---
title: "DoorDash confirms breach: AI tools used to steal customer and Dasher data"
summary: "DoorDash said on 3 December 2026 that attackers using automated AI tools reached its systems between 22 October and 25 November, taking names, emails, phone numbers and delivery addresses in four countries."
date: 2026-12-04T12:30:00Z
updated: 2026-12-08T01:08:40Z
section: breach-watch
tags: [data-breach, ai-agents, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
points:
  - "Attackers used automated AI tools to exploit a flaw in DoorDash systems, reaching user data between 22 October and 25 November 2026."
  - "Names, email addresses, phone numbers and delivery addresses were taken in the US, Canada, Australia and New Zealand. A small group of Dashers also lost delivery counts and referral bonus details."
  - "Passwords, payment card details and full bank account numbers were not accessed. DoorDash has not said how many people were affected."
  - "Have I Been Pwned loaded the stolen data on 7 December: 273.9 million unique email addresses, about 120.5 million of them new to the service. DoorDash has not confirmed the figure."
affects:
  - { name: "DoorDash", logo: doordash }
image:
  file: "doordash-delivery-driver.webp"
  alt: "A DoorDash courier in a red DoorDash shirt carrying a red delivery bag and a takeout bag on a city sidewalk"
  caption: "Image: DoorDash"
sources:
  - url: https://help.doordash.com/en-us/dashers/article/dx-november-2026-security-incident
    title: "What to know about a recent DoorDash security incident"
    publisher: "DoorDash Help Center"
  - url: https://www.bleepingcomputer.com/news/security/doordash-discloses-data-breach-caused-by-ai-powered-cyberattack/
    title: "DoorDash discloses data breach caused by AI-powered cyberattack"
    publisher: "BleepingComputer"
  - url: https://www.securityweek.com/doordash-user-information-compromised-in-ai-assisted-attack/
    title: "DoorDash User Information Compromised in AI-Assisted Attack"
    publisher: "SecurityWeek"
  - url: https://www.helpnetsecurity.com/2026/12/04/doordash-data-breach-ai-tools/
    title: "DoorDash breached by attackers using AI, user data accessed"
    publisher: "Help Net Security"
  - url: https://www.bleepingcomputer.com/news/security/doordash-hack-allegedly-exposed-274-million-email-addresses/
    title: "DoorDash hack allegedly exposed 274 million email addresses"
    publisher: "BleepingComputer"
  - url: https://techcrunch.com/2026/12/07/doordash-data-breach-leaks-over-273m-users-addresses/
    title: "DoorDash data breach leaks over 273M users' addresses"
    publisher: "TechCrunch"
---

DoorDash has confirmed a data breach in which attackers used automated AI tools to break into its systems and take user information. The company disclosed the incident on 3 December 2026, saying it found the unauthorised activity in November, shut it down and patched the affected systems.

The disclosure stands out for what DoorDash says about how the break-in happened. Its investigation found that the attackers used automated AI tools to exploit a vulnerability and then reach information about users. The company has not named the flaw, described the tools, or said how many people were affected, and it does not know who the attackers are or why they struck.

The breach reaches users in the United States, Canada, Australia and New Zealand. DoorDash's international brands Deliveroo and Wolt were not affected. The company has told affected users directly, contacted law enforcement, and brought in an independent cybersecurity firm to help with the response.

## What was taken

Most of what was taken is contact information: names, email addresses, phone numbers, and delivery addresses or drop-off locations. For a relatively small group of Dashers, the company's couriers, the attackers also reached the number of deliveries made or assigned, the date of the first delivery, and some referral bonus amounts.

## What was not taken

DoorDash says no passwords, payment card information or full bank account numbers were accessed. Government-issued ID numbers and driver's licence details belonging to Dashers were also untouched. The company says it has no evidence so far that the stolen information has been used to harm anyone, but the combination of a real name, phone number and home address is exactly what targeted phishing needs.

## The scale, a week on

The breach is far larger than DoorDash's disclosure suggested. On 7 December, breach notification service Have I Been Pwned loaded a copy of the stolen data and confirmed it is genuine, not recycled from older leaks. The dataset holds 273.9 million unique email addresses described as coming from the DoorDash breach. About 56 percent of those addresses were already in the service's database from earlier breaches, which still leaves roughly 120.5 million newly exposed.

The count is email addresses, not people: one person can hold several addresses, and old accounts, merchants and drivers are in the data too. DoorDash, which counts about 56 million customers, has not confirmed the figure and has still not said how many people were affected.

A new group calling itself The Cabal claimed the attack on 4 December and published a sample of 6.9 million records on its extortion site, saying it holds more than 300 million records in total. That claim is unconfirmed, and DoorDash says it has no evidence of who the attackers are.

DoorDash said it notified all affected users, but that appears to hold only for its partners: there are no reports of ordinary customers receiving such a notice. Anyone who has ever ordered with DoorDash should check their email address at [Have I Been Pwned](https://haveibeenpwned.com/Breach/DoorDash) and expect phishing that uses their real name and home address.

```timeline
title: "How the breach unfolded"
items:
  - date: "22 Oct – 25 Nov 2026"
    title: "Attackers probe and reach DoorDash systems"
    body: "DoorDash dates the intrusion to this window. It has not said when the attackers first gained access or how long they held it."
  - date: "Nov 2026"
    title: "DoorDash spots the intrusion"
    body: "The company discovers the unauthorised activity, shuts it down and patches the affected systems."
  - date: "3 Dec 2026"
    title: "Disclosure"
    body: "DoorDash tells affected users and publishes its incident notice, saying automated AI tools were used to exploit a vulnerability."
  - date: "7 Dec 2026"
    title: "Stolen data surfaces at full scale"
    body: "Have I Been Pwned loads a dataset of 273.9 million unique email addresses from the breach and confirms it is genuine. The Cabal, which claimed the attack on 4 December, says it holds more than 300 million records."
```

## What to do now

```steps
title: "If you use DoorDash"
items:
  - title: "Expect messages that know your name and address"
    body: "Scammers can now send texts, emails and calls that use your real name, phone number and delivery address. A message that knows those details is not proof it comes from DoorDash."
  - title: "Never share a password or sign-in code"
    body: "DoorDash says it will never ask for your password or sign-in code. Treat any message asking for either as a scam, however polished it looks."
  - title: "Do not pay or verify through a link"
    body: "Ignore delivery messages that ask you to pay a fee, confirm an order or enter a code through a link. Open the DoorDash app yourself instead."
  - title: "Check your DoorDash account"
    body: "Look over recent orders and account details in the app, and make sure the password is one you use nowhere else."
  - title: "Report anything odd through the app"
    body: "If a message looks wrong, contact DoorDash directly through the app rather than replying to the message."
```

DoorDash says it has closed the vulnerability and is expanding its use of AI to find and fix weaknesses in its own systems. It has set up a dedicated call center for questions, with the details in its [incident notice](https://help.doordash.com/en-us/dashers/article/dx-november-2026-security-incident).
