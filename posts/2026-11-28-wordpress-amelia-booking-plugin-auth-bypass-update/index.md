---
title: "Update Amelia now: a WordPress booking flaw lets attackers log in as an admin"
summary: "Patchstack disclosed a 9.1-rated flaw in the Amelia booking plugin on 25 November 2026: anyone can pose as another user, including an administrator, on sites running version 2.4.14 or older. Update to 2.4.15."
date: 2026-11-28T00:00:00Z
section: "patch-notes"
tags: ["wordpress", "plugins"]
points:
  - "Amelia 2.4.14 and older let a stranger log in as another user, including an administrator."
  - "No password or account is needed, and the flaw scores 9.1 out of 10."
  - "Update the plugin to 2.4.15, then check for administrator accounts you do not recognise."
cves:
  - id: "CVE-2026-135930"
    affects: "Amelia, WordPress booking plugin"
    cvss: 9.1
affects:
  - name: "Amelia"
image:
  file: "amelia-banner.png"
  alt: "Amelia's banner: enterprise-level booking plugin manager for your business"
  caption: "Image: WordPress.org"
sources:
  - url: "https://patchstack.com/database/wordpress/plugin/ameliabooking/vulnerability/wordpress-amelia-plugin-2-4-14-bypass-vulnerability-vulnerability?_s_id=cve"
    title: "Bypass Vulnerability in WordPress Amelia Plugin"
    publisher: "Patchstack"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-135930"
    title: "CVE-2026-135930 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: "https://wordpress.org/plugins/ameliabooking/"
    title: "Booking for Appointments and Events Calendar – Amelia"
    publisher: "WordPress.org"
related: ["security"]
---

If your WordPress site takes bookings with Amelia, update the plugin today. A flaw in version 2.4.14 and older lets a stranger on the internet present themselves as one of your users — including an administrator — without a password, an account, or any click from you. Patchstack published its entry on the flaw on 25 November 2026, and the national vulnerability database published the record for CVE-2026-135930 on 27 November. The fix, version 2.4.15, is already available.

![Amelia's banner: enterprise-level booking plugin manager for your business](amelia-banner.png "Amelia's booking plugin. Image: WordPress.org")

## What happened

Amelia is a WordPress plugin that handles appointment and event bookings: the calendar, the booking form, and the customer list for salons, clinics, gyms, and other businesses that take appointments online. WordPress.org lists more than 90,000 active installations.

The flaw is an authentication bypass by spoofing. The plugin can be talked into accepting a false identity, so a visitor with no login at all can act as another user on the site. That includes an administrator account, which can change settings, read customer records, and add new users. The flaw scores 9.1 out of 10, the highest band, because it works over the network, needs no login, and needs no action from anyone on the site.

Patchstack, which assigned the CVE record, says flaws of this kind are the ones picked up in automated campaigns that probe thousands of sites at once. There is no public report of this flaw being used in attacks yet, but every version up to and including 2.4.14 is affected, and the fix is version 2.4.15.

## What this means for you

If you run a site with Amelia, the risk is direct: an attacker who takes over an administrator account can read the names, email addresses, and phone numbers of your customers, change or cancel bookings, and create new administrator accounts to keep access after you update. If you only book appointments on someone else's site, there is nothing for you to change — the site owner has to update — but your booking details sit on a site that could be opened up this way.

![Amelia's calendar page, where appointments and events are managed](amelia-calendar.png "Amelia's calendar page. Image: WordPress.org")

To tell whether you are affected, open your WordPress dashboard, go to Plugins, and look at the version number beside Amelia. Version 2.4.14 or lower means the flaw is there; 2.4.15 or higher means it is closed.

## What to do

1. Update Amelia to version 2.4.15 or later. In your WordPress dashboard, go to Dashboard, then Updates, and update the plugin — or get it from the [plugin page on WordPress.org](https://wordpress.org/plugins/ameliabooking/).
2. After the update, go to Users and look through the administrator accounts. Remove any you do not recognise, and reset the passwords of the real administrators if anything looks off.
3. Skim your recent bookings and settings for changes you did not make: new services, changed prices, cancelled appointments.
4. If you cannot update right away, ask your hosting provider or web developer to do it for you, and consider switching the plugin off until it is updated.
5. If you find an administrator account you did not create, remove it before anything else, then update, then check the rest of the site.
