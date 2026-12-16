---
title: "Trend Micro breach exposed partner portal passwords"
summary: "Trend Micro confirmed on 15 December 2026 that NemesIIS attackers took partner portal names, emails, usernames and login passwords from one Japan server."
date: 2026-12-16T00:55:00Z
section: breach-watch
tags: [data-breach, passwords, vulnerabilities, microsoft]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Attackers exploiting the NemesIIS flaw took partner portal records from one Trend Micro server in Japan."
  - "Names, company names, emails, usernames and portal login passwords were in the leaked set."
  - "Trend Micro reset every affected password and reports no unauthorised logins with the data so far."
  - "The company has not said how many partners are affected or how the passwords were stored."
cves:
  - id: CVE-2026-142748
    affects: "Microsoft .NET Framework and ASP.NET on IIS, the NemesIIS flaw"
    cvss: 9.8
affects:
  - name: "Trend Micro"
  - name: "Microsoft IIS"
image:
  file: "trend-micro-logo.jpg"
  alt: "The Trend Micro logo in red and black on a white background"
  caption: "Image: Trend Micro"
sources:
  - url: https://www.bleepingcomputer.com/news/security/trend-micro-discloses-data-breach-after-nemesiis-attacks/
    title: "Trend Micro discloses data breach after NemesIIS attacks"
    publisher: "BleepingComputer"
  - url: https://securityaffairs.com/205642/cyber-crime/trend-micro-confirms-partner-portal-leak-after-nemesiis-attack.html
    title: "Trend Micro Confirms Partner Portal Leak After NemesIIS Attack"
    publisher: "Security Affairs"
related: [security]
---

A security company has become one of the named victims of the flaw it helps customers defend against. Trend Micro confirmed on **15 December 2026**, in a notice on its Japanese website, that attackers exploiting the NemesIIS vulnerability in Microsoft IIS took customer information from one of its servers, including **partner portal login passwords**.

The notice, updated at 16:50 Japan time on 15 December, says the company identified more than 50,000 assets across its group that the published attack method could reach, put defences in place, and detected and contained attack attempts early. One server still leaked. In a statement to BleepingComputer, Trend Micro described that machine as a specific resource server for Japan, found while the company was patching and mitigating the flaw across its environment.

## What was taken

The leaked records belong to the Trend Micro Partner Portal, the site resellers and other business partners use for sales tools, training, licensing information and lead generation. The fields the company lists are first and last names, company names, email addresses, usernames and partner portal login passwords.

```compare
wide: true
columns:
  - title: "In the leaked set"
    tone: red
    icon: warning
    items:
      - "Partner names and company names"
      - "Email addresses and portal usernames"
      - "Partner portal login passwords"
  - title: "Trend Micro says was not affected"
    tone: green
    icon: shield-check
    items:
      - "Its products and services"
      - "Customer contracts"
      - "Any confirmed unauthorised login using the data, so far"
```

Trend Micro says it has reset all affected passwords, is contacting affected customers individually, and is reporting to the relevant authorities. It also says no unauthorised logins using the leaked information have been confirmed. What the notice does not give is a count of affected partners, the date the server was first compromised, or whether the stolen passwords were hashed, encrypted or stored in readable form. That last gap matters: a reset protects the portal, but a readable password reused on another service stays useful to an attacker until it is changed there too.

## The flaw behind it

NemesIIS is CVE-2026-142748, a remote code execution flaw in classic ASP.NET on .NET Framework running under Microsoft IIS, rated 9.8 out of 10. Microsoft patched it in the 8 December 2026 security updates, and attacks began globally immediately after disclosure, Trend Micro's notice says. CISA added the flaw to its Known Exploited Vulnerabilities catalog with a 12 December deadline for federal agencies, and Huntress reported on 12 December that at least 3,395 servers across 3,066 organisations had already been compromised.

Trend Micro is therefore one confirmed breach inside a much larger wave. The same access that reached a partner database in Japan has elsewhere been used to steal credentials and deploy further malware, which is why the patching advice has not changed: install the December .NET Framework security update and the 10 December emergency IIS update, then restart the server. A server that was exposed before patching also needs a hunt for web shells and new accounts, not only the update.

```timeline
title: "From disclosure to a named victim"
items:
  - date: "8 Dec 2026"
    title: "Microsoft patches NemesIIS"
    body: "The 9.8-rated IIS and ASP.NET flaw CVE-2026-142748 is disclosed and attacks begin at once."
  - date: "12 Dec 2026"
    title: "Thousands of servers compromised"
    body: "Huntress counts at least 3,395 affected servers. CISA's federal patch deadline falls the same day."
  - date: "15 Dec 2026"
    title: "Trend Micro confirms its breach"
    tone: yellow
    body: "Partner portal records, including login passwords, leaked from one server in Japan. Passwords are reset."
```

## What partners should do now

```steps
title: "If you use the Trend Micro Partner Portal"
items:
  - title: "Set a fresh portal password"
    body: "The reset already invalidates the old one. Choose a unique password that is not used anywhere else, and turn on multi-factor authentication if the portal offers it."
  - title: "Change the password everywhere it was reused"
    body: "Trend Micro's own advice, and the urgent one: any other account sharing that password should get a new, different one, starting with email and remote access."
  - title: "Expect convincing impersonation"
    body: "Attackers now hold real names, employers and email addresses. A message that appears to come from Trend Micro and asks for sign-in details should be checked through the portal directly, not through links in the message."
  - title: "Watch for sign-in alerts"
    body: "Unrecognised login notifications on work accounts in the coming weeks deserve a password change and a session review, not a dismissal."
```

Consumer antivirus customers are not named in the notice: the data described is partner portal data, and Trend Micro says products, services and contracts were not affected. Anyone who only uses Trend Micro software at home has no password to change on the strength of this disclosure.

The open questions are scale and storage. How many partners, over what period, and in what form the passwords sat on that server will decide whether this stays a contained portal incident or becomes a credential list that circulates. Until Trend Micro answers, partners should assume the password they used is known, and make sure it opens nothing else.
