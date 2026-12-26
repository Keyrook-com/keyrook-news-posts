---
title: "Adminer login flaw lets visitors run server code: update to 6.3.4"
summary: "Adminer 6.3.4, released on 25 December 2026, fixes a critical flaw rated 9.8 that let a visitor with no account run code on the web server through the login page."
date: 2026-12-26T12:57:00Z
section: patch-notes
tags: [vulnerabilities, patch]
layout: standard
accent: red
kicker: "Patch Notes"
toc: true
points:
  - "Adminer 6.3.4 fixes a critical flaw, rated 9.8, that let a visitor without an account run code through the login page."
  - "Every release through 6.3.3 is affected; the attack needs the pdo_pgsql driver, which the official Docker image installs."
  - "The official Docker image still shipped 6.3.2 on 26 December, so pulling the latest tag did not yet deliver the fix."
  - "A strong password does not block the attack, because Adminer connects to the named database server before checking the login."
  - "No CVE number had been assigned when the advisory was published on 25 December; it is tracked as GHSA-ppcf-545x-q33p."
cves:
  - id: CVE-2021-21311
    affects: "Adminer"
affects:
  - name: "Adminer"
image:
  file: "adminer-login-page.webp"
  alt: "The Adminer login page, with fields for system, server, username, password and database"
  caption: "Image: Adminer"
sources:
  - url: https://github.com/vrana/adminer/security/advisories/GHSA-ppcf-545x-q33p
    title: "Anyone who can open the login page can run code on the server"
    publisher: "Adminer on GitHub"
  - url: https://thehackernews.com/2026/12/adminer-fixes-critical-pre-auth-rce.html
    title: "Adminer Fixes Critical Pre-Auth RCE Flaw, But Official Docker Image Still Ships Vulnerable Version"
    publisher: "The Hacker News"
  - url: https://hub.docker.com/_/adminer
    title: "Adminer official image"
    publisher: "Docker Hub"
related: [security]
---

Adminer, the single-file PHP tool many administrators drop onto a server to manage databases, released version 6.3.4 on 25 December 2026 to close a critical flaw in its login page. The maintainer rates the flaw 9.8 out of 10 and describes the result plainly: a visitor without an account can run code on the web server.

The trap is the update path. As of 26 December, the official Docker image still shipped the affected 6.3.2 release, with its tags last rebuilt on 21 December, before the fix existed. Pulling the latest image and recreating the container therefore did not patch anything. Anyone running Adminer should check the version actually deployed, not the tag name.

```stats
wide: true
caption: "The Adminer flaw disclosed on 25 December 2026"
items:
  - value: "9.8"
    label: "Severity rating from the maintainer"
    tone: red
  - value: "6.3.3"
    label: "Last affected release, and every earlier one"
    tone: yellow
  - value: "6.3.4"
    label: "First fixed release, out 25 December"
    tone: green
  - value: "6.3.2"
    label: "Version in the official Docker image on 26 December"
    note: "Tags last rebuilt 21 December"
    tone: red
```

## Why the password does not protect the login page

Adminer opens a connection to the database server named in the request before it checks any login, and the password is verified only afterwards. The flaw sits in that early connection, in the PDO PostgreSQL driver: the database name supplied by the visitor was placed into a connection string without rejecting a NUL byte, the character that marks the end of a text string. PHP cut the string at that byte, a closing quote was lost, and the visitor's user name was then read as connection options instead. One option can make OpenSSL load a file as a program library, and the visitor supplies that file in the same request.

Version 6.3.1 had added a NUL check to the plain pgsql driver, but the PDO variant never received it, and a request parameter lets a visitor choose the PDO path where both drivers are installed. The 6.3.4 fix refuses a NUL byte in the shared PDO code, which the advisory says covers every PDO driver.

Four things must line up for the published attack to work. The PHP runtime needs the pdo_pgsql driver, outbound connections from the web server must reach a machine the attacker runs, the temporary directory must not block program execution, and OpenSSL must be a 3.x build with engine support. Both official 6.x Docker builds ship that driver, and a team that only ever manages MySQL through Adminer may still have the PostgreSQL driver sitting unused in its PHP runtime. The advisory reports the attack demonstrated against the 6.3.3, 6.3.2, 5.4.2 and 5.0.6 images, and on Debian 13 under both Apache and nginx with PHP-FPM. Code run this way runs as the web server account rather than root; in the Docker image that account owns the web directory, so an attacker could alter Adminer itself and collect database logins typed into it. No escape to the Docker host has been demonstrated.

No attacks on real installations had been publicly reported by 25 December, but the advisory includes a working proof of concept, which usually shortens the gap between disclosure and scanning. The flaw had no CVE number when the advisory was published; it is tracked as GHSA-ppcf-545x-q33p and was reported by a researcher credited as thecasual. The same 6.3.4 release separately fixes GHSA-g58q-jvwr-x3pg, where importing a MySQL or MariaDB dump could run text stored in a table row as the importing administrator's own SQL.

```callout
tone: yellow
title: "The login-ip plugin does not stop this"
icon: warning
body: |
  Restricting Adminer to trusted addresses with its own login-ip plugin was tested by the maintainer and the code still ran, because the connection happens before the login check. Put HTTP authentication or a VPN in front of Adminer, or block requests carrying %00 in the query string, until 6.3.4 is in place.
```

## What to do now

```steps
title: "Patch Adminer and check for earlier access"
items:
  - title: "Replace every Adminer file with 6.3.4"
    body: "Download the fixed release from adminer.org and replace the deployed PHP file. Hunt for old copies under other filenames, in forgotten directories, or bundled by hosting panels and one-click installers."
  - title: "Docker users: verify the version inside the container"
    body: "Do not trust the tag. Until a fixed image is published, mount the 6.3.4 file over the bundled one and recreate the container, or take the service off public networks entirely."
  - title: "Restrict the login page until patched"
    body: "Limit who can reach Adminer at the network or web server level, with HTTP authentication or a VPN. A strong database password is not a barrier here."
  - title: "Search the access logs"
    body: "Look for requests where the db parameter carries %00 together with sslkey in the username. That pattern is the signature the advisory gives for an attempt."
  - title: "Treat patching as a first step"
    body: "Where a login page was exposed, compare deployed files with known-good copies and change database logins that may have been typed into a tampered installation."
```

The 5.x line sits inside the affected range and the project listed no fixed 5.x release on 25 December, so older installations should move to 6.3.4 or be removed rather than wait. Adminer is also easy to forget: a single PHP file copied onto a server years ago, outside any package manager, receives no automatic update and announces nothing. That is precisely the kind of installation a public proof of concept finds first.

## Why this one matters

Adminer flaws have been used before. An earlier server-side request forgery in the tool, CVE-2021-21311, sits in the CISA Known Exploited Vulnerabilities catalog, and this year alone brought other flaws that fire before the login check. A database manager reachable from the internet, running with the web server's rights and holding the keys to every database behind it, is a high-value target even when its own login is strong.

The practical order is simple: find every copy, replace it with 6.3.4, check the logs for the %00 and sslkey pattern, and keep the login page off the public internet where possible. For Docker users, the extra step is the whole point of this alert: confirm the fix is inside the running container, because on 26 December the official image had not caught up.
