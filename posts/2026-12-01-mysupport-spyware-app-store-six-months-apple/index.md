---
title: "MySupport spyware hid in Apple's App Store for six months"
summary: "Italian researchers found spyware inside 'MySupport', an App Store app live from April to 7 October 2026 with fewer than 5,000 downloads. Delete it and update to iOS 26.6.2 or later."
date: 2026-12-01T03:00:00Z
section: threat-brief
tags: [apple, app-store, spyware, ios, whatsapp]
layout: standard
accent: red
kicker: "App Store spyware"
pointsTitle: "In short"
points:
  - "MySupport posed as a network and call-quality test app for Italian iPhone users."
  - "Its spying tools stayed off until a target entered a 'Pro' redeem code."
  - "Apple removed the app on 7 October 2026 after researchers reported it."
  - "Anyone who installed it should delete it and update to iOS 26.6.2 or later."
affects:
  - { name: Apple iPhone, logo: apple }
  - { name: Apple App Store, logo: appstore }
  - { name: WhatsApp, logo: whatsapp }
image:
  file: "mysupport-app-store.webp"
  alt: "The MySupport listing on the Italian App Store, showing its network-test screens"
  caption: "Image: Osservatorio Nessuno"
sources:
  - url: https://osservatorionessuno.org/blog/2026/11/ultramob-android-and-ios-spyware-framework/
    title: "UltraMob: Android and iOS Spyware framework"
    publisher: "Osservatorio Nessuno"
  - url: https://www.macrumors.com/2026/11/30/app-store-spyware-issue/
    title: "Spyware Disguised as Network Test App Hid in App Store for Months"
    publisher: "MacRumors"
  - url: https://9to5mac.com/2026/11/30/report-researchers-uncover-spyware-disguised-as-a-diagnostics-app-on-the-app-store/
    title: "Researchers uncover spyware disguised as a diagnostics app on the App Store"
    publisher: "9to5Mac"
  - url: https://www.engadget.com/2331602/a-government-spyware-app-was-reportedly-on-the-app-store-for-six-months/
    title: "A spyware app was reportedly on the App Store for six months"
    publisher: "Engadget"
---

A spyware app sat in Apple's App Store for six months, dressed up as a helper for checking mobile signal and call quality. Italian digital-rights researchers at Osservatorio Nessuno found the app, called MySupport, and traced it to Robco, an Italian surveillance vendor that sells to government clients. The researchers named the spyware hidden inside it UltraMob.

MySupport looked harmless enough to pass review. It promised to map nearby cell towers, measure connection speed and stability, and test call audio. The spying stayed switched off until someone typed in a code to unlock a "Pro" version — a code the researchers believe arrived by text message or phone call. That design meant ordinary downloads stayed quiet while chosen targets could be switched on one by one.

```stats
wide: true
items:
  - value: "6 months"
    label: "On the App Store"
    note: "April to 7 October 2026"
    tone: red
  - value: "< 5,000"
    label: "Downloads"
    note: "Sensor Tower estimate"
    tone: neutral
  - value: "13"
    label: "Versions shipped"
    note: "1.0.2 to 1.1.7"
    tone: blue
  - value: "0"
    label: "Victims identified"
    note: "None found so far"
    tone: green
```

## How the trap worked

Once armed, the app switched on the microphone to record the sounds around the phone, logged location continuously, and copied contacts, photos and videos. To stay alive in the background, it looped a silent audio file whenever the microphone was idle, so the system would not suspend it. Recording stopped the moment the phone was unlocked, keeping the orange microphone dot out of sight.

The permissions came through deception. An "audio test" played numbers aloud and asked the user to repeat them back — a plausible reason to hand over microphone access. Offers to remove duplicate contacts and photos did the same for the address book and photo library. A push notification could also reset the spyware remotely, wiping its tracks on command.

## The WhatsApp reach

The final version, 1.1.7, went further. It hunted for WhatsApp's chat database on the phone and read messages, media and group memberships from it. That database normally sits behind the sandbox wall that keeps one app out of another's files. UltraMob got through it with a public sandbox-escape technique known as bad_query, which Apple had already patched in August. The escape only worked on iPhones running iOS 26.0 to 26.6.1, or iOS 27 beta 4 — which is why updating to iOS 26.6.2 or later closes that door.

```timeline
title: "How it unfolded"
items:
  - date: "2 Apr 2026"
    title: "First version appears"
    body: "MySupport version 1.0.2 reaches the App Store, with regular updates following through September."
  - date: "1 Oct 2026"
    title: "Researchers alert Apple"
    body: "Osservatorio Nessuno contacts Apple about the hidden spyware."
  - date: "7 Oct 2026"
    title: "Apple pulls the app"
    body: "Apple finishes its investigation and removes MySupport from the App Store."
  - date: "30 Nov 2026"
    title: "Findings go public"
    body: "The researchers publish the full UltraMob report, and 404 Media reports the story."
```

```chart
type: bar
title: "MySupport updates by month, 2026"
unit: "versions"
source: "Osservatorio Nessuno version history"
labels: [Apr, May, Jun, Jul, Aug, Sep]
series:
  - name: "Versions released"
    values: [1, 1, 1, 1, 3, 4]
```

The researchers also found a more powerful Android version of UltraMob, but it never reached Google Play. It spread through phishing pages dressed up as Italian mobile carriers, and could record calls, take screenshots, read chats and block its own removal. The iPhone version was the quieter one — and the one that slipped past the store's review.

Behind the app sits a small cluster of Italian companies. The App Store listed MKV Srls as the developer, a firm the researchers say has since been shut down. Corporate records tie it to Robco and to Makrovision, a longer-established surveillance vendor, through a shared administrator. The app's privacy policy named yet another company that the researchers could not find at all.

## What to do

```steps
title: "If you had MySupport installed"
items:
  - title: "Delete the app"
    body: "Long-press MySupport on the home screen and remove it. Deleting it stops the spyware from running."
  - title: "Update your iPhone"
    body: "Go to Settings, then General, then Software Update, and install iOS 26.6.2 or later."
  - title: "Check Shortcuts and permissions"
    body: "Open the Shortcuts app and remove anything you did not create. In Settings, under Privacy and Security, review which apps can use the microphone, contacts, photos and location."
```

Apple said it took the app down after finding hidden code that collected user data without saying so, and that it rejected more than 22,000 app submissions with hidden features in 2025. The researchers found no confirmed victims, and with fewer than 5,000 downloads the exposure looks narrow. But six months in the store is a long time for an app whose real job was listening — and the next one may not need a redeem code to start.
