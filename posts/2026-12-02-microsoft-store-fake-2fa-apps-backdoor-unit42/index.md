---
title: "Fake 2FA and AI apps on the Microsoft Store hid backdoors"
summary: "Unit 42 found four trojanised apps on the Microsoft Store, live from September to November 2026 with hundreds of downloads. They worked as advertised while running backdoors."
date: 2026-12-02T06:00:00Z
section: threat-brief
tags: [microsoft-store, malware, authenticator, backdoor]
layout: standard
accent: red
kicker: "Trojan apps"
points:
  - "Four apps — 2FA Code Engine, Ascalora, Velora Auth and Vespera Auth — carried backdoors behind working features."
  - "Generating a 2FA code could itself trigger a check-in with the attacker's server."
  - "Uninstalling is not enough: rotate passwords and re-enrol MFA with a trusted authenticator."
affects:
  - { name: "Microsoft Store", logo: "microsoft" }
image:
  file: "windows.jpg"
  alt: "A Windows desktop with the Start menu open"
  caption: "Image: BleepingComputer"
sources:
  - url: "https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-11-29-Trojanized-applications-in-app-store.txt"
    title: "Trojanized Applications In App Store"
    publisher: "Palo Alto Networks Unit 42"
  - url: "https://www.bleepingcomputer.com/news/security/fake-2fa-and-ai-apps-on-microsoft-store-hide-backdoors/"
    title: "Fake 2FA and AI apps on Microsoft Store hide backdoors"
    publisher: "BleepingComputer"
---

Four apps on the Microsoft Store turned out to be backdoors wearing the clothes of useful tools. Palo Alto Networks' Unit 42 published its findings on 30 November 2026, after reporting the apps to Microsoft for removal. Three of them were authenticators — the very tools people install to protect their accounts — and the fourth was an AI image upscaler. They were live on the Store from September to November and collected hundreds of downloads before they were taken down.

## The four apps

The wave came in two parts. First, in September, a Win32 app called **2FA Code Engine** arrived through the Store and WinGet, active from 22 September to 15 October. Its installer was signed by FILIP KOZJAK and Caphyon SRL. After Microsoft delisted it, the operator switched to three MSIX-packaged Electron apps: **Ascalora**, an AI image upscaler, and two authenticators, **Velora Auth** and **Vespera Auth**, whose installers carried Microsoft's own signature.

The second-wave apps worked as advertised. Velora Auth and Vespera Auth generated real two-factor codes; Ascalora really did upscale images. That was the cover. Behind it, the apps used the `runFullTrust` capability to step outside the Store's sandbox and run with full user privileges, hiding their malicious code inside a 182 MB Electron wrapper that made automated analysis slow and awkward.

## What the backdoor did

Each app fingerprinted the machine — hardware identifiers, processor model, hostname and username — and hashed them into an identifier sent to the operator. It found its command-and-control servers through an unusual route: reading Telegram channel pages and decoding hidden markers to reveal the live server addresses. In the authenticator apps, the ordinary act of generating a two-factor code could trigger a check-in with the operator's server.

The malware was picky about its victims. If it detected a third-party antivirus product such as Falcon or SentinelOne, it stopped and reported back. On machines protected only by Windows Defender, it asked for administrator rights through a prompt and tried to exclude the entire C: drive from scanning. PowerShell stagers then fetched further payloads from GitHub or attacker servers, and persistence was disguised as familiar software — scheduled tasks and registry entries running copies named after Boost Note or GitHub Desktop, plus a backup implant posing as Fileside.

Unit 42 counted 220 active victims across the Velora Auth and Vespera Auth campaigns. The researchers did not confirm whether the operator actually used any stolen two-factor secrets — but they advise treating every account entered into these apps as compromised as a precaution.

## How people found them

The main distribution channel was not the Store itself. The researchers say victims were lured through malvertising and search-engine poisoning that pushed the malicious Store pages to the top of results for "authenticator" searches. A listing on the official Store, reached through a search result, looked legitimate — and the Microsoft-signed installer sailed past SmartScreen.

## If you installed one of them

```callout
tone: red
title: "Removal from the Store does not clean your PC"
body: |
  If you installed **2FA Code Engine**, **Ascalora**, **Velora Auth** or **Vespera Auth**, uninstall the app, then disconnect the machine and check it for the persistence the researchers describe. From a clean device, rotate the password of **every account you added to those apps** and re-enrol two-factor authentication with a trusted authenticator. Treat the old codes as exposed.
```

For everyone else, the lesson is narrower than "never trust the Store": an app store badge proves the package passed the store's checks, not that the developer is honest. For authenticators specifically, stick to well-known names with a long public history, and be suspicious of a new authenticator that suddenly ranks at the top of search results.

[Unit 42's full report](https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-11-29-Trojanized-applications-in-app-store.txt) lists the indicators, file hashes and the attack sequence in detail.
