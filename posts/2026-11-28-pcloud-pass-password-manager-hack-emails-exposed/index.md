---
title: "pCloud Pass hacked: check your password manager for a strange new device"
summary: "pCloud confirmed on 27 November that its Pass password manager was hacked overnight, exposing a small number of user email addresses. Check your account for an unfamiliar device called \"pd\" and change your master password."
date: 2026-11-28T00:00:00Z
section: "breach-watch"
tags: ["password-managers", "pcloud", "breach"]
points:
  - "pCloud confirmed on 27 November that its Pass password manager was hit by a cyberattack overnight."
  - "A small number of user email addresses were exposed, and login attempts followed."
  - "Users got alerts about a device called \"pd\" connecting from Luxembourg, even with two-factor authentication on."
  - "Check your connected devices, sign out anything unfamiliar, and change your master password."
affects:
  - name: "pCloud Pass"
sources:
  - url: "https://www.bleepingcomputer.com/news/security/pcloud-confirms-password-manager-hack-after-suspicious-login-alerts/"
    title: "pCloud confirms password manager hack after suspicious login alerts"
    publisher: "BleepingComputer"
image:
  file: "pcloud-pass.jpg"
  alt: "The pCloud logo on a dark blue background"
  caption: "Image: BleepingComputer"
---

pCloud has confirmed that its password manager, pCloud Pass, was hit by a cyberattack overnight on 26–27 November 2026. A small number of Pass user email addresses were exposed, and login attempts were made against those accounts. If you use pCloud Pass, open it now and check the list of devices connected to your account.

![The pCloud logo on a dark blue background](pcloud-pass.jpg "Image: BleepingComputer")

## What happened

The first sign of trouble reached users by email. Customers around the world began receiving notifications warning that a new device had connected to their pCloud Pass account. The device was named "pd", and it appeared to connect from an address in Luxembourg that users traced to pCloud's own servers.

The alerts were strange in several ways. Several people received them even though two-factor authentication was switched on. When some checked their accounts, no unfamiliar device was listed at all. Others got the same warning despite never having used the password manager: one notification went to an email address tied to a storage account the owner had asked to be deleted almost a year earlier. A copy of one alert, sent at 05:05 UTC on 27 November, shows the device "pd" connecting from 45.131.244.7 in Luxembourg.

![A pCloud alert email in German warning that a new device called pd connected from Luxembourg at 05:05 UTC on 27 November 2026](alert-email.jpg "Image: BleepingComputer")

There was another odd detail. The "Open settings" button in the alert emails pointed to passqa1.pcloud.com, which looks like an internal testing environment rather than the password manager's normal website. BleepingComputer confirmed the link in a copy of a notification shared with it.

pCloud then confirmed the attack in a statement:

> "A cyberattack targeting pCloud Pass occurred, which was promptly contained by the pCloud team."

The company said the attack was limited to its password manager and that its cloud storage service was not affected. It said the passwords and notes stored in Pass were not compromised, because that data is encrypted on customers' own devices and can only be opened with their master passwords.

What pCloud has not said matters just as much. It has not said whether any encrypted password vaults were accessed or taken, how many accounts are affected, or how the attackers got in. That gap matters because an encrypted vault in the wrong hands can be attacked offline, away from the service's login limits and two-factor checks. That is what happened in the 2022 LastPass breach, where stolen vault backups were later linked to cryptocurrency thefts after weak or reused master passwords were cracked.

This is the third password-manager incident reported in November. Earlier in the month, mSecure warned its customers to change stored passwords and reset two-factor authentication after an encrypted customer database was reportedly stolen. On Wednesday 25 November, 1Password disclosed a breach of its own, although it said customer vaults and the keys protecting them were not compromised.

## What this means for you

If you use pCloud Pass, treat the alert as real: pCloud says its own system sent a notification to every exposed address. An exposed email address on its own is a small loss, but it is the starting point for phishing — expect messages that pretend to be pCloud and try to get your master password or recovery words.

The good news, as far as pCloud has described it, is that your stored passwords and notes were not compromised, and your pCloud storage files were not touched. The open question is the vaults themselves: until pCloud says plainly whether encrypted vaults were accessed, changing your master password is the safe move. A fresh master password means any copy of your vault taken in this attack would be locked with a key the attackers never had.

If you never used pCloud Pass but still got the alert, do not ignore it. One person received it at an address linked to a storage account they had asked to be deleted almost a year ago, which suggests the exposed addresses may reach beyond active Pass users.

## What to do

1. Open [pCloud Pass](https://pass.pcloud.com/) and look at the devices connected to your account. Sign out anything you do not recognise, especially a device called "pd".
2. Change your master password. Choose a long one you use nowhere else, and do not reuse it for any other account.
3. Check that two-factor authentication is still switched on for your pCloud account, and that your recovery options are up to date.
4. Treat any email, phone call or chat message asking for your master password or recovery words as phishing. pCloud says it never asks for those by email, phone or chat.
5. If you got the alert at an address tied to an old or deleted pCloud account, check that account too, and change its password if it still exists.
