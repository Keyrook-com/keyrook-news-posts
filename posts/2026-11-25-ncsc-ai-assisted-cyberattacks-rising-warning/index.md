---
title: "NCSC warns AI-assisted cyberattacks are rising fast, exploiting old weaknesses"
summary: "The UK cyber security centre says AI-assisted attacks have risen sharply since September 2026, exploiting old weaknesses in minutes. Check exposed services, passwords and access now."
date: 2026-11-25T08:55:00Z
section: threat-brief
tags: [ai, cyberattacks, ncsc, uk]
points:
  - "The UK National Cyber Security Centre has seen a marked rise in AI-assisted attacks since September 2026."
  - "Attackers are using red-team tools built for authorised testing, with ARTEX the most associated name."
  - "The flaws being exploited are old and familiar, and nearly all of them can be prevented with basic security hygiene."
affects:
  - name: "UK National Cyber Security Centre"
sources:
  - url: https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks
    title: "Familiar weaknesses, exploited faster: defending against agentic cyber attacks"
    publisher: "UK National Cyber Security Centre"
  - url: https://techcrunch.com/2026/11/24/uk-warns-ai-driven-cyberattacks-are-exposing-years-of-weak-security/
    title: "UK warns AI-driven cyberattacks are exposing years of weak security"
    publisher: "TechCrunch"
  - url: https://www.malwarebytes.com/blog/ai/2026/11/criminals-are-using-artex-ai-agents-to-speed-up-cyberattacks-fbi-warns
    title: "Criminals are using ARTEX AI agents to speed up cyberattacks, FBI warns"
    publisher: "Malwarebytes"
image:
  file: "ai-attacks-diagram.png"
  alt: "Four steps of an AI-assisted attack: find exposed services, try weak passwords and APIs, break in with leaked credentials, then move inside the network"
  caption: "AI-assisted attacks move from discovery to break-in in minutes. The flaws they exploit are familiar ones."
---

The UK National Cyber Security Centre said on 24 November that it has seen a marked rise in AI-assisted cyberattacks since September 2026. Organisations across several sectors have reported incidents, with some services knocked offline and some systems broken into, giving attackers a foothold to keep working inside the network.

![Four steps of an AI-assisted attack: find exposed services, try weak passwords and APIs, break in with leaked credentials, then move inside the network](ai-attacks-diagram.png "AI-assisted attacks move from discovery to break-in in minutes. The flaws they exploit are familiar ones.")

## What happened

The attacks use what the centre calls agentic offensive frameworks: software that lets an AI model work with ordinary security tools to probe a target for weaknesses. The model plans a sequence of steps, runs the tools, reads the results and decides what to try next. These frameworks were built for red teaming, the authorised testing defenders use to stress-test their own systems. Attackers are now putting the same tools to work against live targets.

The framework most associated with this activity is ARTEX, a multi-agent penetration testing tool released as open source earlier in 2026. The centre also names Cairn, PentAGI, RedAmon, Xalgorix and Darkmoon, and notes that tools come and go, so the specific name matters less than the pattern. The US Federal Bureau of Investigation issued its own warning about ARTEX on 13 November, saying attackers have abused it since at least August 2026 across finance, government, defence, healthcare and technology. In some cases, the FBI said, intrusions moved from first contact to privileged access in under three hours. Researchers had found more than 1,600 publicly exposed ARTEX consoles by early November.

What has changed is not the flaws. None of the weaknesses being exploited are new, the centre said, and the tools give attackers no capability a typical attacker would not already have. What has changed is speed, persistence and cost. An agent can move from discovery to exploitation in minutes, try every endpoint, parameter and credential it finds, learn instantly from each failure by reading error messages, and keep going without tiring. Cheap, capable models and low-cost access to them make this affordable at scale.

The weaknesses being exploited are the result of years of technical debt, in the centre's words: credentials mistakenly committed to code repositories, misconfigured infrastructure as code, default credentials or no authentication at all, weaknesses in APIs, over-privileged accounts, flat or heavily interconnected networks, and services an organisation has simply forgotten about, such as old websites and legacy equipment.

## What this means for you

For most readers, this warning is not about a single product to update. It is about the pile of small, long-standing gaps that many organisations and small businesses carry: a test website left online, an admin panel with its factory password still in place, a shared account with far more access than it needs, a password that leaked in an old breach and was never changed.

Those gaps used to survive because finding and testing each one by hand took time. That protection is fading. An automated agent will test everything it can reach, and it will keep testing. The centre's message is blunt: a weakness that went unnoticed for years can now be found in minutes.

There is also a defensive side. The same kind of agent can help defenders spot weaknesses and respond faster, and the centre has written separately about that potential. But defensive programmes will take time to mature, so waiting for them is not a plan. The centre says AI does not make established security controls obsolete, and that nearly everything it has seen can be prevented by basic hygiene and modern approaches such as zero trust.

One detail works in defenders' favour for now: today's frameworks are noisy. They trade stealth for speed, generate a lot of traffic and interact with almost anything they find, which makes them easier to detect. The centre warns that may not always hold, if future frameworks prioritise stealth instead.

## What to do

These steps follow the centre's advice, and they apply whether you run a business network, a small website or a home office setup. Work through them in order, starting with what is reachable from the internet.

1. List everything exposed to the internet: websites, admin panels, remote access, cloud services and old test systems. Find out who is responsible for each one, and look for anything you had forgotten about.
2. Take services off the public internet where you can. Put them behind a login with strong, phishing-resistant authentication, a virtual private network or an identity-aware proxy, so only staff and partners can reach them.
3. Change every default password and remove accounts that should not be there. Search code repositories for credentials that were committed by mistake, rotate anything that leaked, and turn on pre-commit checks so secrets cannot be pushed again.
4. Patch internet-facing systems and fix misconfigurations, including identity and access settings that have drifted from their original design. Give every account only the access it needs, and nothing more.
5. Add rate limits to accounts, API tokens and authenticated sessions, not just to IP addresses, since agents rotate through proxies and virtual private networks. Watch for behaviour as well as volume: lots of varied requests, rapid failures and rapid retries are telling signs.
6. Put bot challenges on login, sign-up, checkout and other abuse targets, and make sure the underlying API enforces the challenge too, so an attacker cannot call it directly and bypass the check. Slow down account creation, especially sign-ups from disposable email services.
7. Keep logs from across your systems and keep them long enough to investigate an incident. Make error messages shown to outsiders reveal as little as possible, since an agent reads every error and uses it to refine its next attempt.
8. Consider decoys: a honeytoken or tripwire placed somewhere no legitimate user should touch gives a high-confidence alert the moment it is used, and can waste an agent's time away from real systems.

If you run a small organisation, the centre points to its Cyber Essentials scheme as the minimum set of technical controls to put in place, and to zero trust principles: verify identity explicitly, enforce least privilege everywhere, and deploy controls as if attackers are already inside the network.
