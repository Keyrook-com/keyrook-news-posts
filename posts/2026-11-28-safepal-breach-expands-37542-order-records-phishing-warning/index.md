---
title: "SafePal breach widens to 37,542 older orders — and it cannot warn those customers directly"
summary: "SafePal said on 28 November its August order-data breach reaches 37,542 more records from 2022–2025, and it cannot email those customers — so expect phishing using real order details."
date: 2026-11-28T15:00:00Z
section: breach-watch
tags: [breach, safepal, crypto, phishing]
layout: standard
accent: red
kicker: "Data breach"
points:
  - "SafePal's August order-data breach reaches 37,542 more records, covering orders from September 2022 to March 2025."
  - "Names, emails, countries, order IDs, products and payment IDs were exposed; no wallet secrets, card details or funds."
  - "SafePal cannot email this group — the contact records were deleted — so no warning will arrive from the company."
  - "Expect phishing using genuine order details, including fake firmware-update letters with QR codes."
affects:
  - name: "SafePal"
image:
  file: "safepal-security-update.png"
  alt: "SafePal logo and the words Important Update on a purple background"
  caption: "Image: SafePal"
sources:
  - url: https://www.safepal.com/en/blog/security-update
    title: "Unauthorized Access To A Subset Of Customer Order Information"
    publisher: "SafePal"
  - url: https://www.coingabbar.com/en/safepal-data-breach-expanded-37542-order-records
    title: "SafePal Data Breach Expanded 37542 Order Records"
    publisher: "CoinGabbar"
  - url: https://cryptodiffer.com/feed/project-updates/safepal-breach-expands-to-37-542-more-crypto-payment-order-records
    title: "SafePal breach expands to 37,542 more crypto payment order records"
    publisher: "CryptoDiffer"
---

SafePal has widened the scope of its August order-data incident — and the people caught in the wider net face a problem the company cannot fix for them. The hardware-wallet maker said on 28 November that the same incident reached 37,542 more order records, covering purchases made between September 2022 and March 2025. The contact details needed to warn those buyers were deleted under the company's own data policy, so no email is coming. Anyone who bought a SafePal device in that window should assume their name, email and order details are in circulation — and expect phishing built on them.

```timeline
title: "How the incident widened"
items:
  - date: "16 Aug 2026"
    title: "First disclosure"
    body: "SafePal discloses an authorisation flaw in its order-tracking plug-in. About 39,798 customers who ordered between March 2025 and April 2026 are notified by email."
  - date: "30 Oct 2026"
    title: "Audit clears the fix"
    body: "Independent auditor Cure53 finishes reviewing the fix and the wider order systems, and finds no vulnerabilities left."
  - date: "12 Nov 2026"
    title: "Phishing letters arrive by post"
    body: "SafePal warns of physical letters sent to affected customers, claiming firmware problems and asking the reader to scan a QR code."
  - date: "25 Nov 2026"
    title: "Phishing reports point further back"
    body: "SafePal receives reports of phishing emails aimed at customers whose orders fell outside the window disclosed in August."
  - date: "28 Nov 2026"
    title: "Scope widens"
    body: "The investigation traces those reports to older order records from September 2022 to March 2025 — 37,542 crypto payment order records in all."
```

## What was taken — and what was not

```compare
wide: true
columns:
  - title: "Exposed"
    tone: red
    icon: warning
    items:
      - "Customer name and email address"
      - "Country, order ID and products purchased"
      - "Payment ID linking the crypto payment to the order"
  - title: "Not exposed"
    tone: green
    icon: shield-check
    items:
      - "Shipping address and phone number"
      - "Payment card or bank details"
      - "Crypto wallet payment addresses"
      - "Recovery phrases, private keys and wallet passwords"
```

The count needs care: 37,542 is a number of order records, not a number of people. Refunds, repeat orders and failed orders each count as a record, so the number of individuals is lower — SafePal has not said how many. The two groups also use different units, so the August figure of about 39,798 customers and the new figure of 37,542 records should not be added together into a single total.

## Why no email is coming

The flaw itself is fixed. SafePal says the authorisation hole in the order-tracking plug-in was closed in August, and the Cure53 audit found nothing left to exploit. The exposure now is not a wallet compromise — no seed phrase, private key or wallet password was in the affected data, and SafePal says there is no evidence the incident itself touched anyone's wallet or funds.

The problem is notification. As part of its clean-up, SafePal cut how long it keeps personal details in its order-processing systems to 90 days, and the records needed to identify and contact buyers from the older period were deleted. That is why this group gets a public blog update instead of a personal email — and why the warning has to reach them through the press instead.

That gap is exactly what scammers exploit. The exposed details — a real name, a real email, a real product and a real order number — are enough to make a fake support message look genuine. SafePal has already taken down more than 30 fraudulent websites and phishing links tied to the incident, and the posted letters with QR codes show the campaign is not limited to email.

```callout
tone: red
title: "An expansion, not a new breach"
icon: warning
body: |
  SafePal stresses this is the same August incident with a wider scope, not a fresh flaw or a second breach. The risk now is phishing and impersonation built on the exposed order details — not a compromise of wallets or funds.
```

## What to do now

```steps
title: "What to do now"
items:
  - title: "Assume your order details are exposed"
    body: "If you bought a SafePal device between 6 September 2022 and 1 March 2025, treat your name, email and order details as known to scammers. No email from SafePal will confirm it either way."
  - title: "Do not click links or scan QR codes"
    body: "Ignore links and QR codes in any unsolicited message, email or posted letter claiming to be from SafePal. Fake firmware-update instructions are already circulating."
  - title: "Type the address yourself"
    body: "Reach SafePal by typing safepal.com into the browser manually. Report suspicious messages, calls, letters or websites through the company's scam-protection page."
  - title: "Never share wallet secrets"
    body: "SafePal will never ask for a recovery phrase, private key or wallet password — by email, phone, letter or any other channel. Anyone who does is a scammer."
  - title: "If you already shared a recovery phrase, move your funds"
    body: "Treat that wallet as compromised. Create a new wallet with a freshly generated recovery phrase and transfer any remaining assets to it immediately."
```

SafePal has not said how many unique customers sit behind the 37,542 records, and the takedown of fake sites continues. The company says it will keep updating its security notice as the work progresses.
