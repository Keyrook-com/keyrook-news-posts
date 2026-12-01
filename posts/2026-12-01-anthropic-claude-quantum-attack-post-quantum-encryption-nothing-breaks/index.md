---
title: "Claude found a theoretical quantum attack on post-quantum encryption — nothing breaks today"
summary: "Anthropic's Claude models found a theoretical quantum attack on the maths behind ML-KEM and ML-DSA on 30 November 2026, but 21 independent cryptographers say it needs billions of qubits and poses no practical threat."
date: 2026-12-01T03:05:00Z
section: tech
tags: [anthropic, claude, encryption, post-quantum, quantum-computing]
layout: feature
accent: green
kicker: "Reality check"
pointsTitle: "In short"
points:
  - "Anthropic's unreleased Claude models found a quantum algorithm that, in theory, solves some of the lattice problems behind ML-KEM and ML-DSA faster than any known method as key sizes grow."
  - "An independent panel of 21 cryptographers calls the attack galactic: at real key sizes it costs far more than the best known classical attacks, and needs billions of logical qubits."
  - "Nothing changes for systems in use today. Anthropic, the panel and Cloudflare all say to keep migrating to post-quantum cryptography, use hybrids, and build systems that can swap schemes fast."
affects:
  - { name: Anthropic, logo: anthropic }
  - { name: "ML-KEM" }
  - { name: "ML-DSA" }
image:
  file: "anthropic.png"
  alt: "Anthropic logo over lattice mathematics, with ML-KEM and ML-DSA labels"
  caption: "Image: Anthropic"
sources:
  - url: https://thehackernews.com/2026/12/anthropics-ai-discovers-new-attack-on.html
    title: "Claude AI Finds Quantum Attack on ML-KEM and ML-DSA Math, but It Is Far From Practical"
    publisher: "The Hacker News"
  - url: https://blog.cloudflare.com/pq-is-still-safe
    title: "Post-quantum cryptography is still safe"
    publisher: "Cloudflare Blog"
  - url: https://cirg.org/statements/1/
    title: "Initial Assessment of Anthropic's Findings on Lattice Cryptography"
    publisher: "Cryptography Incident Review Group"
  - url: https://github.com/anthropics/formal-math/tree/main/lattices
    title: "Four papers on lattices: a Lean 4 formalization"
    publisher: "GitHub"
---

Anthropic said on 30 November that its own AI models had found a new way to attack the mathematics behind post-quantum encryption. The headline writes itself — and it is wrong. The result is real, and it is also so far from practical that every party involved, including Anthropic itself, says the same thing: keep migrating to post-quantum cryptography, and do not panic.

The work came out as four theoretical papers, found by an internal research version of the company's Claude models and published with machine-checked proofs. The headline paper describes a quantum algorithm that solves certain problems in structured lattices — the mathematical shape behind ML-KEM, which sets up encryption keys, and ML-DSA, which signs data — in quasi-polynomial time. Both are standards published by NIST in August 2024, as FIPS 203 and FIPS 204, to protect data against future quantum computers.

## Why it stays out of reach

The catch is scale. The speed advantage only appears when the lattice problems are grown far beyond the sizes used in practice, and at the sizes actually deployed the new method is slower, not faster, than the best attacks already known — attacks that are themselves far beyond reach.

```stats
wide: true
caption: "Figures from Anthropic's papers, the CIRG assessment and Cloudflare"
items:
  - value: "21"
    label: "Independent cryptographers"
    note: "Reviewed the results before release"
    tone: blue
  - value: "2^1000"
    label: "Quantum operations"
    note: "Still far short of the attack's cost"
    tone: yellow
  - value: "Billions"
    label: "Logical qubits needed"
    note: "Today's machines hold thousands"
    tone: red
  - value: "4"
    label: "Papers published"
    note: "With Lean 4 machine-checked proofs"
    tone: green
```

The independent Cryptography Incident Review Group, a panel of 21 academic and industry cryptographers who received the results on 16 November, put it bluntly in its [initial assessment](https://cirg.org/statements/1/): applied to ML-KEM and ML-DSA as standardised, the method needs vastly more computation than the best previously known attacks, and "the scale of the new attack is galactic". Even 2^1000 quantum operations would fall far short of what it costs against the smallest parameter sets, ML-KEM-512 and ML-DSA-44 — and that comparison already uses assumptions that favour the attacker.

Cloudflare, writing in its own [assessment](https://blog.cloudflare.com/pq-is-still-safe), adds the hardware side: a straightforward run would need at least billions of logical qubits, while today's quantum computers hold on the order of thousands. A quantum computer is far more likely to break RSA and elliptic curves first, the company notes — the older systems post-quantum migration is meant to replace.

```chart
type: hbar
title: "How far the new attack sits from real key sizes"
unit: "log2 operations"
source: "https://cirg.org/statements/1/"
labels: ["New attack cost", "ML-DSA-44 target"]
series:
  - name: "Operations (log2)"
    values: [1000, 128]
```

The chart shows the gap in plain numbers. Breaking the smallest ML-DSA parameter set is meant to take about 2^128 operations; the new attack would need far more than 2^1000. The difference is not a matter of a faster computer. It is a gap of hundreds of orders of magnitude.

## What changed, and what did not

```compare
wide: true
columns:
  - title: "What changed"
    tone: yellow
    icon: warning
    items:
      - "A quantum algorithm now solves certain module-lattice problems in quasi-polynomial time, in theory"
      - "Anthropic has less long-term confidence in structured lattices, the foundation of both standards"
      - "The attack is expected to be improved over time, and whether that cuts the real cost is an open question"
  - title: "What did not change"
    tone: green
    icon: shield-check
    items:
      - "No system in use today is any less safe than it was last week"
      - "ML-KEM and ML-DSA remain among the strongest public-key algorithms available"
      - "No better classical attack was found, and unstructured lattices look stronger, not weaker"
```

The long-term picture did move. Anthropic says it now has less confidence that structured lattices will hold up over time — a limited signal that more weaknesses could be found. At the same time, the other three papers push the other way, strengthening the foundations for cryptography built on unstructured lattices. The panel called that meaningful evidence for the security of mainstream unstructured-lattice systems, and noted that Anthropic found no improvement in classical attacks on any mainstream lattice system.

The release also ends days of rumours. Word of a planned announcement spread late last week, along with a hash commitment to the paper's title, and speculation ran to claims that AI had broken RSA and all modern encryption. It had not. The result targets structured lattices only.

Anyone can test the claims: the papers and their Lean 4 formalisation, 132 main statements checked down to the proof assistant's kernel, are public in [Anthropic's research repository](https://github.com/anthropics/formal-math/tree/main/lattices).

## How the story unfolded

```timeline
title: "From briefing to publication"
items:
  - date: "16 Nov 2026"
    title: "Cryptographers briefed"
    body: "Anthropic shares the results with several members of the independent review panel."
  - date: "30 Nov 2026"
    title: "Four papers published"
    body: "The papers and their Lean 4 proofs land in Anthropic's public research repository at 22:47 UTC."
  - date: "1 Dec 2026"
    title: "Cloudflare weighs in"
    body: "Cloudflare posts its assessment at 01:04 UTC: post-quantum cryptography is still safe."
```

## What to do

```callout
tone: green
title: "Keep migrating — and build for change"
icon: shield-check
body: |
  Do not rip out ML-KEM or ML-DSA, and do not pause a migration to them. Delaying means relying longer on RSA and elliptic curves, which a future quantum computer could break with far fewer resources than this attack needs. Pick the highest security level each application can support, combine schemes built on different mathematical foundations in hybrid deployments, and design systems so one scheme can be swapped out quickly if a flaw turns up.
```

That advice is shared by Anthropic, the review panel and Cloudflare alike. The panel also urged standards bodies to standardise more public-key systems with diverse designs, and urged frontier AI labs to work with cryptographers and share what they try, which systems resist attack, and how much effort each attempt took. AI-assisted cryptanalysis is likely to keep finding new attacks — and that, the panel and Cloudflare both argue, is how confidence in the standards gets earned rather than assumed.

```faq
items:
  - summary: "Does this break RSA or elliptic-curve encryption?"
    body: "No. The result targets structured lattices only. RSA and elliptic curves are unaffected by this work; they face the long-known quantum threat, which is exactly why the move to post-quantum standards matters."
  - summary: "Should the move to post-quantum cryptography stop?"
    body: "No. Every assessment of the release recommends continuing the transition. Waiting leaves systems on older cryptography that a future quantum computer could break with far fewer resources than this new attack needs."
  - summary: "Can anyone check the maths?"
    body: "Yes. The four papers and their Lean 4 formalisation are public, with 132 main statements checked down to the proof assistant's kernel. Anthropic leaves it to readers to judge how faithfully the formal statements match the papers."
```
