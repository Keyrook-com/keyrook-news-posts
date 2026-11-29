---
title: "Inception extortion gang runs large vishing campaign with fake Okta sign-in pages"
summary: "A new extortion brand called Inception listed seven companies on a Tor leak site between 17 and 21 November, after a voice-phishing campaign that steered staff to fake Okta sign-in pages. None of the seven has confirmed a breach."
date: "2026-11-25T06:05:00Z"
section: "threat-brief"
tags: ["vishing", "phishing", "okta", "extortion"]
points:
  - "Inception listed seven companies on its leak site between 17 and 21 November, and none has confirmed a breach."
  - "Callers pose as IT support and steer staff to fake sign-in pages on legal-themed domains."
  - "ReversingLabs confirmed the phishing kit on 21 domains and linked 41 more with high confidence."
  - "The kit cannot bypass passkeys or FIDO2 security keys, so switch those on where you can."
affects:
  - { name: "Okta", logo: "okta" }
image:
  file: "main.png"
  alt: "A phone showing an incoming call, a warning sign, and a laptop with a sign-in page"
  caption: "A call, a fake sign-in page, and stolen credentials — the shape of this campaign."
sources:
  - url: "https://www.bleepingcomputer.com/news/security/new-inception-extortion-gang-launches-large-scale-vishing-campaign/"
    title: "New Inception extortion gang launches large-scale vishing campaign"
    publisher: "BleepingComputer"
  - url: "https://www.okta.com/blog/threat-intelligence/former_shinyhunters_cluster_moves_to_new_inception_site/"
    title: "Former ShinyHunters-affiliated cluster O-UNC-053 moves to new INCEPTION leak site"
    publisher: "Okta"
  - url: "https://www.reversinglabs.com/blog/threat-researchers-notebook-sso-vishing-campaign-associated-with-emerging-inception-extortion-group"
    title: "Threat Researcher's Notebook: SSO Vishing Campaign Associated with Emerging \"Inception\" Extortion Group"
    publisher: "ReversingLabs"
---

A new extortion brand called Inception appeared on a Tor leak site in mid-November, listing seven large companies as victims. None of the seven has said publicly that it was breached, and the listings are claims by the gang, not confirmed break-ins. What is confirmed is the campaign behind the claims: weeks of phone calls that push employees toward fake sign-in pages built to steal work logins.

![A phone showing an incoming call, a warning sign, and a laptop with a sign-in page](main.png "A call, a fake sign-in page, and stolen credentials — the shape of this campaign.")

## What happened

Okta's threat intelligence team published its findings on 23 November, the same day ReversingLabs published its own technical look at the campaign. Both traced the activity to a cluster Okta calls O-UNC-053, which has been running voice-phishing campaigns since March 2026. Earlier in the year, companies hit by that cluster showed up on the ShinyHunters leak site. After two people linked to ShinyHunters were arrested in September, that site went down, and for about six weeks no O-UNC-053 targets appeared on any leak site — even though the cluster kept registering new domains. On 16 November a new leak site branded Inception appeared, and the names on it matched companies the cluster had already been targeting.

The first five names appeared on 17 November: AMD, Cigna Healthcare, Henry Schein, Paychex and PepsiCo. AutoZone followed on 19 November and Lucid Motors on 21 November, taking the total to seven. ReversingLabs counts the same seven and treats each listing as an unverified claim. BleepingComputer reported on 24 November that none of the seven has publicly confirmed a data breach.

The campaign itself is phone-first. Callers pretend to be IT support staff and press employees to reset a password urgently, then direct them to a sign-in page that copies the company's real one. The pages sit on domains dressed up as legal departments — names such as legal-pepsico.com — and copy Okta sign-in screens, or NetIQ screens where a company uses that instead. The kit behind the pages captures the username and password, then asks for the second factor: a one-time code typed in, or an approval tapped on a phone. Okta says the kit cannot get past phishing-resistant sign-in methods such as passkeys and FIDO2 security keys.

The scale is large. ReversingLabs confirmed the kit running on 21 domains, linked 41 more to the operation with high confidence, and flagged four more as possible. Okta counted more than 70 domains linked to the cluster since October. The domains were registered in fast evening batches, mostly through NICENIC, and hidden behind Cloudflare. The lure pages are web-only and carry no mail records, so the whole approach sidesteps email filters entirely — there is no phishing email to catch.

```chart
type: bar
title: "Domains tied to the Inception campaign"
unit: "domains"
source: "https://www.reversinglabs.com/blog/threat-researchers-notebook-sso-vishing-campaign-associated-with-emerging-inception-extortion-group"
labels: ["Confirmed", "High confidence", "Medium"]
series:
  - name: "Domains"
    values: [21, 41, 4]
```

Inception itself disputes the link to earlier groups. In a message on its leak site it said it operates on its own, with no ties to previous crews, and that shared targets and shared registration services do not prove a connection. Okta, for its part, says the infrastructure and methods stayed the same before and after the rebrand, and assesses that the cluster very likely changed its brand affiliation — while adding that it cannot say with high confidence whether the cluster runs the Inception site itself or works with another group.

## What this means for you

If you work for a large company, this is the scam most likely to reach your desk phone or mobile right now: a confident caller, a plausible reason, and a sign-in page that looks exactly like the one you use every day. The danger is not a weak password. It is that the caller stays on the line while you type your password into their page and tap approve on your phone — and in that moment they hold a live session in your work accounts, which they can use to copy data and demand payment from your employer.

For most people reading this, the exposure is personal too: the same trick works on any account where a caller can talk you into approving a sign-in. A single approval can hand over email, files and cloud apps in one move.

## What to do

1. Never approve a sign-in push, and never read out a one-time code, because someone on the phone asked you to. A real IT team will never need you to do that during a call.
2. Hang up on an unexpected call claiming to be IT support, then call your IT team back on a number you already know — from the company directory or the intranet, not one the caller gives you.
3. If a caller sends you to a sign-in page, stop. Type your company's sign-in address yourself or open it from a bookmark, and check the address bar for odd additions such as "legal-" in front of a company name.
4. Switch on passkeys or a FIDO2 security key for your work sign-in and for your personal email if they are offered. This kit cannot bypass them, which makes them the strongest single defence here.
5. If you already typed a password into a page a caller sent you, or approved a push you did not expect, change your password now and tell your IT team straight away. Speed matters: the attackers use the session immediately.
6. For IT teams: check DNS, proxy and identity logs back to 21 October 2026 for the lookalike domains, and tighten help-desk identity checks before any password reset.

![What to do when a caller asks for a sign-in](steps.png "What to do when a caller asks for a sign-in")
