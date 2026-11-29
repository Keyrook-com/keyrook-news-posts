---
title: "N-able Mail Assure flaw let attackers reach internal systems"
summary: "N-able disclosed on 22 November a critical flaw, CVE-2026-134624, in its Mail Assure email service, found while investigating a breach of its hosted cloud. The fix is build 20261121.1943, and hosted customers need no update."
date: 2026-11-23T18:15:00Z
updated: 2026-11-23T23:35:00Z
section: patch-notes
tags: [vulnerability, email, cve]
points:
  - "CVE-2026-134624 is a server-side request forgery flaw in Mail Assure, scored 9.3 out of 10."
  - "An authenticated API user could make the server connect to internal hosts and ports of their choosing."
  - "The flaw was found during the investigation of a breach of the Mail Assure hosted cloud, disclosed on 22 November."
cves:
  - { id: CVE-2026-134624, affects: "N-able Mail Assure" }
affects:
  - { name: N-able Mail Assure }
image:
  file: "main.png"
  alt: "Diagram of the N-able Mail Assure flaw and the breach found during its investigation"
  caption: "The flaw and the breach N-able disclosed on 22 November."
sources:
  - url: https://me.n-able.com/s/security-advisory/aArVy0000002mrlKAA/cve2026134624-mailassure-ldap-sync-connection-check-ssrf
    title: "Security Advisory: CVE-2026-134624 - MailAssure LDAP sync connection check SSRF"
    publisher: "N-able"
  - url: https://thehackernews.com/2026/11/n-able-discloses-critical-mail-assure.html
    title: "N-able Discloses Critical Mail Assure Vulnerability Found During Breach Investigation"
    publisher: "The Hacker News"
---

N-able has disclosed a critical flaw in its Mail Assure email filtering service, found while it was investigating a breach of the hosted cloud that runs the service. The flaw, CVE-2026-134624, carries a score of 9.3 out of 10. Mail Assure, also sold as SpamExperts, filters email for managed service providers, who run email security for their own customers. The hosted platform is already fixed, so hosted customers have nothing to install.

## What happened

On Monday 16 November, N-able told customers the service was disrupted, at first pointing to platform configuration and service dependencies. Two days later it said the outage was in fact a security incident: someone without permission had reached one of the Hosted Cloud servers. While the investigation ran, the dashboard and APIs stayed offline as a precaution. The flaw was fixed and access came back late on Saturday 21 November, ending an outage that had run since the previous Monday. Email kept flowing and spam filtering kept working through the outage, the company says.

The flaw sits in a connection check that Mail Assure runs for LDAP synchronisation when a relay is configured. Before the fixed build, nothing restricted where that check could connect. A user with high-level API access could point the server at internal hosts and ports of their choosing, probe which ones responded, and push crafted data to internal services. N-able scores the flaw 9.3 out of 10 under CVSS 4.0. Any build before 20261121.1943 is affected, and that build is the fix. The advisory does not say the flaw gives an attacker code execution.

So far, N-able says nothing in its checks points to customer data being taken — mailboxes included — and it has seen no sign of the attackers reaching any other server after the fix went in. The investigation continues. It has not said whether the flaw was the attackers' way in, or how they first got access. An outside forensics team has been brought in, and a formal root cause analysis is due within two weeks of the 22 November update.

In response, the company took the affected server offline, rotated internal platform credentials, revoked customers' existing API tokens, invalidated OAuth tokens, and reset local users' passwords. The breach is unrelated to the earlier N-central incident, according to the company: it took its hosted remote-monitoring platform offline on 9 November after a researcher published 33 unpatched flaws.

## What this means for you

For most people, this is a story about a service their provider uses, not one they run themselves. If your business email is filtered through Mail Assure by a managed service provider, the hosted platform is already patched and there is nothing for you to install. The practical effect is on the provider's side: scripts and integrations that used the revoked API tokens or OAuth tokens will stop working until they are reconnected with new credentials.

The risk for operators is different. The flaw gave an authenticated API user a way to probe a provider's internal network from the Mail Assure servers themselves. That is why the score is 9.3 even though the advisory claims no code execution. Anyone running Mail Assure on their own hardware should check the build number now, because the incident statements describe the Hosted Cloud only.

## What to do

![Four steps for Mail Assure operators](steps.png)

1. **Hosted Cloud customers: reconnect with new credentials.** The platform is already patched. Replace revoked API tokens and OAuth tokens in scripts and integrations, using the instructions sent to your own organisation. If you did not receive them, contact support.
2. **Local Cloud operators: check the build.** Confirm your servers are on build 20261121.1943. The product updates on a weekly schedule, so check that the fix has actually landed on your servers.
3. **Review who has high-level API access.** The flaw needed an authenticated API user. Check which accounts hold that access, remove any that are no longer needed, and check the relay settings used by the LDAP synchronisation check.
4. **Watch for the findings.** A root cause analysis is due within two weeks of 22 November. Read it when it arrives: it should say how the attackers got in, and whether any credentials they may have reached were actually taken.

![A spoken summary of what to do](summary.mp3)
