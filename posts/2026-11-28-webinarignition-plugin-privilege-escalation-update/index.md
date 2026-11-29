---
title: "Update WebinarIgnition now: a flaw lets anyone become a WordPress admin"
summary: "WebinarIgnition 4.28.1 and earlier lets a visitor with no account take over a WordPress site as an administrator. The flaw, CVE-2026-135933, scores 9.8 out of 10, and the fix is version 4.28.10 or later."
date: 2026-11-28T00:05:00Z
section: patch-notes
tags: ["wordpress", "webinarignition", "plugins"]
points:
  - "WebinarIgnition 4.28.1 and earlier lets a visitor with no account become a site administrator."
  - "The flaw scores 9.8 out of 10, and the fix is in version 4.28.10 or later."
  - "Update the plugin, then check the admin list for accounts you did not create."
cves:
  - id: CVE-2026-135933
    affects: "WebinarIgnition, WordPress webinar plugin"
    cvss: 9.8
affects:
  - name: "WebinarIgnition"
  - name: "WordPress"
    logo: "wordpress"
image:
  file: "webinarignition-banner.png"
  alt: "The WebinarIgnition webinar room, with chat, polls, booking and checkout panels"
  caption: "Image: WordPress.org"
sources:
  - url: "https://patchstack.com/database/wordpress/plugin/webinar-ignition/vulnerability/wordpress-webinarignition-plugin-4-28-1-privilege-escalation-vulnerability?_s_id=cve"
    title: "Privilege Escalation in WordPress WebinarIgnition Plugin"
    publisher: "Patchstack"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-135933"
    title: "CVE-2026-135933 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: "https://wordpress.org/plugins/webinar-ignition/"
    title: "WebinarIgnition – AI & MCP Webinar Builder on Your WordPress: Live, Automated & Evergreen, WooCommerce Upsells Inside"
    publisher: "WordPress.org"
---

If your WordPress site runs webinars with WebinarIgnition, update the plugin now. Versions 4.28.1 and earlier carry a flaw that lets a visitor with no account at all become an administrator, with full control of the site. The fix is in version 4.28.10, and the current release on WordPress.org is 4.29.4.

![The WebinarIgnition webinar room, with chat, polls, booking and checkout panels](webinarignition-banner.png "Image: WordPress.org")

## What happened

Patchstack published details of the flaw on 25 November 2026, and the US National Vulnerability Database published its record, CVE-2026-135933, on 27 November. The flaw is an incorrect privilege assignment, listed as CWE-266: the plugin hands administrator rights to someone who should never have them. An attacker needs no account, no password and no click from a visitor — the attack works over the network, which is why it scores 9.8 out of 10 on the CVSS scale. The researcher who reported it, credited as iml1s, sent the report to Patchstack on 17 November.

Patchstack rates the flaw high priority and warns that flaws of this kind get used in campaigns that hit thousands of sites at once, whatever their size or traffic. The plugin's install base is small — WordPress.org counts 80 or more active installations — but every one of those sites is exposed until it updates.

## What this means for you

An administrator account on WordPress can change anything: install plugins, edit the theme, create users, read private content and lock the real owner out. With this flaw, that level of access is open to anyone who can reach the site, with no login needed. If your site runs webinars with this plugin, or you inherited a site that has it installed, check the version now. Flaws that need no login and no click from a visitor are the kind that get scanned for across the whole web once the details are public.

## What to do

1. Update WebinarIgnition to version 4.28.10 or later — the current release is 4.29.4. In the WordPress dashboard, go to Dashboard, then Updates, and apply the plugin update. You can check the latest release on [the plugin's page on WordPress.org](https://wordpress.org/plugins/webinar-ignition/).
2. Check the users on the site: in the dashboard, open Users, then All Users, and look for administrator accounts you did not create. Remove any you do not recognise.
3. If you find an account you did not create, treat the site as compromised: remove the account, reset the passwords of every administrator, and look for new plugins, changed content or unfamiliar files. If you are not sure what changed, ask your host or a developer to review the site.
4. If you cannot update right away, deactivate the plugin until you can — a switched-off plugin cannot be used this way.
