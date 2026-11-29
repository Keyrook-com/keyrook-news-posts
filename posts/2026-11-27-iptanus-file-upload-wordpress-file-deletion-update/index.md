---
title: "Iptanus File Upload flaw lets visitors delete site files — update to 5.3.2"
summary: "Iptanus File Upload 5.3.1 and earlier lets any visitor delete files on a WordPress site without logging in. Version 5.3.2, released 23 November, closes the flaw — update now."
date: 2026-11-27T00:19:00Z
section: patch-notes
tags: [wordpress, plugins]
points:
  - "Iptanus File Upload 5.3.1 and earlier lets a visitor delete files on the site without logging in."
  - "Deleting the site's configuration file can hand the whole site to an attacker."
  - "Version 5.3.2 fixes the flaw — update the plugin, or switch it off until you can."
cves:
  - id: CVE-2026-134173
    affects: "Iptanus File Upload, in WordPress"
    cvss: 9.1
affects:
  - { name: WordPress, logo: wordpress }
image:
  file: "main.png"
  alt: "Iptanus File Upload banner showing files moving from a laptop to a globe"
  caption: "Image: WordPress.org"
sources:
  - url: https://www.wordfence.com/threat-intel/vulnerabilities/id/dd126758-04c9-4c7e-8d26-8b11aa6110e7
    title: "Iptanus File Upload <= 5.3.1 - Unauthenticated Arbitrary File Deletion via 'wfu_ajax_action_handshake' and 'wfu_ajax_action_send_email_notification' AJAX Actions"
    publisher: "Wordfence"
  - url: https://wpsec.com/vuln/WPSEC-2026-3779/
    title: "Iptanus File Upload <= 5.3.1 - Unauthenticated Arbitrary File Deletion and File Overwrite via Option Item Name Injection"
    publisher: "WPSec"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-134173
    title: "CVE-2026-134173 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://wordpress.org/plugins/wp-file-upload/
    title: "Iptanus File Upload"
    publisher: "WordPress.org"
---

A flaw in the Iptanus File Upload plugin lets a visitor delete files on a WordPress site without logging in. The plugin's maker fixed it in version 5.3.2, released on 23 November 2026, and the flaw was publicly disclosed on 26 November. Anyone running version 5.3.1 or earlier should update now.

![Iptanus File Upload banner showing files moving from a laptop to a globe](main.png "Image: WordPress.org")

## What happened

Iptanus File Upload adds file upload forms to a WordPress site. About 10,000 sites run it, according to WordPress.org. In versions 5.3.1 and earlier, the plugin's upload handshake accepts a session identifier from any visitor, with almost no cleaning. A crafted identifier can plant forged records in the shared store where the plugin keeps each visitor's upload state — including a list of file paths and a consent flag.

When a form then sends an email notification, the plugin deletes the files named in those forged records. The attacker needs no account and no login: any visitor to a page with an upload form can do it. Wordfence, which assigned the flaw the reference CVE-2026-134173 and a severity score of 9.1 out of 10, published the record on 26 November 2026.

The deletion only happens when the plugin's personal data handling is switched on, the form sends email notifications, and the form is set not to keep user data and files. The same trick can also make an upload overwrite a file outside the upload folder, WPSec notes. The 5.3.2 update also closes a second flaw, in which a user with contributor-level access could run scripts in the browser of an administrator viewing the file details page.

## What this means for you

If your site runs Iptanus File Upload at 5.3.1 or earlier, a stranger can delete files on your server. The worst case is the site's configuration file, wp-config.php, which holds the database password. Deleting it returns WordPress to its setup screen, where an attacker can point the site at a database they control — in effect, taking the site over.

Sites that never switched on personal data handling, or whose forms do not send email notifications, were not exposed to the file deletion. Even so, the update is worth installing: it closes the file overwrite route as well as the second flaw, and it is a routine plugin update.

## What to do

![Three steps: check the plugin version, update to 5.3.2, then check wp-config.php](steps.webp "Check the version, update, then check the files.")

1. In the WordPress dashboard, open Plugins, then Installed Plugins, and find Iptanus File Upload. The version number sits under its name.
2. If the version is 5.3.1 or lower, update it to 5.3.2 or later. The update is on the [plugin's page on WordPress.org](https://wordpress.org/plugins/wp-file-upload/), and it also appears in the dashboard under Dashboard, then Updates.
3. If the update has to wait, deactivate the plugin — or delete it — until the update is done. A switched-off plugin cannot be reached by visitors.
4. After updating, check that wp-config.php is still there and that no files on the site look changed or missing. If the site shows the WordPress setup screen instead of its pages, restore from a backup and get help from whoever looks after the site.
