---
title: "Seamless Donations flaw lets strangers read a WordPress database — and there is no fix yet"
summary: "A blind SQL injection flaw in Seamless Donations, rated 9.3 out of 10, lets anyone on the internet pull data from a WordPress site's database. Version 5.3 and earlier are affected, and no patched version exists yet."
date: 2026-12-02T09:06:00Z
section: patch-notes
tags: [wordpress, plugins, sql-injection, donations]
layout: standard
accent: red
kicker: "No fix yet"
pointsTitle: "In short"
points:
  - "Seamless Donations versions through 5.3 carry a blind SQL injection flaw, rated 9.3 out of 10."
  - "Any visitor can trigger it — no login and no user interaction are needed."
  - "There is no patched version yet, so the plugin should be switched off or shielded until one ships."
cves:
  - id: CVE-2026-141091
    affects: "Seamless Donations"
    cvss: 9.3
affects:
  - name: "Seamless Donations"
image:
  file: "donation-form-sql-injection-diagram.png"
  alt: "Diagram showing a visitor with no login reaching a WordPress database through a donation form"
  caption: "The flaw, step by step: a visitor with no login reaches the database through a donation form."
sources:
  - url: https://patchstack.com/database/wordpress/plugin/seamless-donations/vulnerability/wordpress-seamless-donations-plugin-5-3-sql-injection-vulnerability?_s_id=cve
    title: "SQL Injection in WordPress Seamless Donations Plugin"
    publisher: "Patchstack"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-141091
    title: "CVE-2026-141091 Detail"
    publisher: "National Vulnerability Database"
related: [security]
---

A WordPress donation plugin carries a critical flaw that lets a complete stranger pull data out of a site's database — and as of today, there is no patched version to install.

Patchstack published the advisory on 1 December, and the US National Vulnerability Database published the record for CVE-2026-141091 the same day. The flaw sits in Seamless Donations, the donation plugin from GiveWP, in version 5.3 and every earlier release. Researcher Erdem Özyol reported it through Patchstack's bug bounty programme.

```stats
wide: true
caption: "Figures from the Patchstack advisory and the NVD record"
items:
  - value: "9.3"
    label: "CVSS score"
    note: "Critical, with the scope changed"
    tone: red
  - value: "5.3"
    label: "Latest affected"
    note: "All versions through 5.3"
    tone: red
  - value: "None"
    label: "Fixed version"
    note: "No patch released yet"
    tone: yellow
```

```callout
tone: red
title: "No fix yet — do not wait for one"
body: |
  There is no patched release to update to. Until the plugin's author ships one, the only safe options on an internet-facing site are to switch the plugin off or put a web application firewall rule in front of the donation forms. Patchstack has also issued a mitigation rule for its own customers that blocks attacks until an official patch is available, tested and applied.
```

## What the flaw lets an attacker do

The weakness is a blind SQL injection in the way the plugin handles input from a donation form. A visitor types into the form, and crafted text in that input reaches the database query behind it. Because the flaw needs no account and no click from a victim, anyone on the internet can try it against any site running the plugin.

Blind means the attacker never sees the database answer directly. Instead, the site's responses — a page that loads, an error, a pause — give away one small fact at a time, and those facts add up. Given enough requests, an attacker can piece together the contents of the database: donor names and email addresses, donation records, and the site's user accounts, including password hashes.

The NVD record rates the flaw 9.3 out of 10, with the scope marked as changed — the damage reaches beyond the plugin itself into the wider site. Confidentiality takes the heaviest hit, while availability is rated low and integrity is not directly affected.

## Why this one deserves attention now

Donation forms sit on the public side of a site by design: charities, churches, schools and community groups put them where anyone can reach them. That makes this flaw easy to find and easy to repeat at scale. Patchstack's own note warns that flaws of this kind show up in mass-exploit campaigns, where attackers sweep thousands of sites at once rather than picking targets one by one.

WordPress plugins with flaws of this severity also tend to attract automated scanning within days of disclosure. The advisory is public, the affected versions are named, and the fix does not exist yet — a combination that leaves every affected site exposed for as long as the plugin stays active.

## What site owners should do now

```steps
title: "Protect a site running Seamless Donations"
items:
  - title: "Switch the plugin off"
    body: "In the WordPress dashboard, deactivate Seamless Donations on any site that faces the internet. Donation pages will stop working, so put a short note on the page telling donors how else to give."
  - title: "Shield the forms if the plugin must stay on"
    body: "Put a web application firewall rule in front of the donation forms that blocks suspicious database-style input. Patchstack customers already have a mitigation rule for this flaw."
  - title: "Look for signs of probing"
    body: "Check the site's logs for repeated odd requests to donation pages, especially ones carrying database keywords or long strings of punctuation. Unusual database load can also be a sign."
  - title: "Watch for the fix, then update at once"
    body: "Check the plugin page for a release newer than 5.3. The moment one appears, update and re-enable the plugin — and change passwords for any account that could have been exposed."
```

```chart
type: bar
title: "CVSS 9.3, broken down"
unit: score
source: "National Vulnerability Database"
labels: [Exploit, Impact]
series:
  - name: Score
    values: [3.9, 4.7]
```

```timeline
title: "How the disclosure unfolded"
items:
  - date: "1 Dec 2026"
    title: "Patchstack publishes the advisory"
    body: "The entry names Seamless Donations through 5.3 and rates the flaw 9.3 out of 10."
  - date: "1 Dec 2026"
    title: "NVD publishes CVE-2026-141091"
    body: "The record confirms the flaw, the affected versions and the score."
  - date: "Not yet"
    title: "A fixed version ships"
    tone: yellow
    body: "No patched release exists. This post will be updated when one does."
```

The advice is blunt because the situation is: a public donation form running an affected version is an open door to the database, and the only reliable way to close it today is to take the plugin out of reach. Check back for the patched release, and update the moment it lands.

[Patchstack's advisory](https://patchstack.com/database/wordpress/plugin/seamless-donations/vulnerability/wordpress-seamless-donations-plugin-5-3-sql-injection-vulnerability?_s_id=cve) and the [NVD record for CVE-2026-141091](https://nvd.nist.gov/vuln/detail/CVE-2026-141091) carry the full details.
