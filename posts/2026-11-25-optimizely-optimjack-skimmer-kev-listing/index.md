---
title: "Optimizely flaw put a card skimmer on 178 sites — now on CISA's exploited list"
summary: "On 16 November, a flaw in Optimizely's signup flow let an attacker plant a card skimmer on 178 organisations' sites. CISA added the flaw to its exploited list on 24 November, with a deadline of 27 November."
date: 2026-11-25T08:55:00Z
section: breach-watch
tags: [optimizely, supply-chain, card-skimmer, cisa-kev, web-security]
points:
  - "An attacker used a signup flaw to write malicious code into 188 Optimizely snippets belonging to 178 organisations."
  - "Visitors who typed card details on 16 November should treat the card as exposed."
  - "CISA added the flaw, CVE-2026-132224, to its exploited list on 24 November, with a deadline of 27 November."
cves:
  - id: CVE-2026-132224
    affects: "Optimizely Web Experimentation"
    cvss: 8.7
affects:
  - name: "Optimizely"
sources:
  - url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-132224
    title: "Known Exploited Vulnerabilities Catalog"
    publisher: "Cybersecurity and Infrastructure Security Agency"
  - url: https://status.optimizely.com/incidents/ftw0fh9wx43z
    title: "Optimizely Service Status - Web Experimentation Security Incident"
    publisher: "Optimizely"
  - url: https://blog.ostorlab.co/optimjack-optimizely-scripts-card-skimmer.html
    title: "OPTIMJACK: Optimizely Scripts Served Card Skimmer"
    publisher: "Ostorlab"
  - url: https://corgea.com/research/optimjack-optimizely-web-project-javascript-skimmer-crypto-clipper-november-2026
    title: "OPTIMJACK: attackers wrote a card skimmer and crypto clipper into the Optimizely Web snippets of 178 organizations"
    publisher: "Corgea"
  - url: https://www.bitsight.com/blog/cve-2026-132224-optimizely-third-party-supply-chain-attack
    title: "Optimizely CVE-2026-132224: Details, Impact, and Response"
    publisher: "Bitsight"
image:
  file: "attack-flow.png"
  alt: "Five steps showing how the Optimizely attack reached visitors' browsers"
  caption: "How the attack worked: a signup flaw, a loader in Project JavaScript, and a trusted snippet."
---

On 16 November, an attacker turned a testing tool used by some of the web's biggest sites into a delivery service for malware. The flaw sat in Optimizely Web Experimentation, a service that runs A/B tests on websites. The attacker used it to plant a loader in the custom code of 188 snippets, belonging to 178 organisations, and every visitor to those sites loaded the tampered code from a host they already trusted. On 24 November, CISA added the flaw, CVE-2026-132224, to its list of flaws known to be used in attacks, with a deadline of 27 November for US federal agencies to deal with it.

![Five steps showing how the Optimizely attack reached visitors' browsers](attack-flow.png "A signup flaw, a loader in Project JavaScript, and a trusted snippet.")

## What happened

Optimizely Web Experimentation works through a small script that a site loads on every page. The script carries the site's tests and an optional custom-code field called Project JavaScript, which runs on each page it touches. The attacker found a weakness in the service's account signup flow and used it to act as existing customer users, then wrote a loader into that field across a large number of unrelated customer projects.

The tampered snippets still came from Optimizely's own delivery network, cdn.optimizely.com, under Optimizely's own certificate, with the rest of each snippet untouched. That is what made the attack so hard to spot: the sites themselves were never broken into, and nothing about the script looked out of place. The high-security host for payment pages, cdn-pci.optimizely.com, was caught the same way.

Once a visitor's browser ran the loader, it fetched a second-stage script, track.js, from an attacker-controlled domain, 1688360.cc. That script did four things: it swapped cryptocurrency wallet addresses in page text, form fields and the clipboard for the attacker's own; it read card numbers, expiry dates and security codes typed into the site's own forms and sent them to the attacker; it stole cookies and took screenshots when an address was swapped near payment wording; and on iPhones and iPads it loaded exploit kits aimed at older versions of the operating system.

Researchers at Report URI checked 1,611 Optimizely snippets and found the injected code in 188 of them, belonging to 178 organisations. The names include Zoom, the BBC, CNN, Fox News, Salesforce, GitLab, HSBC, Equifax, IKEA, Air France-KLM, Ledger, Peacock, and Optimizely's own website and login page. Report URI counted about $7,150 in cryptocurrency reaching the attacker's wallets by 17 November. Nobody can say how many cards, cookies or screenshots reached the attacker, because that traffic went to the attacker's own servers.

```chart
type: bar
title: Affected organisations by sector
unit: organisations
source: https://blog.ostorlab.co/optimjack-optimizely-scripts-card-skimmer.html
labels: [Banking, Tech & SaaS, Retail & fashion]
series:
  - name: Organisations
    values: [32, 23, 20]
```

The first injected code appeared in the BBC's snippet at 04:21 UTC on 16 November, according to Report URI. Optimizely's own logs put the first malicious write at 07:51 UTC, a gap that is still unresolved. The card skimmer was added to the payload at 13:43 UTC, and the payload was rebuilt 26 times during the day. Optimizely says it detected the problem at 13:34 UTC, closed the flaw at 16:10 UTC, and had the injected code out of every affected project by 22:24 UTC. Report URI found the last snippet still infected at 21:52 UTC and all of them clean at 23:11 UTC.

Optimizely published a status notice in the early hours of 17 November and sent customers an interim incident report the same day. The flaw itself was given the identifier CVE-2026-132224 on 18 November. NVD rates it 8.7 out of 10, and the CVE record gives it 7.1 under the newer scoring system. CISA added it to its exploited list on 24 November, with a federal deadline of 27 November.

## What this means for you

For most people, nothing needs to change — unless you visited one of the affected sites on 16 November and did something there. The risk depends on what you did on the page:

- **You typed card details into the site's own payment form on 16 November.** Treat that card as exposed. The skimmer could read card numbers, expiry dates and security codes typed into a site's own form. Cards entered through a hosted payment frame, such as Stripe's or Adyen's, were out of its reach, because the skimmer could not see inside those frames.
- **You copied or sent a cryptocurrency address on an affected site on 16 November.** Check the destination against your own records before trusting it. The payload replaced real addresses with the attacker's, and it checked each address was genuine before swapping it, so a swapped address would still look valid.
- **You browsed an affected site on an iPhone or iPad running iOS 18.6 or earlier.** The payload tried to load exploit kits on those devices. The kits' own notes mark iOS 18.7.3 and later, and iOS 26.3 and later, as patched. Researchers report no confirmed takeover of a physical phone or tablet.
- **You only read a page and did none of the above.** The loader still ran in your browser, but there is no evidence it took anything from a visit like that.

For sites that run Optimizely Web Experimentation, the lesson is wider. The code was served by a host every site already trusted, so a check that only asks "is this script from a trusted source?" would have passed it. Only a check of what the script actually contained, or a strict policy on what scripts may load and where they may send data, would have caught it. Researchers who reviewed the affected sites' policies found that only 24 of 159 organisations — about 15 percent — had a policy strict enough to block the payload.

## What to do

**If you paid on a site that uses Optimizely on 16 November:**

1. Check your card statement for charges you do not recognise, including small ones.
2. If you find anything odd, call the number on the back of the card and ask the bank to cancel it and issue a new one. Tell them the card number was typed into a site affected by the Optimizely incident on 16 November 2026.
3. If you copied a cryptocurrency address on that day, compare the address you sent money to against the one you meant to use, using your own transaction records.

**If you run a site that uses Optimizely Web Experimentation:**

1. Open Project JavaScript in every project and remove any code you did not write. Check every experiment's custom code as well, including projects you inherited or no longer edit.
2. Fetch the snippet your site actually serves and search it for the published indicators:

   ```bash
   curl -s "https://cdn.optimizely.com/js/<your-project-id>.js" | grep -nE "1688360|atob\(|webshell\.lol"
   ```

   Replace `<your-project-id>` with each project ID you use. A hit is a lead to investigate, not proof on its own.
3. Review the users, API tokens and integrations that can write to each project, and remove the ones you do not recognise.
4. Rotate Optimizely passwords and API tokens, then rotate the credentials of every integration with write access.
5. Search your server, proxy and content delivery logs back to 04:00 UTC on 16 November for requests to `1688360.cc`, and for the iOS kit hosts `5vobauua3ojpklx.icu`, `eil786npto9u5bq.icu` and `l7bcsnwc7nzr3uo.icu`.
6. Ask Optimizely, in writing, whether your projects were among the affected ones, and which project IDs were changed, when, and through which account.
7. Tighten your Content Security Policy: a restrictive `script-src` and `connect-src` blocks the payload's hosts. Remove `'unsafe-eval'` where the site can work without it, and do not add `'strict-dynamic'`.
8. If your own forms collect card numbers, treat every card entered on 16 November as exposed and tell the affected customers.

**If you use an iPhone or iPad:** update to iOS 18.7.3 or later, or iOS 26.3 or later, if your device offers it. That closes the door the exploit kits were aimed at.
