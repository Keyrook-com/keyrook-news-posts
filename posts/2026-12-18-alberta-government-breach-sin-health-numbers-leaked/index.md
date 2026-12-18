---
title: "Alberta government breach leaks social insurance and health numbers"
summary: "Alberta confirmed on 17 December 2026 that about 500 GB taken from government test systems was released online, including names, birth dates, addresses, health care numbers and social insurance numbers."
date: 2026-12-18T13:05:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Alberta confirmed the breach on 16 December 2026 and listed the data types on 17 December; files were still online that day."
  - "Released data may include names, birth dates, home addresses, Alberta health care numbers and social insurance numbers."
  - "About 500 GB came from development and testing systems holding real records mixed with invented and duplicate entries."
  - "The province does not yet know how many people are affected and says affected residents will be notified directly."
  - "Alberta says it will never call, text or email asking for a social insurance number, banking details, passwords or payment."
affects:
  - { name: "Government of Alberta" }
image:
  file: "alberta-legislature-building-edmonton.jpg"
  alt: "Alberta Legislature Building in Edmonton"
  caption: "The Alberta Legislature Building in Edmonton. Image: Chris Woodrich, Wikimedia Commons, CC BY-SA 4.0"
sources:
  - url: https://www.alberta.ca/cybersecurity-incident
    title: "Cybersecurity incident"
    publisher: "Government of Alberta"
  - url: https://cybersecuritynews.ca/news/alberta-confirms-personal-information-accessed-breach-two-days-after-saying-it-had-no-evidence
    title: "Alberta government breach: SINs, health numbers exposed"
    publisher: "CybersecurityNews.ca"
related: [security]
---

Alberta residents are being warned that some of the most sensitive numbers attached to their identity were taken from provincial government systems and posted online. The province confirmed the breach on 16 December 2026, then gave a fuller account on 17 December: the released material may include names, dates of birth, home addresses, Alberta health care numbers and social insurance numbers.

That combination is unusually dangerous. A social insurance number rarely changes, a health care number is tied to provincial services, and a birth date plus home address helps an impersonator pass checks that were designed to separate a real resident from a stranger.

## Real records inside test systems

Deputy minister Ron Anderson told reporters on 17 December that a criminal group reached several government systems, including development, testing and training environments. Those systems held invented records, but also real personal information. Officials put the amount taken at about 500 GB, covering thousands of records, with duplicates mixed in.

That mix is why the province still cannot say how many people are affected. Staff are validating records to separate genuine entries from test data and repeats before direct notifications go out, as Alberta privacy law requires. Anderson said the files were still available online on the afternoon of 17 December, so residents should not assume the exposure ended when the government spoke.

The Canadian Centre for Cyber Security alerted Alberta on 12 December. The province says it has received no ransom demand, is working with federal cyber experts, and has involved the RCMP and Calgary police. It also says there is no evidence that medical information beyond health care numbers was taken. That distinction matters, but it does not soften the identity risk from the numbers themselves.

```compare
wide: true
columns:
  - title: "Confirmed by Alberta"
    tone: red
    icon: warning
    items:
      - "Names, birth dates and home addresses may be in the released data"
      - "Alberta health care numbers and social insurance numbers may be included"
      - "About 500 GB was taken and released online, officials say"
  - title: "Still unknown"
    tone: yellow
    icon: eye
    items:
      - "How many real people are affected after duplicates are removed"
      - "Which residents will receive a direct notice, and when"
      - "Whether health care numbers will be replaced or flagged"
```

## Why the warning about contact matters

Alberta has set one clear test for scams: the government will not call, text or email to ask for a social insurance number, banking information, passwords or payment about this incident. Any message doing that should be treated as fraud, even if it quotes a correct name, address or health care number. Stolen details make a fake message sound official; they do not make the sender genuine.

Residents also should not wait for a letter before taking basic precautions. The province advises strong, unique passwords, two-step verification where available, and frequent checks of bank and credit card statements. Those steps do not undo a leaked social insurance number, but they make the most common follow-on attacks harder: account takeover, new credit opened in a resident name, and convincing calls to a bank or government office.

```callout
tone: yellow
title: "A correct detail is no longer proof"
icon: shield-check
body: |
  If a caller already knows a birth date, address or health care number,
  that knowledge may have come from this leak. Hang up and contact the
  organisation through a number or address found independently, such as
  the back of a payment card or alberta.ca typed by hand.
```

## What to do now

```steps
title: "Steps for Alberta residents"
items:
  - title: "Read the official incident page directly"
    body: "Type alberta.ca into the browser and open the cybersecurity incident page from there. Do not follow links in unexpected texts or emails claiming to explain the breach."
  - title: "Ask both credit bureaus about a fraud alert"
    body: "Contact Equifax Canada and TransUnion Canada if there is any sign of misuse, and ask about adding a fraud alert. Alberta names both bureaus in its guidance for this incident."
  - title: "Watch statements and account changes"
    body: "Check bank and credit card statements often, turn on transaction alerts, and review password reset or address change messages that were not requested."
  - title: "Report suspected social insurance misuse"
    body: "Contact Service Canada if a social insurance number may have been used without permission. Report scams or fraud to local police and the Canadian Anti-Fraud Centre at 1-888-495-8501."
  - title: "Keep the eventual notice"
    body: "When a direct notice arrives, keep it with tax and identity documents. It may be needed later to dispute accounts, explain a fraud alert, or support a request to replace a compromised number."
```

## The question Alberta still has to answer

The central failure is not only that attackers got in. It is that real resident records were present in development and testing systems at all, in a form that could be copied and published. Anderson could not explain why genuine data was in a training environment. Until Alberta answers that, residents cannot judge whether the same practice affects other provincial systems.

For now, the safest reading is direct: treat any unexpected contact quoting personal details as suspect, put credit and bank alerts in place, and watch for the province to publish a validated count. A breach involving social insurance and health care numbers can be reused for years, long after the first headlines fade.
