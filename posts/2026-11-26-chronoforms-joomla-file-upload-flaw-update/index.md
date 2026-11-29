---
title: "ChronoForms for Joomla: update to 8.0.54 to close a critical file upload flaw"
summary: "ChronoForms 8.0.54, released 26 November 2026, closes three flaws that need no login, including a file upload flaw rated 9.5 out of 10. Every ChronoForms 8 version from 8.0.0 to 8.0.53 is affected."
date: 2026-11-26T11:45:00Z
section: patch-notes
tags: [joomla, chronoforms, file-upload]
points:
  - "Three flaws in ChronoForms 8 need no login at all, and the worst lets a stranger upload a script file to the site."
  - "Versions 8.0.0 to 8.0.53 are affected, including 8.0.53, the July security release."
  - "Update to 8.0.54 through the Joomla updater, then check the installed version reads 8.0.54."
cves:
  - id: CVE-2026-133336
    affects: "ChronoForms 8 for Joomla"
    cvss: 9.5
  - id: CVE-2026-133337
    affects: "ChronoForms 8 for Joomla"
    cvss: 8.2
  - id: CVE-2026-133338
    affects: "ChronoForms 8 for Joomla"
    cvss: 7.6
affects:
  - name: "ChronoForms 8"
  - name: "Joomla"
    logo: "joomla"
sources:
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-133336
    title: "CVE-2026-133336 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-133337
    title: "CVE-2026-133337 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-133338
    title: "CVE-2026-133338 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://www.cve.org/CVERecord?id=CVE-2026-133336
    title: "CVE-2026-133336 Record"
    publisher: "CVE Program"
image:
  file: "chronoforms-admin.png"
  alt: "The ChronoForms 8 form builder inside the Joomla administration panel"
  caption: "Image: ChronoEngine"
related: [security]
---

On 26 November 2026 the Joomla security team published records for three flaws in ChronoForms 8, the form builder for Joomla sites. None of the three needs a login, and the worst, rated 9.5 out of 10, lets a stranger upload a file with a dangerous extension to the site. The fix is ChronoForms 8.0.54, and every version from 8.0.0 to 8.0.53 needs it.

![The ChronoForms 8 form builder inside the Joomla administration panel, with the field types listed on the right](chronoforms-admin.png "Image: ChronoEngine")

## What happened

ChronoForms is a form builder that runs inside Joomla: site owners use it to build contact forms, booking forms and other forms that visitors fill in. The three flaws were reported to the Joomla security team, which published the CVE records on 26 November 2026. ChronoEngine had not yet published its own advisory or release notes for 8.0.54 when the records appeared, so the records from the Joomla CNA and the National Vulnerability Database are the fullest public account so far.

The worst flaw is the file upload hole, CVE-2026-133336, rated 9.5 out of 10. ChronoForms lets a form designer choose where the name of an uploaded file comes from, through an option called Filename Provider. When that option is in use, the check that decides whether a file is allowed looks at the name the visitor's browser sent, not the name the file is finally stored under. A visitor who is not logged in can use that mismatch to send a file whose stored name ends in a dangerous extension, such as a script. Once a script file sits on the server, it can run there, which can hand the whole site to the attacker.

The second flaw, CVE-2026-133337, rated 8.2, is an SQL injection in the way ChronoForms sorts its data listings. The sorting choice a visitor sends with a request for a DB Table or Read Data listing is not cleaned up properly before it is added to the database query, so a visitor who is not logged in can slip database commands into it.

The third, CVE-2026-133338, rated 7.6, is a stored cross-site scripting flaw in the cells of DB Table listings. Values sent through a form are shown in those cells without being made safe first, so a script stored through a form submission runs in the browser of whoever opens the listing — often the site owner checking new entries.

All three affect ChronoForms 8 versions 8.0.0 to 8.0.53, and all three are fixed in 8.0.54. The older ChronoForms 5, 6 and 7 lines are separate extensions and are not named in the records.

```chart
type: bar
title: Severity of the three ChronoForms flaws
unit: CVSS score
source: https://nvd.nist.gov/vuln/detail/CVE-2026-133336
labels: [File upload, SQL injection, Stored XSS]
series:
  - name: CVSS score
    values: [9.5, 8.2, 7.6]
```

## What this means for you

If the site runs ChronoForms 8, it needs this update — even if the last update was only a few months ago. Version 8.0.53 was itself a security release in July 2026, closing an earlier stored scripting flaw, and it is in the affected range for all three new flaws. A site on 8.0.53 has to update again.

The file upload flaw is the one to worry about most. A form that accepts uploads, with the Filename Provider option switched on, gives a stranger a way to place a script on the server. That is the kind of foothold that leads to defaced pages, stolen data, or the site being used to send spam. The other two flaws need a listing page to be reachable, but on many sites those listings are part of the normal setup, and the scripting flaw targets the person who reads the entries.

Visitors to an affected site are not at direct risk from the flaws themselves, but a site that has been taken over can serve visitors something harmful, so the update protects both sides.

## What to do

1. Update ChronoForms 8 to 8.0.54. In the Joomla administration panel, open System, then Update, then Extensions, and apply the ChronoForms update. If the updater does not offer 8.0.54 yet, fetch the 8.0.54 package from ChronoEngine's download page and install it over the existing copy, without uninstalling first.
2. Check the installed version afterwards: in Extensions, then Manage, then Manage, search for ChronoForms and confirm it reads 8.0.54. Anything lower is still affected.
3. If an update has to wait, switch off the Filename Provider option on every file field in every form. That closes the worst hole, though the other two stay open until the update is applied.
4. Look in the folders where the forms store uploads for files that should not be there — anything ending in .php or .phtml, for example. If such a file turns up, treat the site as already compromised: take it offline, restore from a clean backup, and change the administrator passwords.
5. After updating, glance through recent form entries in the DB Table listings for anything odd, such as entries containing script tags. The update stops new attacks; it does not clean up anything stored earlier.
