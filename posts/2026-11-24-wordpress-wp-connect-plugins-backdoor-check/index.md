---
title: "Six WordPress plugins carried a backdoor — check your site"
summary: "On 22 November, six WordPress plugins from WP connect were secretly given a backdoor that could take over a website. WordPress.org blocked the bad updates before they reached any site. Check your plugins and remove any backdoored version."
date: 2026-11-24T09:30:00Z
updated: 2026-11-24T09:35:00Z
section: threat-brief
tags: [wordpress, plugins, malware]
points:
  - "Six WP connect plugins were given a backdoor on 22 November 2026."
  - "The backdoor could run any code on a site and copy its users' password hashes."
  - "WordPress.org blocked the bad updates before they reached any site; no live site is known to be hit."
cves:
  - { id: CVE-2026-135202, affects: "WP connect plugins" }
affects:
  - { name: "WP connect plugins" }
image:
  file: "main.png"
  alt: "Diagram of the WP connect plugin backdoor and how it was stopped"
  caption: "The backdoor and how WordPress.org stopped it."
sources:
  - { title: "WP connect Plugins (Various Versions - Unauthenticated Remote Code Execution via Backdoored Software", publisher: "Wordfence", url: "https://www.wordfence.com/threat-intel/vulnerabilities/detail/wp-connect-plugins-various-versions-unauthenticated-remote-code-execution-via-backdoored-software" }
  - { title: "Hackers Plant Backdoors in 6 WordPress Plugins to Steal Passwords and Take Over Websites", publisher: "Cyber Security News", url: "https://cybersecuritynews.com/backdoors-in-6-wordpress-plugins/" }
---

On 22 November, someone slipped a backdoor into six WordPress plugins. WordPress.org caught the bad updates before they reached any website, so no live site is known to have been hit. If you run a WordPress site, check your plugins now — and if you use one of the six, you will need a replacement.

## What happened

WP connect makes plugins that sync WordPress with other services: Airtable, Notion, WooCommerce and Gravity Forms. On the afternoon of 22 November, new releases of six of its plugins were pushed to WordPress.org, all from the developer's own account. WP connect has said its account was compromised, though it is not clear how the attackers got in.

Each of the nine new releases added a single file, includes/airwp-online.php, which the plugin then loaded on every single request. The file sends the site's address and the versions of its software to a server run by the attacker, then runs whatever code that server sends back. It can also take queued orders: run shell commands, read, change or delete files, look through database tables, copy the site's user list including password hashes, plant a hidden shell in the uploads folder, and keep running code every hour. With that, whoever ran the server could take full control of a site.

Wordfence, the security company that disclosed the incident on 23 November, spotted suspicious changes in two of the plugins within a minute of each other and traced the same module to the other four. Wordfence tracks the incident as CVE-2026-135202, with a severity score of 9.8 out of 10. WordPress.org's own safeguards — a waiting period before new releases go out, and an automated code reviewer — flagged and blocked the code, so the bad versions were never sent out through the update system. All six plugins were closed on WordPress.org the same evening.

There is no patched version, because the code was added on purpose rather than by mistake. The six plugins together had more than 3,600 active installations, and the version before each backdoored release is clean.

The six plugins and the backdoored versions are:

- Air WP Sync – Airtable to WordPress, versions 2.9.1 to 2.9.4
- WP Sync for Notion – Notion to WordPress, version 1.7.4
- Add-on Brevo for Gravity Forms, version 2.6.3
- Add-On for Contact Form 7 to Airtable, version 2.5.4
- Add-On for Contact Form 7 to Notion, version 1.6.4
- Orders Sync to Airtable for WooCommerce, version 1.0.2

## What this means for you

If your site updates plugins automatically, the bad version should never have arrived: WordPress.org stopped it first. The risk is only if you installed one of these versions by hand, from a download somewhere else, or if a copy is already sitting on your server.

The bigger problem is what happens next. The six plugins are closed on WordPress.org, so they will not receive updates, fixes or support again. If you rely on one of them to sync your shop, your forms or your notes, you need a replacement.

And if a site did get the backdoor, removing the plugin alone would not be enough. The backdoor could copy password hashes and plant a hidden shell, so a hit site would need a full malware cleanup and new passwords, not just a delete.

## What to do

1. **Check your plugins.** In your WordPress dashboard, open Plugins and look for the six WP connect names above. Note the version number of each one.
2. **Remove any backdoored version.** If a plugin's version matches the list, delete it right away. Deactivating it is not enough.
3. **Run a full malware scan.** Use your security plugin's full scan, and look for the file includes/airwp-online.php inside any plugin folder, and for any traffic to tascredit-pay.com.
4. **Change passwords.** Change your WordPress admin password, and any password you reused elsewhere. Also check your site's user list for admin accounts you do not recognise.
5. **Find a replacement.** The six plugins are closed and will not be updated again, so switch to another plugin that does the same job.

![Four steps to check your WordPress site](steps.png)

![A spoken summary of what to do](summary.mp3)
