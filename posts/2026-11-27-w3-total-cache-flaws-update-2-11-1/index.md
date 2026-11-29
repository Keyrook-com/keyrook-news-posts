---
title: "Update W3 Total Cache to 2.11.1 to close four security flaws"
summary: "Wordfence disclosed four flaws in W3 Total Cache on 27 November 2026, the worst rated 8.1 out of 10. Version 2.11.1 fixes all four — update from your WordPress dashboard."
date: 2026-11-27T12:00:00Z
section: patch-notes
tags: [wordpress, plugins]
points:
  - "Four flaws in W3 Total Cache were disclosed on 27 November 2026, and every version up to 2.11.0 is affected."
  - "The worst flaw, rated 8.1 out of 10, lets a logged-in author delete any file in a site's media library."
  - "Version 2.11.1 fixes all four flaws — update from your WordPress dashboard, then check for stray admin accounts and missing media."
cves:
  - id: CVE-2026-135616
    affects: "W3 Total Cache for WordPress"
    cvss: 7.5
  - id: CVE-2026-119071
    affects: "W3 Total Cache for WordPress"
    cvss: 8.1
  - id: CVE-2026-119072
    affects: "W3 Total Cache for WordPress"
    cvss: 5.3
  - id: CVE-2026-130318
    affects: "W3 Total Cache for WordPress"
    cvss: 5.4
affects:
  - name: "W3 Total Cache"
  - name: "WordPress"
    logo: "wordpress"
image:
  file: "header.jpg"
  alt: "The W3 Total Cache plugin banner"
  caption: "Image: W3 Total Cache"
sources:
  - url: https://www.wordfence.com/threat-intel/vulnerabilities/id/d4bc7341-14cd-45ec-ac20-0c142a1dbf3b
    title: "W3 Total Cache <= 2.11.0 - Authenticated (Subscriber+) PHP Object Injection to Remote Code Execution via Memcached Object Cache Key Collision"
    publisher: "Wordfence Threat Intelligence"
  - url: https://www.wordfence.com/threat-intel/vulnerabilities/id/abf0adac-e8d7-4438-b9d5-aa3f83e17a29
    title: "W3 Total Cache <= 2.11.0 - Authenticated (Author+) File Deletion via 'w3tc_imageservice' Post Meta"
    publisher: "Wordfence Threat Intelligence"
  - url: https://www.wordfence.com/threat-intel/vulnerabilities/id/5f299f61-5647-4940-9102-967aa4ce83fc
    title: "W3 Total Cache <= 2.11.0 - Unauthenticated Sensitive Information Exposure Through Cache via Page Cache of Password-Reset Screen"
    publisher: "Wordfence Threat Intelligence"
  - url: https://www.wordfence.com/threat-intel/vulnerabilities/id/6fc81b51-4bda-4267-82c9-2c767cbe39b7
    title: "W3 Total Cache <= 2.11.0 - Unauthenticated Stored Cross-Site Scripting via Comment Content"
    publisher: "Wordfence Threat Intelligence"
  - url: https://wordpress.org/plugins/w3-total-cache/
    title: "W3 Total Cache"
    publisher: "WordPress.org"
related: [security]
---

Four security flaws in W3 Total Cache, a WordPress caching plugin running on more than 800,000 sites, were disclosed on 27 November 2026. The worst lets a logged-in author delete any file in a site's media library. Another lets a low-level subscriber account climb to full control of a site. Version 2.11.1, released the same day, fixes all four.

![The W3 Total Cache plugin banner](header.jpg "Image: W3 Total Cache")

## What happened

Wordfence, the security firm that assigned the CVE numbers, published details of all four flaws on 27 November. Every version up to and including 2.11.0 is affected. None of the four appears in CISA's list of flaws known to be used in attacks.

The most dangerous flaw is an unauthorised file deletion bug, rated 8.1 out of 10 (CVE-2026-119071). The plugin's image optimisation tool has a step that undoes its work, and that step trusts a value an author-level user can set, without checking whether the file belongs to them or whether they are allowed to delete it. A logged-in author can therefore permanently delete any attachment in the media library, including files owned by other users, along with the files stored on disk.

The second flaw is a PHP object injection bug, rated 7.5 (CVE-2026-135616). It affects sites that use the plugin's object cache with Memcached and have its Minify feature switched on. A logged-in subscriber can send a request whose Host header is cut short, so that two different cache entries end up sharing one key, and slip a crafted object into the cache. The same trick first lifts the subscriber account to administrator, and a code library bundled with the plugin then lets the attacker write files and run code on the server.

The third flaw, rated 5.3 (CVE-2026-119072), leaks a live password-reset key. It only bites when page caching is set to store pages that carry query strings, using the Disk: Basic, Memcached, Redis or APC engines. In that setup, a cached copy of the password-reset page can hand a stranger the reset key embedded in it, which opens the way to taking over the administrator's account. The administrator has to open a crafted link while a password reset is under way.

The fourth flaw, rated 5.4 (CVE-2026-130318), is stored cross-site scripting. With the plugin's CDN feature switched on, a comment left on a page can carry a script that runs in the browser of everyone who later opens that page.

```chart
type: bar
title: How severe are the four flaws
unit: CVSS score
source: https://www.wordfence.com/threat-intel/vulnerabilities/id/d4bc7341-14cd-45ec-ac20-0c142a1dbf3b
labels: ["Object inject", "File deletion", "Reset key leak", "Stored XSS"]
series:
  - name: "CVSS score"
    values: [7.5, 8.1, 5.3, 5.4]
```

## What this means for you

If you run a WordPress site with W3 Total Cache installed, update it. The plugin is common — many site owners install it once and forget it — so check whether it is on your site even if you did not set it up yourself. You can see the version under Plugins in the WordPress dashboard.

The file deletion flaw is the one to worry about most. Any account with Author access or above, such as a guest blogger or a contributor you invited, could wipe the media library, and deleted files do not come back on their own. The object injection flaw needs a narrower setup, but where that setup is in place it can hand over the whole site. The password-reset flaw needs an even narrower setup and a victim who clicks a crafted link at the wrong moment, so it is less likely to bite — but the prize, an administrator account, makes it worth closing.

Visitors to a site that runs the plugin do not need to do anything. The risk sits with the people who run the site.

## What to do

1. In the WordPress dashboard, go to Dashboard → Updates, tick W3 Total Cache, and update to 2.11.1. Afterwards, check under Plugins that the version reads 2.11.1. You can also confirm the current version on [the plugin page](https://wordpress.org/plugins/w3-total-cache/).
2. Look for accounts you do not recognise: go to Users → All Users and check every administrator account. Remove any you cannot account for, and reset the passwords of the rest.
3. Check the media library for missing files: go to Media → Library and look for gaps. If images or files have vanished, restore them from a backup.
4. If page caching with query-string caching was switched on, reset the passwords of administrator accounts as a precaution, and use the Log Out Everywhere Else option on each administrator's profile page to end any sessions that are still open.
5. If you cannot update straight away, hold off on handing out new Author accounts, and consider switching off the Memcached object cache and the CDN feature until the update is applied. Both narrow the openings, but neither replaces the update.
