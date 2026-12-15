---
title: "SoftSeal phishing spoofed 101 brands through Microsoft 365"
summary: "Guardio said on 14 December 2026 that SoftSeal phishing spoofed 101 brands through Microsoft 365, passing SPF and DMARC until Microsoft deployed a fix on 6 December."
date: 2026-12-15T12:55:00Z
section: threat-brief
tags: [phishing, microsoft, vulnerabilities]
layout: standard
accent: yellow
kicker: "Threat Brief"
toc: true
points:
  - "SoftSeal mail came from real brand addresses and passed SPF, DMARC and ARC checks."
  - "Guardio counted 101 spoofed brands and more than 50,000 messages in its own view."
  - "Microsoft deployed a containment fix on 6 December 2026. No patch is needed on user devices."
  - "Admins can still hunt October to December mail logs for the SoftSeal header pattern."
affects:
  - name: "Microsoft 365"
    logo: "microsoft"
image:
  file: "softseal-microsoft-365-spoofing.jpg"
  alt: "SoftSeal graphic showing a signed Microsoft message passing SPF, DKIM and DMARC into an inbox"
  caption: "Image: Guardio Labs"
sources:
  - url: https://guard.io/labs/softseal---microsoft-365-flaw-let-attackers-forge-emails-from-major-brands
    title: "SoftSeal - Microsoft 365 flaw let attackers forge emails from major brands"
    publisher: "Guardio Labs"
  - url: https://msrc.microsoft.com/update-guide/vulnerability/ADV260002
    title: "Microsoft guidance on email spoofing through Exchange Online inbound connector configurations"
    publisher: "Microsoft Security Response Center"
related: [security]
---

The sender address was real, the authentication checks passed, and the message was still phishing. Guardio Labs said on **14 December 2026** that a campaign it calls **SoftSeal** spent October and November sending forged mail as **101 major brands**, GitHub, Cisco, Accenture, Hilton, American Airlines and UBS among them. The messages did not merely look like brand mail. They left through Microsoft servers, carried a genuine Microsoft seal, and satisfied the SPF, DMARC and ARC checks that receiving systems use to reject spoofed senders.

Microsoft confirmed the technique after Guardio reported it on 9 November, deployed an out-of-band containment fix on **6 December**, and documented the issue on 10 December as advisory ADV260002. There is no CVE and nothing for home users to install. The value of the disclosure now is in the look-back: mail that arrived during the campaign cannot be trusted just because its headers passed.

```stats
wide: true
caption: "Figures Guardio reported on 14 December 2026"
items:
  - value: "101"
    label: "Brands spoofed"
    note: "GitHub, Cisco, Hilton and UBS among them"
    tone: red
  - value: "50,000+"
    label: "Messages Guardio saw"
    note: "In its own visibility over two months"
    tone: yellow
  - value: "40,000+"
    label: "Final 30 days"
    note: "Across 76 brands before the fix"
    tone: yellow
  - value: "1 in 6"
    label: "Top domains spoofable"
    note: "Guardio estimate for the top 10,000"
    tone: blue
```

Guardio estimates the campaign reached more than 10 million people. That is an extrapolation from the 50,000-plus messages in its own view, not a counted total, so the firm ground is the observed volume and the brand count. Either way, the campaign was accelerating when it stopped: more than 40,000 messages across 76 brands in its final 30 days, then silence after the 6 December fix.

## Four ordinary features, chained

No brand was breached to make this work, and Microsoft says it found no evidence of unauthorised access to customer tenants, mailboxes or data. The attackers rented the trust instead, by chaining standard Microsoft 365 features that each assumed an earlier step had checked who owned the sender domain.

```steps
title: "How a forged message earned a genuine seal"
items:
  - title: "Open a tenant and connect a server"
    body: "The attackers opened a free Microsoft 365 tenant and linked their own mail server through an inbound connector of the on-premises type, a feature meant for hybrid mail setups."
  - title: "Plant a sender address in the headers"
    body: "A forged Received header carried an address copied from the target brand's SPF record. Enhanced Filtering for Connectors, set to skip the real connecting address, judged SPF against the planted one and recorded a pass."
  - title: "Let Microsoft sign the verdict"
    body: "Exchange wrote that pass into an authentication result and sealed it with a genuine Microsoft ARC signature, then sent the message out through shared Microsoft servers."
  - title: "Pass the receiver's own checks"
    body: "At Gmail and elsewhere, the connecting server really was Microsoft, and most large brands authorise Microsoft 365 in their SPF records. SPF aligned, DMARC passed, and the inbox showed no warning."
```

That last step is the uncomfortable part. A strict DMARC policy did not save a brand here, because DMARC only acts on mail that fails authentication, and SoftSeal mail passed. Guardio says any domain whose SPF record includes the Microsoft 365 sending service could be forged the same way, which it puts at roughly one in six of the top 10,000 domains. The fix therefore had to come from Microsoft, and it did: a worldwide containment rule in Microsoft Defender for Office 365 now makes mail matching the pattern fail authentication at the receiving side, alongside action against the attacker tenants.

## What to check now

For most readers, the practical lesson is narrow and durable. During October, November and the first days of December, a message from a real brand address with passing checks could still be a forgery, so any credential entered, payment made or attachment opened from an unexpected brand message in that window deserves a second look. Change the password from the service's own site, revoke other sessions, and check account recovery settings. Going forward, keep the older habit that still works: reach banks, airlines and code hosts through their app or a typed address, never through a link in mail, however authentic the sender looks.

Mail administrators have a concrete hunt available. Guardio published the header combination its samples shared, and it is specific enough to search logs from October to 6 December:

```text
H: address differs from the connecting CIP: address
SFP:1501
FromEntityHeader: HybridOnPrem
Return-Path matches the From domain
X-OriginatorOrg names an unrelated tenant
```

A match should be treated as delivered phishing: pull the message from inboxes, list who opened or replied, and reset any account whose credentials were entered. Domain owners can also read their DMARC aggregate reports for that period, with one caveat Guardio's analysis makes clear: SoftSeal rows can look much like legitimate Microsoft 365 mail, so a clean report is not proof that nothing was forged in your name.

```timeline
title: "SoftSeal, from campaign to containment"
items:
  - date: "Oct 2026"
    title: "Forged brand mail begins"
    body: "Guardio starts tracking spoofed messages from major brands."
  - date: "9 Nov 2026"
    title: "Reported to Microsoft"
    body: "Guardio sends its findings to the Microsoft Security Response Center."
  - date: "6 Dec 2026"
    title: "Containment fix deployed"
    tone: green
    body: "Microsoft ships an out-of-band rule. Guardio says the campaign goes silent."
  - date: "14 Dec 2026"
    title: "Public disclosure"
    body: "Guardio publishes the technique and the header signature for log searches."
```

SoftSeal joins a short list of cases where a trusted intermediary was persuaded to sign a verdict the attacker had written. The seal was genuine; the judgement inside it was not. That is worth remembering the next time a message looks too well authenticated to question.
