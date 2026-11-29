---
title: "WHMCS flaw lets anyone read customer data and admin password hashes — hosts must update now"
summary: "WHMCS has fixed three flaws, including a critical email-campaign bug that lets a logged-in client run code on the server. One shopping-cart flaw needs no login at all. Hosts must update to 9.1.2, 9.0.10 or 8.13.8 now."
date: "2026-11-25T01:30:00Z"
updated: "2026-11-25T01:35:00Z"
section: "patch-notes"
tags: ["whmcs", "hosting", "sql-injection", "rce", "cve-2026-82981", "cve-2026-93700", "update", "security-patch"]
points:
  - "Three flaws were fixed on 23 November 2026, all reported by researcher alakazamspooon."
  - "The worst, CVE-2026-93700, lets a logged-in client run code on the server through email campaigns."
  - "One flaw needs no login at all — anyone who can load the shopping cart can read customer and admin data."
cves:
  - { id: "CVE-2026-93700", affects: "WHMCS", cvss: 9.0 }
  - { id: "CVE-2026-82981", affects: "WHMCS", cvss: 8.7 }
  - { id: "CVE-2026-82979", affects: "WHMCS", cvss: 7.1 }
affects:
  - { name: "WHMCS" }
image:
  file: "main.png"
  alt: "Diagram of the three WHMCS flaws and the update that fixes them"
  caption: "Three WHMCS flaws, one update."
sources:
  - { title: "WHMCS Security Update 2026-11-23", publisher: "WHMCS", url: "https://help.whmcs.com/m/125386/l/2151351-cve-2026-93700-whmcs-security-update-2026-11-23" }
  - { title: "WHMCS Security Update 2026-11-23", publisher: "WHMCS", url: "https://help.whmcs.com/m/125386/l/2151347-cve-2026-82981-whmcs-security-update-2026-11-23" }
  - { title: "WHMCS Security Update 2026-11-23", publisher: "WHMCS", url: "https://help.whmcs.com/m/125386/l/2151340-cve-2026-82979-whmcs-security-update-2026-11-23" }
  - { title: "WHMCS SQL Injection Could Expose Customer Data and Admin Password Hashes without Login", publisher: "The Hacker News", url: "https://thehackernews.com/2026/11/whmcs-sql-injection-flaw-could-expose.html" }
---

If you run a website on WHMCS — the billing and automation software behind a large share of web hosts — update it now. On 23 November, WHMCS fixed three flaws at once, all reported by the same researcher, alakazamspooon. The worst lets a logged-in client run code on the server. Another needs no login at all. No attacks using any of the three have been reported, but the fixes are out, and the flaws are now public.

## What happened

The most serious flaw is CVE-2026-93700, scored 9.0 out of 10 and rated Critical. It sits in email campaigns, where WHMCS handles data supplied by a client without enough care. A logged-in client could use it to read sensitive configuration files — including the database credentials — and then run code on the server itself. WHMCS advises extra steps before updating for this one: delete every planned or ongoing campaign first, then clear the template cache, and only then install the update. Campaigns are deleted from Utilities, then Email Campaigns, using Delete in each campaign's Manage Campaign menu; the cache is cleared from Utilities, then System, then System Cleanup, under Empty Template Cache.

The second flaw is CVE-2026-82981, scored 8.7 and rated High. It is bad input handling in the shopping cart, which lets an attacker bend database queries — a SQL injection. It needs no login: anyone who can load the cart can pull data out of the WHMCS database, including clients' personal and support information and admin account records, including admin password hashes. It affects the 9.1 line before 9.1.2 and the 9.0 line before 9.0.10, for versions 9.0.0 and later. The 8.x line is not affected by this one.

The third is CVE-2026-82979, scored 7.1 and rated High. It is the same kind of bad input handling, this time in the Client Area. An authenticated client with the "View & Manage Contacts" permission could use it to read other clients' personal, billing and support information, plus admin records including password hashes. It affects 9.1 before 9.1.2, 9.0 before 9.0.10, and 8.13 before 8.13.8.

All three are fixed in versions 9.1.2, 9.0.10 and 8.13.8. Fixes exist only for supported versions: sites still on 8.0 to 8.12 have no patch for their branch and must upgrade. WHMCS Cloud customers were updated automatically; anyone running WHMCS on their own server must update it themselves.

```chart
type: bar
title: Severity of the three WHMCS flaws
unit: CVSS score
source: https://help.whmcs.com/m/125386/l/2151351-cve-2026-93700-whmcs-security-update-2026-11-23
labels: ["RCE 9.0", "Cart SQLi 8.7", "Area SQLi 7.1"]
series:
  - name: CVSS score
    values: [9.0, 8.7, 7.1]
```

![A web hosting control panel](whmcs-hosting.jpg "Image: The Hacker News")

This is the third WHMCS security round this year. An earlier Client Area authentication flaw was fixed on 12 May, and an unauthenticated remote code flaw on 3 September.

## What this means for you

The three flaws attack different doors, but they lead to the same place: the data WHMCS holds about a host's customers, and the keys to the server itself.

The cart flaw is the most exposed, because it asks nothing of the attacker — no account, no password, just a visit to the shopping cart. The email-campaign flaw is the most damaging, because reading the database credentials and then running code turns a client account into full control of the server.

A stolen password hash is not a working password. But hashes can be attacked offline, at the attacker's leisure, without the server noticing. Weak admin passwords fall fast that way. That is why WHMCS's advice after patching is to rotate admin passwords and database credentials as a precaution, even though no attacks have been reported.

If you are an ordinary customer of a hosting company rather than the host, you are not the one who patches anything. Your risk is second-hand: if your host was slow to update, your personal and billing details may have been readable. Ask your host whether they have updated, and once they confirm, change your hosting-account password and switch on two-factor authentication.

## What to do

1. **If you run WHMCS, handle campaigns first.** Delete every planned and ongoing email campaign (Utilities, then Email Campaigns, then Delete in each campaign's Manage Campaign menu), then clear the template cache (Utilities, then System, then System Cleanup, under Empty Template Cache).
2. **Update immediately.** Install 9.1.2, 9.0.10 or 8.13.8, matching your line. If you are on 8.0 to 8.12, upgrade to a supported line — there is no patch for those versions.
3. **Rotate credentials after patching.** Change admin passwords and the database credentials as a precaution, and check the admin account list for accounts you do not recognise.
4. **If you are a hosting customer, ask your host.** Contact support and ask whether they have applied the 23 November WHMCS update.
5. **Once they confirm, change your password and switch on two-factor authentication.** Use a password you do not reuse anywhere else.

![A spoken summary of what to do](summary.mp3)
