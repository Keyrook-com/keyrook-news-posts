---
title: "G.SKILL download site hacked to push Windows backdoor disguised as lighting software"
summary: "Attackers rewired G.SKILL's official download links to a lookalike domain serving a Windows backdoor. Do not download G.SKILL software until the site is fixed."
date: "2026-12-05T09:00:00Z"
section: "threat-brief"
layout: "feature"
accent: "red"
kicker: "Threat Brief"
tags: [malware, phishing, windows]
points:
  - "G.SKILL's official download page was hacked, and its software links now point to a lookalike domain serving malware."
  - "The fake installer poses as Trident Z Lighting Control and hides its payload inside a signed Twake Desktop app."
  - "Once running, the backdoor phones home, checks for commands every few minutes, and can fetch more malware."
  - "Do not download G.SKILL software until the site is fixed. If you installed it, treat the machine as compromised."
affects:
  - name: "G.SKILL"
  - name: "Windows"
image:
  file: "main.jpg"
  alt: "The G.SKILL logo in red on a dark textured background"
  caption: "Image: BleepingComputer"
sources:
  - title: "G.SKILL website hacked to distribute malware in software downloads"
    publisher: "BleepingComputer"
    url: "https://www.bleepingcomputer.com/news/security/gskill-website-hacked-to-distribute-malware-in-software-downloads/"
  - title: "G.Skill software download site hacked, distributes backdoor malware"
    publisher: "Neowin"
    url: "https://www.neowin.net/news/gskill-software-download-site-hacked-distributes-backdoor-malware/"
---

## A trusted download page turned into a malware drop

G.SKILL sells memory and PC parts to gamers and enthusiasts, and its own download page is where those customers go for the company's utilities. That page is now serving malware. Attackers changed the download links on gskill.com so they point to gskill[.]cfd, a lookalike domain registered on 1 December through NiceNIC and hosted on a server at 91.219.238[.]66 in Hungary. A snapshot of the page from 23 November still showed the files hosted on G.SKILL's own domain, so the switch happened some time after that. BleepingComputer checked the altered links itself and confirmed they serve malware, and Neowin confirmed the same incident the same day.

The tampering came to light because a reader's browser extension blocked the fake domain when they tried to download. Other G.SKILL customers have reported the same suspicious links on Reddit, and one said unfamiliar programs appeared in Windows startup after installing the lighting control software.

```stats
wide: true
caption: "Key facts from the BleepingComputer report"
items:
  - value: "1 Dec 2026"
    label: "Lookalike domain registered"
  - value: "23 Nov 2026"
    label: "Last clean snapshot of the page"
  - value: "3 min"
    label: "How often the backdoor checks in"
  - value: "gskill03"
    label: "Campaign code marking G.SKILL victims"
```

```timeline
title: "How the compromise unfolded"
items:
  - date: "23 Nov 2026"
    title: "Download page still clean"
    body: "An archived copy shows the files hosted on G.SKILL's own domain."
  - date: "1 Dec 2026"
    title: "Lookalike domain registered"
    body: "gskill[.]cfd is registered through NiceNIC and hosted on a server in Hungary."
  - date: "4 Dec 2026"
    title: "Tampering reported"
    body: "A reader alerts BleepingComputer after a browser extension blocks the fake domain. BleepingComputer confirms the links serve malware."
  - date: "4 Dec 2026"
    title: "Second report"
    body: "Neowin confirms the same incident and the same fake domain."
```

## How the fake installer works

The altered links deliver ZIP archives holding an unsigned MSI installer. The installer drops its files into a folder called "TechMaxliteTechSoft" and starts the program on its own. It pretends to be G.SKILL's Trident Z Lighting Control software.

The clever part is how the payload hides. It rides inside Twake Desktop, a legitimate cloud file-sync program. The attackers left the signed Twake.exe file untouched and instead changed the app's app.asar archive, in its "resources" subfolder, swapping in a trojanised gui/main.js file. Because Twake.exe carries a valid signature, the malicious JavaScript loads under that trusted signature when the program starts.

Once running, the malware sets itself to start every time the user logs into Windows, creates a unique ID for the machine, and contacts a command server at privatel11ayer[.]com. It reports the computer name, the Windows username, the victim ID and a campaign code. One code, "gskill03", sits in a text file bundled with the installer and appears to mark infections that came from G.SKILL's site. The backdoor checks in roughly every three minutes, and the attackers can use it to run JavaScript of their choosing and to download and launch further malware.

```callout
tone: red
title: "Even the official site is not a guarantee"
icon: warning
body: |
  The reader who spotted this only caught it because a browser extension
  blocked the lookalike domain. Check the address bar before you download,
  even on a vendor's own pages.
```

```quote
tone: yellow
text: "Given I almost got caught and I saw another user who did get caught, let this be our reminder to check the URLs even when downloading from official websites"
by: "Reddit user u/Riftyriftyrift"
role: "Quoted by Neowin"
```

## What is still unknown

It is not yet known when G.SKILL's site was first broken into, how many people fetched the tampered installers, or what else the attackers may have run on infected machines. G.SKILL had not answered BleepingComputer when the report was published, and Neowin also said it was waiting for a reply. Until the company says more, the full scope of the incident is an open question.

## What to do now

```steps
title: "If you download G.SKILL software, or already did"
items:
  - title: "Stop downloading"
    body: "Do not download any software from G.SKILL's site until the company confirms the page is clean."
  - title: "Check what you installed"
    body: "If you recently installed G.SKILL software from the site, look in Windows startup for programs you do not recognise, and check for a folder called TechMaxliteTechSoft."
  - title: "Treat an install as a breach"
    body: "Disconnect the machine from the network, scan it with trusted security software, and change your passwords from a clean device."
  - title: "Reinstall if in doubt"
    body: "A clean install of Windows is the safest way back, since nobody knows what else the attackers ran on the machine."
```
