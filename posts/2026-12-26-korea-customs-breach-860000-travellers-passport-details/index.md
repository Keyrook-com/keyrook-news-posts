---
title: "Korea Customs breach may expose 860,000 travellers' passport details"
summary: "South Korea's customs agency said on 25 December 2026 that a suspected AI-assisted hack of its traveller declaration site may have exposed data on about 860,000 people."
date: 2026-12-26T00:55:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "The Korea Customs Service disclosed the incident on 25 December 2026 after detecting abnormal access on 22 December and blocking it."
  - "About 860,000 travellers may be affected, from records collected over roughly five years on the online declaration site."
  - "Data at risk includes names, birth dates, the first three passport characters, declaration details and family counts."
  - "The agency suspects artificial intelligence was used, but has not explained how, and the exact scale is still under investigation."
  - "Watch for messages impersonating customs or travel officials, and verify any request through official channels yourself."
affects:
  - name: "Korea Customs Service"
image:
  file: "korea-customs-declaration-security.jpg"
  alt: "A combination padlock over a red-lit circuit board"
  caption: "Image: Reuters"
sources:
  - url: https://goldsea.com/article_details/ai-suspected-in-hack-of-860000-s-korean-traveler-data
    title: "AI Suspected in Hack of 860,000 S. Korean Traveler Data"
    publisher: "Reuters via Goldsea"
  - url: https://www.aviacionline.com/english/commercial-aviation/asia-pacific/south-korea-s-customs-service-attributes-hack-that-exposed-data-of-860-000-travellers-to-ai_a6b2eaf4e5854ea63b19f782b
    title: "South Korea's Customs Service Attributes Hack That Exposed Data of 860,000 Travellers to AI"
    publisher: "Aviacionline"
related: [security]
---

South Korea's customs agency said on 25 December 2026 that the website travellers use to declare goods online was breached, and that personal data on an estimated 860,000 people may have been exposed. Reuters reported the disclosure, which came three days after the agency detected the intrusion.

The Korea Customs Service said it spotted abnormal access on 22 December and immediately blocked it with emergency security measures. It held an emergency meeting on 24 December, set up a response team, and asked the National Intelligence Service and the Korea Internet and Security Agency to inspect its systems jointly. The agency also sent notifications to people whose information may have been compromised.

```stats
wide: true
caption: "Figures given by the Korea Customs Service on 25 December 2026"
items:
  - value: "860,000"
    label: "Travellers who may be affected"
    note: "Agency estimate, still being checked"
    tone: red
  - value: "5 years"
    label: "Of declaration records in scope"
    tone: yellow
  - value: "22 Dec"
    label: "Abnormal access detected and blocked"
    tone: blue
  - value: "25 Dec"
    label: "Incident disclosed publicly"
    tone: blue
```

## What may have been exposed

The data at risk is the kind that makes a later scam message look convincing. According to the agency, it includes names, dates of birth, the first three characters of passport numbers, some customs declaration details, the number of accompanying family members, and whether a traveller was a crew member. The remaining six characters of each nine-character passport number were masked in the system, so full passport numbers were not in the exposed fields as described.

That distinction matters, but only up to a point. A name paired with a birth date, partial passport number and real travel details is enough to craft a message that sounds like it comes from an airline, an airport, a customs office or a tax refund service. It can also help an attacker answer identity questions or guess at accounts where birth dates are used as a check.

The agency has not said that every record was taken. The 860,000 figure is its estimate of people whose information may have been exposed, drawn from about five years of records, and it warned the exact scale is still being established. No payment details, phone numbers or email addresses were listed among the exposed fields in the reports of its statement, though the agency has not said the list is final.

## The AI claim, and what is not known

The customs service described the attack as a suspected hack involving artificial intelligence. Neither Reuters nor Yonhap reported any explanation of how AI was supposedly used, who was behind the intrusion, or how long the attacker had access before 22 December. Readers should treat the AI element as an official suspicion, not an established finding.

What is established is narrower: unauthorised access reached a government web system holding traveller records, staff detected and blocked it on 22 December, and the public was told on 25 December, in the middle of the holiday travel period. The agency said it is investigating the full extent and circumstances.

```timeline
title: "How the incident unfolded"
items:
  - date: "22 Dec 2026"
    title: "Abnormal access detected"
    body: "The customs service says it found unusual access to the traveller declaration website and blocked it the same day."
  - date: "24 Dec 2026"
    title: "Emergency response set up"
    body: "Officials held an emergency meeting, formed a response team and moved to emergency duty."
  - date: "25 Dec 2026"
    title: "Public disclosure"
    tone: red
    body: "The agency announced that data on about 860,000 people may have been exposed and notified those possibly affected."
```

## What to do if you declared goods online

There is no password to change here, and no action that retrieves data once it has been copied. The practical risk is impersonation: messages that quote a real trip, a real declaration or a partial passport number to extract money, codes or full documents.

```steps
title: "Protect yourself after the Korea Customs disclosure"
items:
  - title: "Treat customs messages as untrusted"
    body: "Do not follow links or pay fees from texts, emails or calls claiming to be customs, an airport or a refund service. Open the official site yourself instead."
  - title: "Never share the rest of your passport number"
    body: "An attacker may already hold the first three characters. Refuse requests to confirm the remaining characters, birth date or travel dates to an unsolicited caller."
  - title: "Check accounts that use birth dates"
    body: "Where a bank, airline or government account uses your birth date as a security check, add a stronger second factor such as an authenticator app or passkey."
  - title: "Keep the agency notification"
    body: "If a notification arrived, save it. It is the record that your data was in scope if a later dispute or fraud report needs it."
```

In South Korea, people can call 118 without an area code for advice about personal data and to report a leak. Travellers outside South Korea should contact their own passport authority only if they see signs of misuse, such as border or airline records they do not recognise; a partial passport number alone does not require a new passport.

## Why this one matters

The incident is the latest in a run of breaches in South Korea affecting banks, financial firms, a state utility and the justice ministry, Reuters noted. A customs declaration system is easy to overlook because travellers use it once and forget it, yet it quietly accumulates identity and travel records for years. Five years of declarations, kept in one web system, turned a single intrusion into a problem for an estimated 860,000 people.

For now, the open questions are the ones that decide how serious this becomes: whether records were actually copied, how the attacker got in, and whether the final count matches the estimate. The agency has promised to establish the exact scale; until it does, anyone who filed an online declaration for South Korea in recent years should assume their name, birth date and travel details could be used to make a scam look real.
