---
title: "Google Authenticator 5.2.2 crashes on iOS 27 and locks users out of 2FA"
summary: "Google Authenticator 5.2.2, released 30 November, crashes on launch on iOS 27, cutting off two-factor codes for iPhone owners. More than 300 users reported the fault within hours, with no fix yet."
date: 2026-12-01T03:05:00Z
section: tech
tags: [google-authenticator, ios, two-factor-authentication, apple]
layout: standard
accent: red
kicker: "App outage"
pointsTitle: "In short"
points:
  - "Version 5.2.2 crashes the moment it opens on iOS 27, while iOS 26 still works."
  - "Do not delete or reinstall the app: unsynced codes could be lost for good."
  - "Use backup codes, another device, or a different sign-in method until a fix ships."
affects:
  - { name: Google Authenticator, logo: google }
  - { name: Apple iOS, logo: apple }
image:
  file: "google-authenticator-iphone.jpg"
  alt: "An iPhone showing Google Authenticator with a list of two-factor codes"
  caption: "Image: BleepingComputer"
sources:
  - url: "https://www.bleepingcomputer.com/news/security/google-authenticator-app-crashes-on-ios-blocks-access-to-2fa-codes/"
    title: "New Google Authenticator update locks iOS 27 users out of accounts"
    publisher: "BleepingComputer"
  - url: "https://www.macrumors.com/2026/11/30/google-authenticator-crashing-ios-27/"
    title: "PSA: Don't Update Google Authenticator on iOS 27 Right Now"
    publisher: "MacRumors"
related: [security]
---

An update to Google Authenticator has left iPhone owners unable to reach the one-time codes that guard their accounts. Version 5.2.2, released on the App Store on 30 November, flashes its logo for a split second and then closes — every single time it is launched on iOS 27. With the app unable to open at all, the codes inside it are out of reach, and some people are locked out of bank accounts, work systems, and government services.

```markdown
```stats
items:
  - value: "5.2.2"
    label: "Broken version"
    note: "Released 30 November 2026"
  - value: "300+"
    label: "Reports in one thread"
    note: "Within hours of release"
  - value: "50"
    label: "Codes stuck for one user"
    note: "Stored only on the phone"
  - value: "iOS 27"
    label: "Affected release"
    note: "iOS 26 still works"
```
```

## What happened

BleepingComputer reproduced the fault directly: the updated app launched normally on an iPhone running iOS 26, then began crashing immediately once the same phone moved to iOS 27. Reports on Google's support forums describe the same failure across iPhone models on iOS 27.0, iOS 27.2, iOS 27.2.1, and the iOS 27.3 beta. Within hours, more than 300 people had reported the same problem in a single support thread.

The usual remedies do nothing. Restarting the phone, offloading and reinstalling the app, and launching it with no connection all end the same way — the app closes before showing a single code. One user who read through an iOS crash report suggested the update may clash with Apple's UIScene lifecycle requirements. Google has not confirmed a cause, and has not commented on the reports.

The damage is worst for people whose codes live only on the phone. One affected user reported about 50 unsynced codes that can no longer be opened or exported. People who sync their codes to a Google account have a better chance of reaching them from another device. So far there is no sign of the problem on iPads: devices running iPadOS 27 do not appear to be affected.

```markdown
```callout
tone: red
title: "Do not delete the app"
icon: warning
body: |
  Deleting Google Authenticator removes locally stored codes that cannot be recovered. Reinstalling does not fix the crash either, so the app should stay installed until Google ships a corrected build.
```
```

## What to do instead

```markdown
```steps
title: "Getting back into your accounts"
items:
  - title: "Hold off on the update"
    body: "If 5.2.2 is not installed yet, leave it alone for now. Turn off automatic App Store updates until a fixed build appears."
  - title: "Sign in another way"
    body: "Use previously saved backup codes, a second device that still opens the app, or a different verification method for each account."
  - title: "Keep the app installed"
    body: "Deleting it can wipe codes stored only on that phone. Wait for the hotfix, then check that every code is still there before changing anything."
```
```

Anyone who has not yet installed 5.2.2 should skip it until the issue is resolved. Google has been asked for comment, and the picture will change as soon as a fixed version reaches the App Store.

```markdown
```faq
items:
  - summary: "Does this affect iPads?"
    body: "No sign of it so far. iPads running iPadOS 27 do not appear to be affected, according to MacRumors."
  - summary: "Will reinstalling the app fix it?"
    body: "No. People who tried offloading and reinstalling still saw the crash, and deleting the app risks losing unsynced codes for good."
  - summary: "When will a fix arrive?"
    body: "Google has not said. The company has been asked for comment and has not responded yet."
```
```
