---
title: "Cryptio says an AI-assisted attacker tried to move crypto — revoke the API keys you shared"
summary: "Cryptio said on 26 November an attacker using AI tools got into its platform and tried to move crypto with customers' API keys. Every attempt failed and no funds were lost — but every key shared with Cryptio must now be revoked."
date: "2026-11-27T06:00:00Z"
section: "breach-watch"
tags: ["cryptocurrency", "api-keys", "artificial-intelligence"]
points:
  - "An attacker used AI tools to get into Cryptio's platform and tried to move digital assets with some customers' API keys."
  - "Cryptio says every attempt it found failed, and no assets were lost as of 26 November."
  - "The company took its platform offline and worked with exchanges and custodians to revoke affected credentials."
  - "If you gave Cryptio an API key, revoke it at the exchange or custodian — and do not reconnect it until Cryptio says so."
affects:
  - { name: "Cryptio" }
image:
  file: "main.webp"
  alt: "A glowing network of connected worlds above a person looking up"
  caption: "Image: crypto.news"
sources:
  - { title: "Cryptio says attacker used AI tools and tried to move crypto", publisher: "crypto.news", url: "https://crypto.news/cryptio-ai-attack-attempted-crypto-transfers/" }
  - { title: "Cryptio raises $45M Series B to build data transformation and ERP platform for regulated digital assets", publisher: "Cryptio", url: "https://blog.cryptio.co/cryptio-raises-45m-series-b-to-build-data-transformation-and-erp-platform-for-regulated-digital-assets" }
---

Cryptio, the crypto accounting platform used by more than 400 companies, has confirmed that an attacker used artificial intelligence tools to break into its platform and try to move digital assets. The company says every attempt it has found failed and no customer funds were lost — but anyone who gave Cryptio an API key should revoke it now, at the exchange or custodian that issued it.

![A glowing network of connected worlds above a person looking up](main.webp "crypto.news's illustration for its report on AI and crypto. Image: crypto.news")

## What happened

Cryptio first warned customers on 22 November, in a security alert, that the API keys connected to its platform could be at risk. It told customers to revoke every key they had supplied to Cryptio and to hold off reconnecting them.

Four days later, on 26 November, a Cryptio spokesperson told crypto.news that an outside party had used what the company called "frontier AI tools" to gain access to its platform — and had then tried to move digital assets with some of the credentials involved.

> "The unauthorized party attempted to move digital assets with some of those credentials," the spokesperson said. To the company's knowledge, every attempt it found had failed.

Cryptio took its platform offline to contain the activity, brought in an independent firm to help investigate, and worked with exchanges and custodians to revoke the affected credentials. It also notified customers directly. The investigation is still open, and the company says it will share further updates as appropriate.

Cryptio does not hold its customers' assets. It is an accounting platform: companies that hold or trade crypto elsewhere connect their exchange and custody accounts to it, and Cryptio pulls the financial records from those accounts to reconcile them against public blockchain data. Its connections are meant to use read-only keys, which can view records but should not be able to move funds. Cryptio warned, though, that customers who had connected keys with write access could have funds at risk — and it has not said what permissions the credentials used in the attempted transfers carried.

The company serves more than 400 enterprises across over 30 countries and says its software has processed more than 3 trillion dollars in transaction volume. It raised 45 million dollars in a Series B round in March 2026. Circle, Gemini and Securitize are among the institutions named as using its software; those relationships predate the incident, and Cryptio has given no count of how many customers were caught up in the attack.

## What this means for you

If your company uses Cryptio, the risk sits in the exchange and custody accounts you connected to it. An API key is a password of sorts that lets one service act inside another account — and the permissions on that key decide what it can do. A key limited to reading records cannot move money on its own, but a key with write access can. Until Cryptio says which keys were used, every key shared with the platform should be treated as exposed.

The no-loss finding comes with a limit worth knowing: it covers only the attempts Cryptio has identified so far, and the investigation is still running. That is why the company is telling customers to revoke all keys, including read-only ones, rather than waiting to hear whether theirs was among them.

Expect phishing, too. Attackers who know a company uses Cryptio can now send fake security alerts, fake key-reset pages and fake support messages that trade on this incident. Cryptio says it contacted customers through its existing channels and will never ask for wallet information or API keys.

If you do not use Cryptio, there is nothing to do — but the incident is a warning about any service that holds your exchange API keys. Check what permissions each key carries, and keep the ones that can move funds to a minimum.

## What to do

![If you use Cryptio, do this now](steps.png "Four steps to stay safe after the Cryptio attack")

1. Revoke every API key you supplied to Cryptio. Do it in the exchange or custody account where the key was issued — Fireblocks, BitGo, Anchorage, Copper, Coinbase, Kraken and Binance were named as examples of where those keys live. Revoke read-only keys as well as write-enabled ones.
2. Do not reconnect any key to Cryptio, and do not add a new one, until Cryptio tells customers it is safe to do so.
3. Review each exchange and custody account for transfers or withdrawals you did not approve, and for changes to users and permissions.
4. Treat unexpected messages claiming to be from Cryptio as phishing. The company says it will never ask for wallet information or API keys. If you need urgent help, contact its security team through its official channels and ask it to set up a secure channel for further communication.

![A spoken summary of what to do](summary.mp3)
