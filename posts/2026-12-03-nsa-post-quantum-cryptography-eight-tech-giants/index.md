---
title: "NSA tells national security systems to move to post-quantum encryption now"
summary: "On 2 December 2026 the NSA told national security systems to speed up the move to quantum-resistant encryption, after AI companies privately disclosed discoveries affecting some cryptography in use. Eight tech giants backed the call."
date: 2026-12-03T09:00:00Z
section: threat-brief
tags: [post-quantum, cryptography, nsa, cisa]
layout: feature
accent: blue
kicker: "Post-quantum shift"
points:
  - "The NSA told national security system owners on 2 December to accelerate the move to post-quantum cryptography now."
  - "Frontier AI companies privately disclosed discoveries affecting some cryptography in use; the agencies say there is no immediate, widespread threat."
  - "Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle backed the guidance the same day."
  - "New national security systems must support quantum-resistant algorithms from 2027, and older systems phase out by 2030."
affects:
  - name: "National Security Agency"
image:
  file: "nsa-seal.png"
  alt: "The seal of the National Security Agency"
  caption: "Image: National Security Agency"
sources:
  - url: https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/
    title: "NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems"
    publisher: "National Security Agency"
  - url: https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities
    title: "Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities"
    publisher: "CISA"
  - url: https://openai.com/index/joint-statement-post-quantum-cryptography/
    title: "Joint statement on transition to post-quantum cryptography"
    publisher: "OpenAI"
---

The United States National Security Agency told the owners, operators and vendors of national security systems on 2 December 2026 to speed up the move to post-quantum cryptography immediately. The agency said leading AI companies had privately disclosed recent discoveries that affect the security of some cryptographic systems in use today, and called the development a significant threat to the systems that protect sensitive information.

The same day, the NSA, the Cybersecurity and Infrastructure Security Agency and the Office of the National Cyber Director issued a [joint statement](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) saying their current assessment is that the recent advances do not present an immediate and widespread threat to the cryptography in use today. Hours later, eight of the largest technology companies — Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle — backed the government's guidance in a [joint industry statement](https://openai.com/index/joint-statement-post-quantum-cryptography/), urging organisations to adopt the algorithms in the National Institute of Standards and Technology post-quantum standards and to move as fast as possible.

```callout
tone: blue
title: "Nothing you use today was broken"
icon: info
body: |
  Neither statement names a company, an algorithm or a finding, and both
  say the cryptography in everyday use still holds. The urgency is about
  time: adversaries already collect encrypted traffic to read later, and a
  switch made years from now cannot protect copies taken today.
```

## What the NSA ordered

The NSA's [press release](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) tells national security system owners to make CNSA 2.0 — its approved suite of quantum-resistant algorithms — the priority now, and a requirement in every new purchase. The agency also released a technical advisory, "Immediate Actions to Push Toward Post-Quantum," with interim steps for systems that cannot move yet. The work it lists:

- Map where public-key encryption, digital signatures and firmware validation are relied on, and flag what is quantum-vulnerable.
- Put quantum-resistant protection into firmware signatures and hardware roots of trust at purchase, since those are hard or impossible to update once fielded.
- Move transport services to TLS 1.3 with post-quantum settings where available, and stand up certificate authorities that can handle the new algorithms.
- Reissue certificates that rely on deprecated algorithms, install vendor updates that switch on the new cryptography, and fence off what cannot be upgraded while monitoring traffic for old cryptography still in use.
- Build systems so algorithms can be changed again later, and track and report the systems that remain quantum-vulnerable.

The order covers national security systems and their suppliers, not organisations generally. For everyone else, the schedule already on the books still applies, built on the NIST standards finalised in August 2024: ML-KEM for key establishment, and ML-DSA and SLH-DSA for digital signatures.

## How the week unfolded

```timeline
title: "Three days that moved the deadline forward"
items:
  - date: "1 Dec 2026"
    title: "Anthropic publishes lattice research"
    body: "The lab releases papers describing a new quantum algorithm for some of the mathematics behind ML-KEM and ML-DSA. Independent reviewers call the practical impact small."
  - date: "2 Dec 2026"
    title: "NSA press release and advisory"
    body: "The agency tells national security system owners to accelerate the transition now, citing private disclosures from frontier AI companies."
  - date: "2 Dec 2026"
    title: "Joint government statement"
    body: "The NSA, CISA and the Office of the National Cyber Director say the advances pose no immediate, widespread threat, but call for faster upgrades."
  - date: "2 Dec 2026"
    title: "Eight companies back the call"
    body: "Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle urge organisations to move to the NIST post-quantum standards as soon as possible."
  - date: "1 Jan 2027"
    title: "CNSA 2.0 purchase rule takes effect"
    body: "New national security system acquisitions must support quantum-resistant algorithms."
```

It is not confirmed that Anthropic's published research is what the NSA was referring to. The agency's warning concerns separate private disclosures, and the statements do not say which companies disclosed what. Cloudflare's chief executive, Matthew Prince, wrote that his company had been briefed on something, called it a big deal, and said details could not yet be shared. When asked on social media whether the company had cracked RSA-2048, he replied: "There are things worse than that."

## What changed, and what did not

```compare
wide: true
columns:
  - title: "What changed"
    tone: yellow
    icon: warning
    items:
      - "The NSA turned a long migration into an immediate order for national security systems"
      - "Eight rival tech giants signed one statement backing the move"
      - "Harvest-now, decrypt-later collection is now named as the reason to hurry"
  - title: "What did not change"
    tone: blue
    icon: shield-check
    items:
      - "No algorithm in everyday use was broken, and no finding was named"
      - "The NIST standards ML-KEM, ML-DSA and SLH-DSA still stand"
      - "The UK and Australia kept their existing migration timetables"
```

The UK's National Cyber Security Centre said the same day that its advice remains unchanged, with the highest-priority work to be completed by 1 January 2031, and that migration should be measured for most users. Australia's Signals Directorate issued similar guidance: continue the transition, speed it up for high-risk cases where possible, and build the ability to change algorithms quickly as standards evolve.

## The deadlines that now matter

```stats
wide: true
caption: "Migration deadlines, by scope"
items:
  - value: "2027"
    label: "New national security systems"
    note: "Must support quantum-resistant algorithms from 1 January"
    tone: blue
  - value: "2030"
    label: "National security systems phase-out"
    note: "Legacy systems that cannot move are phased out"
    tone: yellow
  - value: "2031"
    label: "US federal signatures"
    note: "Post-quantum signatures for high-value federal systems"
    tone: green
  - value: "2035"
    label: "NIST deprecation"
    note: "Quantum-vulnerable algorithms removed from NIST standards"
    tone: neutral
```

## What to do now

For most organisations, the work is short and specific, and it starts before any algorithm changes:

```steps
title: "Four checks for this week"
items:
  - title: "List where encryption lives"
    body: "Note the systems, services and suppliers that rely on public-key encryption, signatures and firmware validation, and which data must stay secret for years."
  - title: "Ask vendors about readiness"
    body: "Ask each supplier whether its products support the NIST post-quantum algorithms, and when. Put the requirement in new purchases."
  - title: "Move transport to TLS 1.3"
    body: "Upgrade servers to TLS 1.3 and turn on post-quantum settings where the vendor offers them."
  - title: "Plan for algorithm changes"
    body: "Design systems so cryptography can be swapped again later, rather than baked into hardware that cannot be updated."
```

The NSA's warning is aimed at the most sensitive systems in the world, and its reassurance is aimed at everyone else. Nothing in the public record breaks the encryption businesses use today. But the people who see the classified briefings are telling those systems to move now — and the eight companies that build much of the internet agree.
