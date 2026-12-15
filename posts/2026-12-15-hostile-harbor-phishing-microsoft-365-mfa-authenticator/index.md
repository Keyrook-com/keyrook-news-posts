---
title: "Hostile Harbor phishing adds its own MFA to Microsoft 365 in 18 seconds"
summary: "Huntress reported on 14 December 2026 that the Hostile Harbor kit logged into 286 Microsoft 365 identities and enrolled attacker authenticators within seconds."
date: 2026-12-15T00:52:00Z
section: threat-brief
tags: [phishing, mfa, microsoft, passwords]
layout: standard
accent: yellow
kicker: "Threat Brief"
toc: true
points:
  - "Huntress tied Hostile Harbor to over 2,890 successful logins across 286 identities in 265 organizations."
  - "After a real MFA approval, the kit can register its own code-only authenticator in about 18 seconds."
  - "Password resets alone leave that authenticator in place, so sessions and MFA methods must be cleaned too."
  - "Lures may start with a genuine Microsoft sign-in link that quietly redirects to the phishing page."
affects:
  - { name: "Microsoft 365", logo: "microsoft" }
image:
  file: "hostile-harbor-attack-chain.png"
  alt: "Hostile Harbor attack chain diagram from lure and landing page to automated takeover and hand-off"
  caption: "The six-stage Hostile Harbor chain Huntress documented. Image: Huntress"
sources:
  - url: https://www.huntress.com/blog/hostile-harbor-phishing-kit
    title: "Hostile Harbor Phishing Kit: Scripted Account Takeover"
    publisher: "Huntress"
related: [security]
---

Resetting a phished password is supposed to end the incident. With the kit Huntress calls **Hostile Harbor**, that reset can leave the attacker holding a working MFA method of their own. Huntress reported on **14 December 2026** that the kit is tied to more than **2,890 successful logins** across **286 identities** in **265 partner organizations**, and that it enrolls an attacker-controlled authenticator in as little as **18 seconds** after sign-in.

This is adversary-in-the-middle phishing against Microsoft 365. The victim completes a genuine Microsoft sign-in and approves a genuine MFA prompt, but the session token is issued to the kit rather than to the victim's browser. Push approvals, text codes and authenticator codes can all be relayed this way.

```stats
caption: "Hostile Harbor activity Huntress reported on 14 December 2026"
items:
  - value: "2,890+"
    label: "successful logins"
    tone: red
  - value: "286"
    label: "identities taken over"
    tone: yellow
  - value: "265"
    label: "partner organizations"
    tone: blue
  - value: "18 seconds"
    label: "to enroll its authenticator"
    tone: red
```

## The takeover is scripted, not manual

Most phishing kits hand a stolen session to a human operator. Hostile Harbor automates the next move. Once the token arrives, the kit opens Microsoft's My Sign-Ins app, moves into Account Controls V2 a few seconds later, and registers a code-only authenticator named `NO_DEVICE`. That authenticator has no phone behind it; the kit can keep generating valid codes after the password changes.

In a detailed sample of 256 incidents, Huntress saw the full path in 206 cases, and about two-thirds had a new authenticator on the account within two hours. The stolen session is then replayed from separate infrastructure, sometimes within seconds and at a median of a few minutes. Inbox rules named with punctuation hide mail from one outside domain, likely the sender of the original lure, and compromised mailboxes send fresh lures to contacts.

```chart
type: hbar
title: "Hostile Harbor incidents following the full takeover path"
unit: incidents
source: "Huntress, 14 December 2026"
labels: [Full path, Other path]
series:
  - name: Incidents sampled
    values: [206, 50]
```

## Why the usual checks miss it

Three design choices blunt familiar defenses. First, some lures link straight to Microsoft's real sign-in service. The operator registers a throwaway multitenant app whose redirect address points at an attacker page; a silent sign-in request fails, Microsoft sends the browser to that redirect, and the victim lands on the phishing page without seeing a Microsoft prompt. The link in the email is a genuine Microsoft address, and the phishing domain never appears in the message.

Second, the password stage runs through a residential proxy near the victim, rented per visitor and held for about ten minutes. Location checks see a home address in the right city. Third, the landing page filters visitors: datacenter addresses and analysis tools get error pages or decoys, while residential visitors pass a verification gate to a convincing Microsoft sign-in clone.

Huntress assesses with moderate-to-high confidence that Hostile Harbor is a new or customized variant of the RedLogin kit, tracked separately because of its PHP front end and residential proxy tradecraft. The campaign spiked in November, when one hosting address handled more than 800 successful logins across over 90 organizations between 15 and 23 November, and its replay page moved domains again on 2 December.

```callout
tone: yellow
title: "The log fingerprint to hunt"
icon: search
body: |
  Huntress points to a password sign-in from a residential address, MFA completed from a datacenter address, then a security-info change within a minute or two. A new authenticator named NO_DEVICE beside that pattern is a strong compromise signal.
```

## Clean the account in the right order

A password reset on its own is not remediation here. Huntress says accounts whose sessions were never revoked were still being replayed days later. The cleanup has to remove persistence, not just change the secret the victim typed.

```steps
title: "If a Microsoft 365 account may be hit"
items:
  - title: "Revoke sessions first"
    body: "Revoke all sessions and refresh tokens for the user so stolen tokens stop working."
  - title: "Remove unknown authenticators"
    body: "Review authentication methods and delete any that cannot be accounted for, especially NO_DEVICE code-only entries and unexpected phone names."
  - title: "Reset the password"
    body: "Change the password after sessions and rogue MFA methods are gone, not as the only step."
  - title: "Clear mailbox persistence"
    body: "Remove punctuation-named inbox rules, check forwarding, and look for devices or mail apps added after the compromise."
  - title: "Scope and warn"
    body: "Pull the full audit log to scope mailbox access, and warn contacts if the mailbox sent lures onward."
```

## Prevention that matches the technique

Phishing-resistant MFA is the structural fix: FIDO2 security keys, passkeys and Windows Hello for Business bind sign-in to the real Microsoft domain, so a relay page cannot complete them. Where that rollout takes time, Huntress recommends gating security-info registration behind a compliant device, trusted location or Temporary Access Pass, restricting consent for unfamiliar multitenant apps, and requiring managed devices for Microsoft 365 access where possible.

Detection should follow behavior rather than addresses, because landing domains rotate fast. Alert on a new authenticator minutes after a risky sign-in, one datacenter address completing MFA for several identities in a day, silent sign-in links in email, and punctuation-named inbox rules. Hostile Harbor's real lesson is uncomfortable but useful: MFA that can be relayed still helps, yet the account is only safe once the attacker's own MFA method is found and removed.
