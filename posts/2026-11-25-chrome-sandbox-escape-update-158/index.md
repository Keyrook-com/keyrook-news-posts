---
title: "Chrome fixes critical sandbox escape — update to 158.0.8127.88 and restart now"
summary: "Google has fixed a critical sandbox escape in Chrome, CVE-2026-134401, that could let a crafted web page run code outside the browser's sandbox. The fix is in Chrome 158.0.8127.88 — update and restart to apply it."
date: "2026-11-25T01:30:00Z"
updated: "2026-11-25T01:35:00Z"
section: "patch-notes"
tags: ["chrome", "google", "browser", "sandbox-escape", "cve-2026-134401", "update", "security-patch"]
points:
  - "One fix, rated Critical: CVE-2026-134401 lets a crafted web page run code outside Chrome's sandbox."
  - "The fix is in Chrome 158.0.8127.88 and higher, published on 23 November 2026."
  - "Updating alone is not enough — you must restart the browser for the fix to take effect."
cves:
  - { id: "CVE-2026-134401", affects: "Google Chrome" }
affects:
  - { name: "Google Chrome", logo: "googlechrome" }
image:
  file: "main.png"
  alt: "Diagram of the Chrome sandbox escape and the update that fixes it"
  caption: "Chrome's sandbox escape, and the update that fixes it."
sources:
  - { title: "Stable Channel Update for Desktop", publisher: "Google Chrome Releases", url: "https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_01734282054.html" }
  - { title: "Chrome Sandbox Escape CVE-2026-134401", publisher: "SecurityOnline", url: "https://securityonline.info/chrome-sandbox-escape-cve-2026-134401/" }
---

Google has published one more fix for Chrome, and it is the kind that should not wait. On Monday 23 November, the company released Chrome 158.0.8127.88 with a single security fix, rated Critical: a sandbox escape that could let a booby-trapped web page run code outside the browser's containment. The update takes a minute to install. Restarting the browser afterwards is what actually applies it.

## What happened

The flaw is tracked as CVE-2026-134401. It is bad input handling in Variations, Chrome's system for trying out changes with small groups of users before rolling them out widely. The issue was reported to Google on 28 August 2026 and is listed as Chromium issue 554051967. The underlying weakness is classified as CWE-20, improper input validation.

In practice, the bug means a remote attacker could build a web page that, when visited, runs their own code outside the sandbox — the layer that is supposed to keep what happens in a tab sealed off from the rest of the computer. Google rates the flaw Critical, and vulnerability trackers list it at 9.6 out of 10. Google has said nothing about the flaw being used in real attacks, and no exploitation has been reported.

The fixed builds are 158.0.8127.88 and 158.0.8127.89 for Windows and Mac, 158.0.8127.88 for Linux, and 158.0.8127.92 for Android. The Extended Stable channel, used by organisations that update more slowly, is fixed in 156.0.8078.114.

This comes a week after Chrome 158 reached stable on 17 November with fixes for 204 flaws. This is one more Critical fix on top of that release.

![The Google Chrome logo](google-chrome-sandbox-escape.webp "Image: SecurityOnline")

## What this means for you

The sandbox is the wall between a web page and your computer. A normal bug in a page can, at worst, misbehave inside its own tab. A sandbox escape breaks through that wall, so code from a page can run with the browser's own reach instead. That is why Google gave this a Critical rating even though it needs you to visit a crafted page first.

For most people, the risk is an ordinary-looking link — in a message, a search result, or an ad — that leads to a page built to trigger the flaw. There is no sign anyone is doing that yet, but the fix is already out, so there is no reason to stay on the old build.

If you use Chrome at work, your organisation's Extended Stable build has its own fix, so the same advice applies: update, then restart.

## What to do

1. **Open Chrome's update page.** Click the three-dot menu, then Help, then About Google Chrome. Chrome will check for the update and download it.
2. **Restart the browser.** Click Relaunch when it appears. The fix does not protect you until Chrome restarts, so do not leave this step for later.
3. **Check the version.** Go back to About Google Chrome and confirm the version reads 158.0.8127.88 or higher. On Windows and Mac, 158.0.8127.89 is also fine.
4. **On Linux, use your package manager.** If Chrome came from your distribution's packages, update it there and restart the browser afterwards.
5. **On Android, update from the app store.** Make sure Chrome is on 158.0.8127.92 or higher.

![A spoken summary of what to do](summary.mp3)
