---
title: "MediaWiki security update fixes five critical flaws — upgrade to 1.43.12, 1.45.7 or 1.46.3 now"
summary: "Wikimedia has released MediaWiki 1.43.12, 1.45.7 and 1.46.3, fixing 38 security flaws in the core software, including five rated critical. A PHP security release landed the same day, so upgrade PHP too."
date: "2026-11-25T03:25:00Z"
updated: "2026-11-25T07:02:00Z"
section: "patch-notes"
tags: ["mediawiki", "wikimedia", "wikipedia", "php", "update", "security-patch"]
points:
  - "Wikimedia released MediaWiki 1.43.12, 1.45.7 and 1.46.3 on 24 November 2026, fixing 38 security flaws in the core software."
  - "Five of the flaws are rated critical, including one that can run code on the server and two that weaken login security."
  - "Upgrade MediaWiki and PHP together: PHP 8.2.36, 8.3.37, 8.4.28 or 8.5.13, depending on the version you run."
cves:
  - { id: "CVE-2026-132669", affects: "MediaWiki - EditAccount Extension" }
  - { id: "CVE-2026-132726", affects: "MediaWiki - Echo Extension" }
  - { id: "CVE-2026-132694", affects: "MediaWiki - OATHAuth Extension" }
  - { id: "CVE-2026-132697", affects: "MediaWiki - EmailAuth Extension" }
  - { id: "CVE-2026-132735", affects: "MediaWiki - OATHAuth Extension" }
affects:
  - { name: "MediaWiki" }
image:
  file: "main.png"
  alt: "The MediaWiki logo"
  caption: "MediaWiki runs Wikipedia and thousands of other wikis. Image: Wikimedia Commons"
sources:
  - { title: "Security and maintenance release: 1.43.12 / 1.45.7 / 1.46.3", publisher: "Wikimedia", url: "https://lists.wikimedia.org/hyperkitty/list/mediawiki-announce%40lists.wikimedia.org/thread/LHSEHQXIZ6RE63D7NIOEREQXB26JJLLE/" }
  - { title: "CVE-2026-132726 Detail", publisher: "NIST National Vulnerability Database", url: "https://nvd.nist.gov/vuln/detail/CVE-2026-132726" }
---

Wikimedia has released new versions of MediaWiki, the software that runs Wikipedia and thousands of other wikis, fixing 38 security flaws in the core software. The new versions are 1.43.12, 1.45.7 and 1.46.3, published on 24 November 2026. Five of the flaws are rated critical, and the worst of them can let an attacker run code on the server. Anyone who runs a wiki on MediaWiki should upgrade now, and upgrade PHP at the same time: a PHP security release landed the same day.

![The MediaWiki logo](main.png "MediaWiki runs Wikipedia and thousands of other wikis. Image: Wikimedia Commons")

## What happened

The release covers the three supported branches of MediaWiki, and a separate supplement published the same day covers security fixes for extensions and skins. Five flaws stand out, all of them in extensions that handle accounts, logins and notifications.

The highest-scored flaw, CVE-2026-132669, scores 9.3 out of 10 in its CVE record. It sits in the EditAccount extension, which lets wiki administrators change user accounts. A fault in its access checks meant an attacker who was not logged in could take over other people's accounts, including changing their passwords and email addresses.

The next, CVE-2026-132726, scores 9.2 out of 10. It sits in Echo, the extension that sends notifications. Old notification data was passed to a function that rebuilds stored objects without limiting which classes it was allowed to create, and a class from a bundled library turned that into running PHP code in the job runner, the part of the system that works through background tasks.

Two flaws weaken logins. CVE-2026-132694, scored 9.1 out of 10, is in OATHAuth, the extension for two-factor login: passwordless login accepted WebAuthn keys that lacked the flag marking them as suitable for passwordless use, so an ordinary security key that should only work as a second factor could log in on its own. CVE-2026-132697, also scored 9.1 out of 10, is a missing authorisation check in the EmailAuth extension, which handles email-based login steps.

The fifth, CVE-2026-132735, scores 7.6 out of 10. It is another OATHAuth flaw: during login, a re-authentication request could be used to switch to recovery codes and get past the second factor.

```chart
type: "bar"
title: "Five headline flaws, scored out of 10"
unit: "score"
source: "https://lists.wikimedia.org/hyperkitty/list/mediawiki-announce%40lists.wikimedia.org/thread/LHSEHQXIZ6RE63D7NIOEREQXB26JJLLE/"
labels: ["132669", "132726", "132694", "132697", "132735"]
series:
  - name: "CVSS score"
    values: [9.3, 9.2, 9.1, 9.1, 7.6]
```

The other 33 fixes cover a wide spread. Several are stored cross-site scripting flaws, where hostile code saved in a page runs in another person's browser, found in Parsoid, VisualEditor and AbuseFilter. Others close information leaks, including revision text and private wiki content reachable through the REST API. A crafted PNG could burn minutes of processor time per file while its metadata was read, and a page full of unclosed template brackets could slow search to a crawl. The announcement says nothing about any of the flaws being used in attacks.

Wikimedia also points to a PHP security release published the same day: upgrade to PHP 8.2.36, 8.3.37, 8.4.28 or 8.5.13, matching the PHP line the server runs. MediaWiki 1.45 reaches the end of its supported life in December 2026, and the next major version, 1.47, is due later in November 2026, so this is also a good moment to plan a move off 1.45.

## What this means for you

If you run a wiki on MediaWiki, the code-execution flaw is the urgent one: it needs no login beyond the ability to trigger background work, and it hands over the server. The login flaws matter because wikis hold administrator accounts, and an account takeover can turn into a defaced site or a stolen user list. Update promptly rather than waiting for the next maintenance window.

If you only read Wikipedia, there is nothing to do. Wikimedia updates its own sites itself. The people who need to act are the ones running their own installations: company wikis, community wikis, fan wikis and documentation sites.

## What to do

1. **Check your version.** Open Special:Version on your wiki. It shows your MediaWiki and PHP versions.
2. **Back up first.** Copy your files and take a database backup before changing anything.
3. **Install the matching release.** Upgrade to 1.43.12 if you run the 1.43 branch, 1.45.7 for 1.45, or 1.46.3 for 1.46.
4. **Upgrade PHP at the same time.** Move to PHP 8.2.36, 8.3.37, 8.4.28 or 8.5.13, whichever matches the PHP line you run.
5. **Update your extensions too.** Wikimedia published a separate supplement for extensions and skins on the same day, so check the extensions you have installed against it.
6. **Confirm the new version.** Open Special:Version again and check the numbers match the release you installed.

![Four steps to upgrade MediaWiki](steps.png "Upgrade MediaWiki and PHP together.")

![A spoken summary of what to do](summary.mp3)
