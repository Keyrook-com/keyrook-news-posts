---
title: "LimeSurvey: expired password reset keys still allow account takeover — no patch yet"
summary: "Two LimeSurvey flaws disclosed on 2 December: an expired password reset key can still be used to take over an account without signing in, and a survey participant data leak. Only the second has a patch."
date: 2026-12-03T05:55:00Z
updated: "2026-12-03T07:23:26Z"
section: patch-notes
tags: [limesurvey, vulnerabilities, patch]
layout: feature
accent: red
kicker: "No patch yet"
toc: true
points:
  - "CVE-2026-142254 (9.1): an expired password reset key is still accepted inside windows that repeat every month, letting an attacker take over an account without signing in."
  - "CVE-2026-141590 (8.6): a signed-in user can copy the participant table of another survey, taking names, emails and answer access codes."
  - "There is no patch yet for CVE-2026-142254; CVE-2026-141590 was fixed in LimeSurvey 7.10.0."
cves:
  - id: CVE-2026-142254
    affects: "LimeSurvey"
    cvss: 9.1
  - id: CVE-2026-141590
    affects: "LimeSurvey"
    cvss: 8.6
affects:
  - name: "LimeSurvey"
image:
  file: "limesurvey-editor-screenshot.jpg"
  alt: "The LimeSurvey survey editor"
  caption: "The LimeSurvey survey editor. Image: LimeSurvey"
sources:
  - url: "https://www.vulncheck.com/advisories/limesurvey-through-7.12.1-261125-expired-reset-key-acceptance-via-newpassword"
    title: "LimeSurvey through 7.12.1+261125 Expired Reset Key Acceptance via newPassword"
    publisher: "VulnCheck"
  - url: "https://www.vulncheck.com/advisories/limesurvey-6.16.0-before-7.10.0-authorization-bypass-via-participant-table-restore-oldtable"
    title: "LimeSurvey 6.16.0 before 7.10.0 Authorization Bypass via Participant Table Restore oldtable"
    publisher: "VulnCheck"
  - url: "https://www.cve.org/CVERecord?id=CVE-2026-142254"
    title: "CVE-2026-142254"
    publisher: "CVE Program"
  - url: "https://www.cve.org/CVERecord?id=CVE-2026-141590"
    title: "CVE-2026-141590"
    publisher: "CVE Program"
  - url: "https://community.limesurvey.org/release/261109/"
    title: "LimeSurvey 7.10.0 build 261109 released"
    publisher: "LimeSurvey"
related: [security]
---

LimeSurvey, the open-source survey platform run by many universities, government agencies and research organisations, has two serious flaws that VulnCheck disclosed on 2 December. The worst lets an attacker reuse an expired password reset key to take over an account — no sign-in, no need to know the old password. As of 3 December, there is still no patch for it.

```stats
wide: true
caption: "Two LimeSurvey flaws, disclosed on 2 December 2026"
items:
  - value: "9.1"
    label: "CVE-2026-142254"
    note: "No patch yet"
    tone: red
  - value: "8.6"
    label: "CVE-2026-141590"
    note: "Fixed in 7.10.0"
    tone: yellow
  - value: "48 hours"
    label: "Key validity"
    note: "By design"
    tone: neutral
```

## An expired key still opens the door

LimeSurvey's password reset sends the user a link containing a confirmation key. By design, the key is valid for 48 hours. The flaw is in the expiry check inside the `newPassword` function: the system works out the gap between the expiry date and the current time, but reads only the day part of the result — ignoring the month and the year.

The result is that a key that expired long ago can be misread as having expired only a few hours earlier. In practice, a key that expired about 31–33 days earlier is counted as 0–48 hours old and accepted; the same thing repeats every month, so a key that expired 62–64 days earlier falls into the same window. An attacker only needs to keep an old, unused key — taken from a reset email or an invitation sent earlier — and send it again inside one of those windows to set a new password and take over the account. The victim does not need to click anything.

Every version up to 7.12.1 is affected. Version 7.13.0, released on 30 November, does not mention a fix for this flaw, and the faulty expiry check is still in the project's current source code. There are no reports of the flaw being exploited in the wild. The timeline: LimeSurvey 7.10.0 fixed CVE-2026-141590 on 9 November, version 7.13.0 came out on 30 November without fixing CVE-2026-142254, and VulnCheck disclosed both CVEs on 2 December.

## The second flaw: a participant table leak

The other flaw, CVE-2026-141590, affects LimeSurvey 6.16.0 up to before 7.10.0. The participant table restore function in `Tokens.php` does not check permissions properly: a signed-in user can send a restore request naming another survey's table and copy that survey's whole participant table — names, emails, attributes and valid access codes for submitting answers. The flaw was fixed in LimeSurvey 7.10.0, released on 9 November.

## What to do now

```steps
title: "Actions for LimeSurvey administrators"
items:
  - title: "Upgrade to 7.10.0 or later"
    body: "Version 7.10.0 closes CVE-2026-141590; move to the latest release to pick up other fixes."
  - title: "Disable old password reset keys"
    body: "Delete unused confirmation keys still stored in the user table, then ask users to request a fresh link and use it at once."
  - title: "Review the password-change log"
    body: "Look for unusual recent password changes and reset the password of any account suspected of being taken over."
  - title: "Watch for a patch for CVE-2026-142254"
    body: "There is no patch yet; check LimeSurvey's new releases and update as soon as one appears."
```

Administrators should also limit access to the admin page from outside networks while waiting for a patch, since an attacker needs only one old key — no account, and no help from a victim.
