---
title: "Database for Contact Form 7 flaw lets visitors plant scripts for admins — update to 1.5.7"
summary: "A stored cross-site scripting flaw in Database for Contact Form 7, disclosed 28 November, lets unauthenticated visitors plant scripts that run when an administrator views entries — update to 1.5.7."
date: 2026-11-29T00:15:00Z
section: patch-notes
tags: [wordpress, plugins, xss]
layout: standard
accent: red
kicker: "Patch notes"
points:
  - "A stored cross-site scripting flaw in the Database for Contact Form 7 plugin lets any visitor plant a script through a form submission — no login needed."
  - "The script is stored with the form entry and runs when an administrator views it, in the administrator's browser."
  - "Version 1.5.7, released 28 November, closes the flaw. The plugin runs on more than 60,000 WordPress sites."
  - "This is a different flaw from the file-upload hole fixed in 1.5.6 yesterday — sites that updated to 1.5.6 still need 1.5.7."
cves:
  - id: CVE-2026-126988
    affects: "Database for Contact Form 7, WPforms, Elementor forms plugin for WordPress"
    cvss: 6.1
affects:
  - { name: WordPress, logo: wordpress }
image:
  file: "contact-form-7-xss-flow.png"
  alt: "How the stored cross-site scripting flaw works: a visitor hides a script in a form field, it is stored with the entry, and it runs when an administrator views entries"
  caption: "How the flaw works, step by step"
sources:
  - url: https://www.wordfence.com/threat-intel/vulnerabilities/id/b23ff2d7-abd2-403c-a9e0-1f3e1b2b1069
    title: "Database for Contact Form 7, WPforms, Elementor forms <= 1.5.6 - Unauthenticated Stored Cross-Site Scripting via 'post_id' Parameter via Elementor Pro Form Submission"
    publisher: "Wordfence Threat Intelligence"
  - url: https://www.cve.org/CVERecord?id=CVE-2026-126988
    title: "CVE-2026-126988"
    publisher: "CVE Program"
  - url: https://wordpress.org/plugins/contact-form-entries/
    title: "Database for Contact Form 7, WPforms, Elementor forms"
    publisher: "WordPress.org"
---

The Database for Contact Form 7 plugin has a second serious flaw in two days — and the fix for the first one does not cover it. A stored cross-site scripting flaw, disclosed on 28 November, lets any visitor plant a script through a form submission. The script sits quietly in the database until an administrator opens the entries list, and then it runs in the administrator's browser. Version 1.5.7 closes the flaw.

## How it works

The plugin saves submissions from Contact Form 7, WPForms and Elementor forms into the WordPress database, so site owners can browse them in the admin area. The flaw is in the `post_id` parameter of the Elementor Pro form submission endpoint: the plugin does not sanitise it properly, so a visitor can hide a script inside it. The entry is stored, and the script is surfaced to administrators through the "Entries by Same User" box, which groups entries by an attacker-controlled cookie value with no form restriction — so a payload-carrying entry can be reached from an ordinary clean entry.

Exploitation needs one more step: an administrator has to open the injected entry. That is the only trigger, and on a busy site it is a matter of time — reviewing form submissions is exactly what the plugin is for. Once the script runs in an administrator's browser, it acts with that administrator's session: it can read data, change settings, or create new admin accounts.

```callout
tone: yellow
title: "1.5.6 does not fix this"
icon: warning
body: |
  Yesterday's update, version 1.5.6, closed an unauthenticated arbitrary file-upload flaw scored 9.8. This stored scripting flaw is a different hole in the same plugin, fixed only in 1.5.7. Sites that updated yesterday still need to update again.
```

## Who is affected

All versions up to and including 1.5.6 are affected by the flaw, tracked as CVE-2026-126988. The plugin runs on more than 60,000 WordPress sites, according to WordPress.org. The flaw is scored 6.1 — medium, because it needs an administrator to view the entry — but the bar for the attacker is low: no account, no login, just a form submission on any site running the plugin with Elementor Pro forms.

## What to do now

```steps
title: "What to do now"
items:
  - title: "Update the plugin to 1.5.7"
    body: "In the WordPress admin area, open Dashboard, then Updates, and update Database for Contact Form 7 to version 1.5.7. Version 1.5.7 was released on 28 November."
  - title: "Check recent entries for scripts"
    body: "Before updating, look through recent form entries for anything odd in the post ID or form data — unexpected code, links, or markup that no genuine visitor would submit. Delete anything suspicious."
  - title: "Review administrator accounts"
    body: "After updating, check the site's user list for administrator accounts that nobody on the team created. A stored script that ran in an admin's browser could have made one."
  - title: "If the site was on 1.5.5, check for uploaded files too"
    body: "Sites that skipped 1.5.6 were open to the file-upload flaw as well. Look for PHP files under the uploads folder that should not be there."
```

Wordfence, which reported the flaw, has not reported it as exploited. But the fix is out, the flaw is public, and the attack needs nothing more than a form on the site — so update before an administrator opens the wrong entry.
