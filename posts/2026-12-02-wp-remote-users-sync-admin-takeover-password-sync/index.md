---
title: "Update WP Remote Users Sync: a 9.8 flaw let a Subscriber take over a linked site's admin"
summary: "WP Remote Users Sync 2.4.0, released 1 December 2026, closes a flaw rated 9.8 that let a Subscriber on one linked site take over a same-named admin on another."
date: "2026-12-02T01:30:00Z"
section: "patch-notes"
tags: ["wordpress", "plugins"]
layout: "standard"
accent: "red"
kicker: "Critical fix"
pointsTitle: "At a glance"
points:
  - "WP Remote Users Sync 2.4.0 closes CVE-2026-124997, rated 9.8."
  - "A Subscriber on one linked site could reset the password of a same-named admin on another."
  - "Only linked sites with Password sync on and open registration are exposed."
cves:
  - id: "CVE-2026-124997"
    affects: "WP Remote Users Sync, in WordPress"
    cvss: 9.8
affects:
  - name: "WordPress"
    logo: "wordpress"
  - name: "WP Remote Users Sync"
image:
  file: "wp-remote-users-sync-banner.png"
  alt: "The WP Remote Users Sync banner, reading Synchronise WordPress Users across Multiple Sites"
  caption: "Image: WP Remote Users Sync"
sources:
  - url: "https://www.wordfence.com/threat-intel/vulnerabilities/id/3b619ffa-a18c-414e-a9ab-32aad1131676"
    title: "WP Remote Users Sync <= 2.3.0 - Unauthenticated Privilege Escalation via Account Takeover via Password Sync Action — cross-site user_login collision"
    publisher: "Wordfence"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-124997"
    title: "CVE-2026-124997 Detail"
    publisher: "NVD"
---

Version 2.4.0 of WP Remote Users Sync closes a critical flaw in the way the plugin copies password changes between linked WordPress sites. [Wordfence published its entry on 1 December 2026](https://www.wordfence.com/threat-intel/vulnerabilities/id/3b619ffa-a18c-414e-a9ab-32aad1131676), and the flaw carries CVE-2026-124997 with a CVSS score of 9.8 out of 10. [The NVD record](https://nvd.nist.gov/vuln/detail/CVE-2026-124997) lists the same score and the same fixed version.

```stats
items:
  - value: "9.8"
    label: "CVSS score"
    note: "Critical, reachable over the network"
    tone: "red"
  - value: "2.3.0"
    label: "Last affected version"
    note: "Every earlier version too"
    tone: "yellow"
  - value: "2.4.0"
    label: "Fixed version"
    note: "Update every site in the sync group"
    tone: "green"
```

## How a Subscriber login became an admin login

The plugin keeps accounts in step across a group of sites that trust each other. When a password changes on one site, the plugin sends a signed notice to its peers, and each peer applies the new password to the matching local account.

The bug sits in how the peer picks that account: it matches on the login name alone. It never checks whether the email address, the account number, or any other marker lines up, and it never compares roles. So a password reset for an ordinary Subscriber account lands on whatever local account shares that login name — including an Administrator.

An attacker who can register on a source site picks a login name that matches an admin on a linked target site, then changes the password on the new account. The target site applies that password to its admin account, and the attacker signs in with full control. The attacker's own account stays a Subscriber — the takeover lands on a separate, already powerful account.

```callout
tone: "red"
title: "A narrow flaw, not a WordPress-wide one"
icon: "shield-check"
body: |
  Three things must all be true for this to work: the sites are set up as trusted peers with Password sync switched on; the source site lets anyone register as a Subscriber; and an admin on the target site uses the exact same login name. Sites that do not sync users, or that keep registration closed, are not exposed by this flaw.
```

## What to do

```steps
title: "Fix it in three moves"
items:
  - title: "Update the plugin"
    body: "Move every site in the sync group to WP Remote Users Sync 2.4.0 or later — sources and targets alike. The [plugin page on WordPress.org](https://wordpress.org/plugins/wp-remote-users-sync/) carries the fixed release."
  - title: "Switch off Password sync if you cannot update yet"
    body: "On target sites, turn off incoming Password sync until the update is in. That breaks the path the flaw uses."
  - title: "Check the admin accounts"
    body: "Look for password changes on admin accounts that nobody on the team recognises, and reset any that look wrong. Also check whether any Subscriber on a source site shares a login name with an admin on a peer site, and rename one of the pair."
```

## Questions

```faq
items:
  - summary: "Who is affected?"
    body: "Only if you run WP Remote Users Sync 2.3.0 or earlier on sites linked as trusted peers with Password sync on, and a Subscriber could register on a source site with the same login name as an admin on a target site. If the plugin is not installed, or the sites are not linked, this flaw does not touch you."
  - summary: "Has the flaw been used in attacks?"
    body: "Wordfence published the flaw on 1 December 2026, the same day the fix shipped. Once a fix is public, attacks can follow fast, so the update is still the priority."
  - summary: "What does version 2.4.0 change?"
    body: "It closes the password-sync takeover path described above. The fixed release is available from the plugin page on WordPress.org."
```
