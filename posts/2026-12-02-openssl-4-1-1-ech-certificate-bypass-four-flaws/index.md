---
title: "OpenSSL 4.1.1 fixes a certificate bypass in Encrypted Client Hello"
summary: "OpenSSL shipped 4.1.1, 4.0.4 and 3.5.10 on 1 December 2026, fixing four flaws including a certificate check bypass in Encrypted Client Hello. Update through your system or apps."
date: "2026-12-02T01:30:00Z"
section: "patch-notes"
tags: [openssl, encryption, tls]
layout: "standard"
accent: "red"
kicker: "Security update"
points:
  - "A flaw in Encrypted Client Hello could let an attacker present a certificate of their choosing for the site a user asked for."
  - "Three of the four flaws affect OpenSSL 4.1 and 4.0 only; the fourth also reaches 3.5 and 3.0."
  - "Fixed releases are 4.1.1, 4.0.4 and 3.5.10. Most people receive the fix through system and app updates."
cves:
  - id: "CVE-2026-120665"
    affects: "OpenSSL 4.1 and 4.0"
  - id: "CVE-2026-120667"
    affects: "OpenSSL 4.1 and 4.0"
  - id: "CVE-2026-123780"
    affects: "OpenSSL 4.1 and 4.0"
  - id: "CVE-2026-120666"
    affects: "OpenSSL 4.1, 4.0, 3.5 and 3.0"
affects:
  - { name: "OpenSSL", logo: "openssl" }
image:
  file: "openssl-logo.png"
  alt: "The OpenSSL logo, a padlock formed from the project's name"
  caption: "Image: OpenSSL"
sources:
  - url: "https://www.openssl.org/news/secadv/20261201.txt"
    title: "OpenSSL Security Advisory [1st December 2026]"
    publisher: "OpenSSL"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-120665"
    title: "CVE-2026-120665 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-120667"
    title: "CVE-2026-120667 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-123780"
    title: "CVE-2026-123780 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-120666"
    title: "CVE-2026-120666 Detail"
    publisher: "NIST National Vulnerability Database"
---

OpenSSL has shipped new releases that close four flaws, and the most serious of them strikes at a feature meant to keep browsing private. The project released versions 4.1.1, 4.0.4 and 3.5.10 on 1 December 2026, and anyone running a server, a VPN, a mail gateway or any app built on OpenSSL should pick up the update through the usual channels.

```stats
wide: true
caption: "Figures from the OpenSSL security advisory of 1 December 2026"
items:
  - value: "4"
    label: "Flaws fixed"
    tone: red
  - value: "3"
    label: "Rated Moderate"
    tone: yellow
  - value: "1"
    label: "Rated Low"
    tone: blue
  - value: "1 Dec 2026"
    label: "Fixes released"
    tone: green
```

## The flaw that matters most

The headline bug, [CVE-2026-120665](https://www.openssl.org/news/secadv/20261201.txt), sits in Encrypted Client Hello, the TLS extension that hides the name of the site a browser is asking for while the connection is being set up. A client using that extension could be tricked into accepting a certificate chosen by an attacker for the server name the user actually requested. In plain terms, the check that ties a certificate to the intended site could be sidestepped.

Pulling it off is not trivial. The attacker must be able to forge DNS answers, because the settings a client needs for Encrypted Client Hello arrive in DNS HTTPS records, and those records carry no authentication of their own unless the domain uses DNSSEC. So the realistic attacker here is one who already controls part of the network path or the DNS answers a client sees — a hostile hotspot, a compromised resolver, or a network-level adversary — rather than any stranger on the internet. OpenSSL rates the flaw Moderate, and it affects versions 4.1 and 4.0 only. It was reported by the open-source scanner team at Anthropic and others.

## The other three flaws

The remaining fixes are narrower, but two of them still deserve attention from anyone running a server.

**A crash from oversized encoded data — CVE-2026-120667.** Re-encoding a cached item in ASN.1 DER form, such as a certificate revocation list, a certificate or a signing request, could overflow a heap buffer when the item is larger than 4 GiB. That can crash the process. The preconditions are extreme — a single encoded item over four gigabytes — so this is a hard flaw to reach in practice. It affects OpenSSL 4.1 and 4.0 only.

**Memory exhaustion from repeated handshakes — CVE-2026-123780.** A peer that keeps sending ClientHello messages can make the buffer holding the Encrypted Client Hello transcript grow without limit, until the server runs out of memory. No login is needed, and default configurations are affected. It affects OpenSSL 4.1 and 4.0 only.

**Authenticated data silently ignored — CVE-2026-120666.** In the AES-SIV cipher mode, extra authenticated data supplied after the plaintext was quietly dropped instead of being checked, leaving that data unauthenticated. It is the only one of the four rated Low, but it reaches the widest range of releases: 4.1, 4.0, 3.5 and 3.0.

```compare
wide: true
columns:
  - title: "Affected versions"
    tone: red
    icon: warning
    items:
      - "OpenSSL 4.1 and 4.0 — all four flaws"
      - "OpenSSL 3.5 and 3.0 — the AES-SIV flaw only"
  - title: "Fixed versions"
    tone: green
    icon: shield-check
    items:
      - "4.1.1 for the 4.1 line"
      - "4.0.4 for the 4.0 line"
      - "3.5.10 for the 3.5 line"
      - "3.0.24 for premium support customers"
```

## What to do

For most readers, there is nothing to download by hand. OpenSSL ships inside operating systems, browsers, phones, routers and countless apps, so the fix arrives as part of a system update or an app update — install it and restart the affected services where prompted.

Server operators and developers who build against OpenSSL directly should move to 4.1.1, 4.0.4 or 3.5.10 as appropriate, then restart the services that link against the library. A quick `openssl version` on the command line shows which release is installed.

```faq
items:
  - summary: "Do the flaws affect the websites you visit, or your own computer?"
    body: "Both ends of a connection use TLS libraries, so a vulnerable client or a vulnerable server can be involved. Updating the system or the app that carries OpenSSL covers the client side; the site or service on the other end has to update its own servers."
  - summary: "Is the certificate bypass being used in attacks?"
    body: "OpenSSL's advisory gives no sign of active exploitation. The flaw needs forged DNS answers, which limits who can attempt it, but the fix is out and the safe move is to take it."
  - summary: "What if my system has no update yet?"
    body: "Distributions and vendors package OpenSSL on their own schedules. Check for system updates over the next few days; the fixed releases are already published upstream, so packaged updates should follow promptly."
```
