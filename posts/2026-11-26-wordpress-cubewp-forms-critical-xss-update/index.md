---
title: "Update CubeWP Forms now: unauthenticated flaw can take over WordPress sites"
summary: "CubeWP Forms before 1.1.13 lets a visitor run script in a site admin's browser — CVE-2026-136522 scores 9.6 out of 10. Update to 1.1.14 now; the plugin runs on 3,000+ sites."
date: 2026-11-26T09:10:00Z
section: patch-notes
tags: [wordpress, plugins, updates]
points:
  - "A visitor with no account can plant a script through a public form — no login needed."
  - "The script runs when an admin opens the lead, and can create a new admin account."
  - "Update CubeWP Forms to 1.1.14, then check the user list for accounts nobody recognises."
cves:
  - id: CVE-2026-136522
    affects: "CubeWP Forms, a WordPress plugin"
    cvss: 9.6
affects:
  - name: "WordPress"
    logo: "wordpress"
image:
  file: "cubewp-forms.png"
  alt: "The CubeWP Forms banner: a form builder for WordPress sites"
  caption: "Image: WordPress.org"
sources:
  - url: "https://www.vulncheck.com/advisories/cubewp-forms-before-1.1.13-unauthenticated-stored-xss-via-submit-rest-route"
    title: "CubeWP Forms before 1.1.13 Unauthenticated Stored XSS via submit REST Route"
    publisher: "VulnCheck"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-136522"
    title: "CVE-2026-136522 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: "https://github.com/advisories/GHSA-r28v-gqcq-f4rq"
    title: "CubeWP Forms before 1.1.13 contains an unauthenticated stored cross-site scripting vulnerability"
    publisher: "GitHub Advisory Database"
  - url: "https://patchstack.com/database/wordpress/plugin/cubewp-forms/vulnerability/wordpress-cubewp-forms-plugin-1-1-12-cross-site-scripting-xss-vulnerability"
    title: "WordPress CubeWP Forms Plugin <= 1.1.12 - Cross Site Scripting (XSS) Vulnerability"
    publisher: "Patchstack"
  - url: "https://wordpress.org/plugins/cubewp-forms/"
    title: "CubeWP Forms"
    publisher: "WordPress.org"
---

CubeWP Forms, a WordPress plugin for building forms and collecting leads, has a critical flaw in every version before 1.1.13. A visitor who never logs in can hide a script inside a form submission, and that script runs in the browser of an administrator who opens the submitted lead. From there an attacker can take over the whole site — for example by creating a new administrator account. The flaw, tracked as CVE-2026-136522, carries a score of 9.6 out of 10. The plugin's maker fixed it in version 1.1.13 on 16 November, and the current version, 1.1.14, released on 23 November, also closes a related flaw in the admin leads list. The US National Vulnerability Database published the record on 24 November. There is no known case of the flaw being used in an attack so far.

![The CubeWP Forms banner: a form builder for WordPress sites](cubewp-forms.png "Image: WordPress.org")

## What happened

CubeWP Forms lets a site collect enquiries and leads through public forms, and it offers a public address where those forms can be submitted. That address is meant to accept submissions from any visitor, but it skipped the plugin's own security check: it accepted simple web requests that carried no proof the form had really been submitted, and it stored field values that the form never defined without cleaning them. When an administrator later opened the lead in the WordPress dashboard, those stored values were printed into the page exactly as submitted, so a script hidden among them ran inside the administrator's own session.

VulnCheck, which disclosed the flaw, says a single crafted request is enough to plant the script. The GitHub Advisory Database published its entry on 24 November, the same day the vulnerability database record appeared, and Patchstack lists the fix as version 1.1.13 or later. The plugin's own changelog for 1.1.13, dated 16 November, says the form submission address now accepts only proper form posts and checks the submitted proof, and that field values are cleaned before they appear on the admin leads screen. Version 1.1.14, dated 23 November, fixes a second stored scripting flaw in the same leads list, where a submission reference was printed into a checkbox without cleaning.

```chart
type: bar
title: Severity scores for CVE-2026-136522
unit: score out of 10
source: https://nvd.nist.gov/vuln/detail/CVE-2026-136522
labels: ["CVSS 3.1", "CVSS 4.0"]
series:
  - name: Score
    values: [9.6, 8.7]
```

## What this means for you

If a site runs CubeWP Forms below version 1.1.13, any visitor on the internet can aim at it — no account, no password, nothing to sign up for. The attack still needs one thing to land: an administrator has to open the poisoned lead. Sites where admins check new leads every day are the most exposed, and sites where nobody ever opens the leads list are safer, but not safe — the planted script simply waits for the next person who does.

The install base is small: WordPress.org lists just over 3,000 active installations. That keeps the flaw out of the headlines, but it changes nothing for the sites that do run the plugin. Each one is fully exposed, and a takeover hands the attacker the keys to the whole site: content, other plugins, and whatever data the site holds. The fix has been out since 16 November, so there is no reason left to stay on an old version.

## What to do

1. Update the plugin. In the WordPress dashboard, open Plugins, find CubeWP Forms, and update to version 1.1.14 — the current release, which carries both fixes. The plugin page is at [wordpress.org/plugins/cubewp-forms/](https://wordpress.org/plugins/cubewp-forms/).
2. Check the user list. In the dashboard, open Users and look for administrator accounts nobody on the team recognises. Remove any that should not be there, and change the passwords of the accounts that should.
3. Check the leads list. Open the plugin's leads and look for submissions with strange content, such as fragments of code or markup in a name or message field. Delete anything suspicious.
4. If the site ran a version below 1.1.13 and an administrator opened leads in the last few weeks, treat the site as possibly compromised: review the user list and the installed plugins as well, and change administrator passwords even if nothing looks wrong.
