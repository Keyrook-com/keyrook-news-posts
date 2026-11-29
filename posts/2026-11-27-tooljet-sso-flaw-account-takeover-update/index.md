---
title: "Update ToolJet now: SSO flaw lets an attacker take over any account"
summary: "ToolJet fixed three flaws on 26 November 2026, including a 9.8-rated SSO flaw that lets an attacker sign in as any user, even an admin. Self-hosted instances with sign-on enabled should update now."
date: 2026-11-27T00:15:00Z
section: patch-notes
tags: [tooljet, sso]
points:
  - "A 9.8-rated flaw in ToolJet's Google and Git sign-in lets an attacker take over any account, including an admin's."
  - "Two more flaws rated 8.8 affect Google sign-in and the built-in database."
  - "Update to 3.21.94-beta or later, or 3.21.96-LTS or later on the long-term line."
cves:
  - id: CVE-2026-137536
    affects: "ToolJet server OAuth SSO sign-in"
    cvss: 9.8
  - id: CVE-2026-137523
    affects: "ToolJet instance-level Google SSO"
    cvss: 8.8
  - id: CVE-2026-137526
    affects: "ToolJet internal database (TJDB) proxy"
    cvss: 8.8
affects:
  - name: "ToolJet"
image:
  file: "tooljet.png"
  alt: "ToolJet branding with the words Build and govern enterprise apps with AI"
  caption: "Image: ToolJet"
sources:
  - url: https://github.com/ToolJet/ToolJet/security/advisories/GHSA-7g4q-wmw6-7r36
    title: "Unauthenticated account takeover of any existing user via Google/Git SSO email-fallback account linking (missing email_verified) in ToolJet"
    publisher: "ToolJet Security Advisories"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-137536
    title: "CVE-2026-137536 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://github.com/ToolJet/ToolJet/security/advisories/GHSA-xfj2-r6pf-4hmg
    title: "Pre-authentication account takeover: instance Google SSO accepts any Google-issued id_token because the audience is never checked"
    publisher: "ToolJet Security Advisories"
  - url: https://github.com/ToolJet/ToolJet/security/advisories/GHSA-r8q6-5wq4-p659
    title: "TJDB PostgREST Proxy Authorization Bypass"
    publisher: "ToolJet Security Advisories"
---

ToolJet has fixed three flaws in its self-hosted low-code platform, including one rated 9.8 out of 10 that lets an attacker sign in as any user — an admin included — without knowing a password. The CVE records for the flaws were published in the US National Vulnerability Database on 26 November 2026. Anyone running a self-hosted ToolJet instance with single sign-on turned on should update now. If you do not run ToolJet yourself, there is nothing for you to do.

![ToolJet branding with the words Build and govern enterprise apps with AI](tooljet.png "Image: ToolJet")

## What happened

The worst flaw, CVE-2026-137536, sits in the way ToolJet signs people in through Google or Git. When someone signs in that way, ToolJet looks only at the email address the sign-in provider reports and hands over the account that matches it. It never checks whether that email was verified, and it never ties the sign-in to the provider's own account identifier. So an attacker who holds a sign-in token carrying a victim's unverified email is logged in as the victim, with the victim's session. The victim's password is never asked for, and the victim does nothing. Taking over an admin account hands over that admin's workspaces, apps, data sources and stored credentials. ToolJet fixed it in 3.21.94-beta.

The second flaw, CVE-2026-137523, is also in Google sign-in. On the main login page, ToolJet does not check the audience of the Google token when no Google client ID is set — which is how the software ships. An attacker can then use a Google token minted for their own application to sign in as any existing user. ToolJet fixed it in 3.21.96-LTS.

The third flaw, CVE-2026-137526, is in the proxy that serves ToolJet's built-in database, known as TJDB. The proxy lets every signed-in user through, and it takes the database role and schema from a header the caller's browser sends. Any signed-in workspace member can therefore read and change TJDB tables, sidestepping the permissions of apps, queries and tables. ToolJet fixed it in 3.21.96-LTS.

```chart
type: bar
title: CVSS scores of the three ToolJet flaws
unit: score out of 10
source: https://nvd.nist.gov/vuln/detail/CVE-2026-137536
labels: [CVE-2026-137536, CVE-2026-137523, CVE-2026-137526]
series:
  - name: CVSS score
    values: [9.8, 8.8, 8.8]
```

![Three steps showing how the SSO flaw takes over an account](sso-flaw-steps.png "How an attacker signs in as a victim.")

There is no confirmed exploitation and no public exploit for these flaws, and none of the three appears on CISA's list of flaws used in attacks. That can change quickly once the details are public, so the update should not wait.

## What this means for you

This matters to teams that run their own ToolJet server and let people sign in with Google or Git. That is the whole target: the flaws need a self-hosted instance with single sign-on switched on. The first flaw is the dangerous one, because it needs no password, no victim action and no account of the attacker's own on the target — only a token carrying a known email address, such as an admin's.

It does not matter to ordinary home users. If you only use apps that someone else built with ToolJet, or you have never heard of ToolJet, you are not affected and there is nothing to do. The built-in database flaw is narrower: it needs the attacker to already hold a signed-in workspace account, but once in, that account can reach tables it was never meant to see.

## What to do

1. Check the version your ToolJet instance runs. In the admin settings, or in the Docker image tag, look for the release number.
2. Update to 3.21.94-beta or later. If your team stays on the long-term line, update to 3.21.96-LTS or later — the newest long-term release, 3.21.99-LTS, came out on 25 November 2026. The releases page lists every version: [ToolJet releases](https://github.com/ToolJet/ToolJet/releases).
3. After the update, look over the admin accounts and the active sessions on the instance. Sign out any session you do not recognise, and check the accounts linked through single sign-on.
4. If you cannot update right away, limit who can reach the ToolJet login page — put it behind a VPN or an allowlist — and switch off Google or Git sign-in if your team does not use it. That closes the path the first two flaws use until the update is in.
