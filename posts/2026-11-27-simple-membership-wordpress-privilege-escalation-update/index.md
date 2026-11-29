---
title: "Update Simple Membership now: a flaw lets visitors sign up as editors"
summary: "Simple Membership 4.8.9 and earlier lets any visitor forge a sign-up code and register as an editor. Wordfence disclosed the 9.1 flaw on 26 November 2026; update to 4.9.1."
date: 2026-11-27T00:15:00Z
updated: 2026-11-28T01:10:00Z
section: patch-notes
tags: [wordpress, plugins]
points:
  - "Any visitor could register at a paid membership level and take the Editor role."
  - "Version 4.9.0 closes the main flaw; version 4.9.1 closes a second one."
  - "Update the plugin, then check the user list for accounts you did not create."
cves:
  - id: CVE-2026-133951
    affects: "Simple Membership for WordPress"
    cvss: 9.1
  - id: CVE-2026-135627
    affects: "Simple Membership for WordPress"
    cvss: 7.5
affects:
  - name: "WordPress"
    logo: wordpress
image:
  file: "registration-form.png"
  alt: "The Simple Membership registration form on a WordPress site"
  caption: "Image: Simple Membership"
sources:
  - url: https://www.wordfence.com/threat-intel/vulnerabilities/wordpress-plugins/simple-membership/simple-membership-489-unauthenticated-privilege-escalation-to-editor-via-forged-swpm-level-hash
    title: "Simple Membership <= 4.8.9 - Unauthenticated Privilege Escalation to Editor via Forged 'swpm_level_hash'"
    publisher: "Wordfence"
  - url: https://wordpress.org/plugins/simple-membership/
    title: "Simple Membership"
    publisher: "WordPress.org"
  - url: https://www.wordfence.com/threat-intel/vulnerabilities/id/8010de75-785c-4a51-b521-330576081b42?source=cve
    title: "Simple Membership <= 4.9.0 - Authenticated (Contributor+) Privilege Escalation to Administrator via 'swpm_bulk_change_level_to' Parameter"
    publisher: "Wordfence"
---

A membership plugin used on about 40,000 WordPress sites had a flaw that let anyone on the internet sign up with powers they were never meant to have. Wordfence disclosed the flaw on 26 November 2026, and the plugin's maker fixed it the same week. Anyone running Simple Membership should update to version 4.9.1 and check for accounts they did not create.

![The Simple Membership registration form, where a visitor picks a membership level](registration-form.png "Image: Simple Membership")

## What happened

Simple Membership lets a site sell or give away memberships. Each level can carry a WordPress role: a free level might give the Subscriber role, while a paid level gives a member the Editor role, so they can publish and edit posts. The sign-up form carries a code that says which level the visitor is joining. That code is signed with a secret key created when the plugin is installed.

In versions up to and including 4.8.9, that secret was weak. It was made with a PHP function that builds its output from the time, not from a random source, so the number of possible secrets was small enough to work through. Worse, the form itself prints a fingerprint of the secret for any level, which gives an attacker something to test guesses against without touching the site's server. Once the secret was worked out, an attacker could sign any level code they wanted and register at that level, including a level that hands out the Editor role. Only the Administrator role was refused. Wordfence scored the flaw 9.1 out of 10 and logged it as CVE-2026-133951. The maker fixed it in version 4.9.0: the level code is now signed with a strong random secret and checked in a way that does not leak timing clues.

```chart
type: bar
title: How the two flaws score
unit: CVSS score out of 10
source: https://www.wordfence.com/threat-intel/vulnerabilities/wordpress-plugins/simple-membership/simple-membership-489-unauthenticated-privilege-escalation-to-editor-via-forged-swpm-level-hash
labels: [Main flaw, Second flaw]
series:
  - name: CVSS score
    values: [9.1, 7.5]
```

A second flaw in the same plugin, CVE-2026-135627, was disclosed the same day. It affects versions up to and including 4.9.0: a signed-in user with a low role, such as Contributor, could use a membership-level setting to give an account the Administrator role. Wordfence scored it 7.5 out of 10. It is fixed in version 4.9.1, released on 26 November 2026. That is why the advice is to update to 4.9.1, not just 4.9.0: 4.9.0 closes the first flaw but still carries the second.

## What this means for you

If you run a site with this plugin, visitors may have been able to make themselves editors. An editor can publish, edit and delete posts and pages, upload files and read private content. The risk is highest when a level on your site carries the Editor role, or any role above Subscriber, since that is the prize the first flaw hands out.

If you only visit sites that use the plugin, there is nothing for you to do directly. But an editor account on a site you trust could post or change content under that site's name, so the site owner still needs to act.

Neither flaw needs a password. The first needs no account at all. The second needs only a low-level account, such as Contributor, which many sites hand out freely to guest writers.

## What to do

1. In the WordPress dashboard, open Plugins, then Installed Plugins, and find Simple Membership. If the version is below 4.9.1, update it. Version 4.9.1 closes both flaws.
2. After updating, open Users, then All Users, and look for accounts you do not recognise, especially any with the Editor or Administrator role. Remove or demote any you cannot account for.
3. Open the plugin's membership levels and check that each level still carries the role you intended, and that no member sits at a level they did not pay for.
4. If you find an account you did not create, change its password, remove its access, and review recent posts and pages for changes you did not make.
5. If your site lets visitors register for free accounts, consider turning on email activation or manual approval for new accounts until you have finished checking.
