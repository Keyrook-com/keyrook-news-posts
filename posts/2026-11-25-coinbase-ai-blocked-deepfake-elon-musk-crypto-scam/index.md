---
title: "Coinbase AI blocked $4.7 million headed for a deepfake Elon Musk crypto scam"
summary: "On 17 November, Coinbase said its AI stopped $4.7 million — 91% of the money customers tried to send — to a fake Tesla livestream fronted by a deepfake Elon Musk. No account was breached: viewers approved the payments themselves."
date: 2026-11-25T09:00:00Z
section: threat-brief
tags: [crypto, scams, deepfakes, coinbase, tesla]
points:
  - "A fake Tesla livestream used a deepfake Elon Musk to promise doubled crypto."
  - "Hundreds of Coinbase customers tried to send money in about two hours."
  - "Coinbase's AI stopped $4.7 million, 91% of the attempted payments."
  - "No account was hacked — the victims approved the transfers themselves."
affects:
  - { name: Coinbase, logo: coinbase }
  - { name: Tesla, logo: tesla }
  - { name: YouTube, logo: youtube }
sources:
  - url: https://www.coinbase.com/blog/consumer-protection-tuesday-how-we-leveraged-ai-to-stop-a-popular-tesla-scam
    title: "Consumer Protection Tuesday: How we leveraged AI to stop a popular Tesla Scam"
    publisher: "Coinbase"
  - url: https://www.malwarebytes.com/blog/ai/2026/11/deepfake-elon-musk-nearly-costs-viewers-4-7-million-in-crypto
    title: "Deepfake Elon Musk nearly costs viewers $4.7 million in crypto"
    publisher: "Malwarebytes"
  - url: https://unchainedcrypto.com/coinbase-says-its-ai-agent-stopped-4-7-million-from-reaching-deepfake-musk-scammers/
    title: "Coinbase Says Its AI Agent Stopped $4.7 Million From Reaching Deepfake Musk Scammers"
    publisher: "Unchained"
image:
  file: "coinbase-consumer-protection.png"
  alt: "Coinbase consumer protection banner with a shield and a check mark"
  caption: "Image: Coinbase"
---

A familiar face told viewers to send crypto, and hundreds of them did. The face was not real. Coinbase said on 17 November that its scam-prevention systems stopped $4.7 million from reaching the people behind a fake Tesla livestream, holding back 91% of the money customers tried to send.

![Coinbase consumer protection banner with a shield and a check mark](coinbase-consumer-protection.png "Image: Coinbase")

## What happened

While Tesla showed off a car that could lift into the air, scammers ran a lookalike broadcast on YouTube. The stream copied the style of Tesla's own event, and at its centre was a synthetic Elon Musk, built with AI to sound and move like him. Wallet addresses stayed on screen, a QR code sat beside them, and the pitch was simple: send crypto now and twice as much would come back.

More than 500,000 people watched. Over roughly two hours, hundreds of Coinbase customers tried to send money to the addresses on screen. Coinbase's defences then stepped in. Software models scored each outgoing payment as it happened, looking for the marks of a giveaway fraud: a promise to multiply money, a famous name, and a wallet address created only moments earlier. When a payment looked risky, a dedicated scam-prevention agent opened a short conversation with the sender, walked through how the trick worked, and asked questions that pulled the story apart. Each reply the agent wrote was scored for confidence before the customer saw it. The whole chain ran without a person touching it.

The agent had never been trained on this exact trick — a fake giveaway tied to a live product launch — but it still recognised the shape of it: money promised back multiplied, a deadline hours away, and a transfer that could not be undone.

```chart
type: bar
title: What happened to the money customers tried to send
unit: $ million
source: https://www.coinbase.com/blog/consumer-protection-tuesday-how-we-leveraged-ai-to-stop-a-popular-tesla-scam
labels: [Blocked, "Got through"]
series:
  - name: Attempted sends
    values: [4.7, 0.46]
```

Coinbase published only the blocked figure, $4.7 million, and the 91% share. Working back from those two numbers, customers tried to send about $5.2 million in total, and roughly $460,000 still went through. That remainder is arithmetic from Coinbase's own figures, not a number Coinbase itself gave.

## What this means for you

Nobody was hacked. No Coinbase account was broken into, no password was stolen, and no credential was phished. The people who lost money logged in, pressed confirm, and sent it themselves — which is exactly why the usual protections could not help. Fraud systems are built to catch payments a customer never approved. Here the customer approved them.

That is also why the scam worked so well. A deepfake removes the one thing that used to give these tricks away: the face on screen looked right, sounded right, and moved right, and it appeared during a real event people were already watching. Staging a con like this once needed a crew and weeks of work. Now it needs a livestream slot and a model, and it can be relaunched under a new name the moment one copy is shut down. Expect the same trick with other famous faces and other big events.

The one hopeful part of the story is the timing. The defence had to work in the seconds between a customer pressing send and the money leaving — and for 91 cents in every dollar, it did.

## What to do

1. Do not send crypto to a wallet address or QR code that appears on screen during a video or livestream. Putting an address on screen costs a scammer nothing.
2. Treat any offer that asks you to send funds first to get more back as a scam, no matter who appears to be making it. Nobody legitimate will double your crypto.
3. Check the claim somewhere else before you act. Close the video and look at the company's own site or app, reached the way you normally reach it — not through a link or address from the stream.
4. If a payment gets flagged, slow down. Read the reason, and talk to someone you trust before you press confirm.
5. If you already sent money to a giveaway like this, contact your exchange's support through its official app or site right away, and report it to the police. Crypto sent this way cannot be pulled back, so speed matters.
