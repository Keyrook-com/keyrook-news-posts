---
title: "A Microsoft Store app called Setup Assistant delivered Vinci RAT"
summary: "eSentire reported on 24 November that Setup Assistant, a real Microsoft Store app listed since 1 June 2026, opened a backdoor and delivered Vinci RAT, which can run commands on a Windows PC. Check your installed apps and remove it."
date: 2026-11-25T08:55:00Z
section: "threat-brief"
tags: ["microsoft-store", "windows", "malware", "remote-access"]
points:
  - "A search for a screenshot tool led to a fake download site and a real Microsoft Store app."
  - "That app, Setup Assistant, opened a backdoor and delivered Vinci RAT."
  - "Check installed apps for Setup Assistant and remove it if you find it."
affects:
  - name: "Microsoft Windows"
    logo: "windows"
  - name: "Microsoft Store"
sources:
  - url: "https://www.esentire.com/blog/vinci-rat-lives-in-the-microsoft-store"
    title: "Vinci RAT Delivered Through a Malicious Microsoft Store App"
    publisher: "eSentire"
  - url: "https://cybersecuritynews.com/vinci-rat-linked-to-microsoft-store/"
    title: "Vinci RAT Linked to Microsoft Store Raises Risk of Hackers Remotely Controlling Windows PCs"
    publisher: "Cyber Security News"
  - url: "https://cyber.hendryadrian.com/article/20057/esentire-details-vinci-rat-delivered-through-malicious-microsoft-store-app"
    title: "eSentire Details Vinci RAT Delivered Through Malicious Microsoft Store App"
    publisher: "Hendry Adrian"
image:
  file: "attack-diagram.png"
  alt: "Diagram of the attack chain from a fake screenshot-tool site to Vinci RAT"
  caption: "Image: eSentire"
related: ["security"]
---

A Windows PC was taken over through software that came from the Microsoft Store itself. eSentire reported on 24 November that its response team investigated an intrusion in early November 2026 that began with a search for a screenshot tool and ended with a remote access trojan called Vinci RAT running on the machine. The listing looked ordinary, and the app had been in the Store since 1 June 2026.

![Diagram of the attack chain from a fake screenshot-tool site to Vinci RAT](attack-diagram.png "The chain ran from a fake download site, through the Store, to a scheduled task and Vinci RAT. Image: eSentire")

## What happened

The person searched for a snipping tool and was sent to a fake download page at snipp.codes-team[.]com. That page offered a file named Snipping-Tool.exe, which carried a Microsoft signature and opened the Store page for an app called Setup Assistant, published by ETPS Ltd. The app is built with Electron, a framework for desktop software, and its Store description presents it as a clock and timer utility. The same family of lookalike domains has pages aimed at people looking for Microsoft Teams and Roblox downloads, and the root domain was registered on 21 March 2026.

Once installed, Setup Assistant ran scrambled JavaScript and stayed in contact with a remote server at setup-assistant[.]com. It watched the Downloads folder for files named MSTeamsSetup.exe and Reader_install.exe, and it could run PowerShell or JavaScript sent by its operators. That hidden channel was then used to start a PowerShell stager, a small loader that switched off part of Windows script scanning, set up a scheduled task, and fetched Vinci RAT from monkeysholder[.]info.

Vinci RAT is about 800 lines of PowerShell. It collects the computer name, user name, Windows version, locale, time zone, uptime, the network domain, and which security tools are installed. It can open a remote shell and a reverse shell, so an operator can type commands as if sitting at the keyboard, and it can run programs, libraries, scripts and shellcode supplied by its operators, some of them directly in memory without touching the disk. Files it stages land in the ProgramData folder.

![The Setup Assistant listing in the Microsoft Store, published by ETPS Ltd](store-listing.png "Setup Assistant presented itself as a clock and timer utility. Image: eSentire")

eSentire said Microsoft first replied that the app did not break Store rules, after the researchers reported it through the Store abuse form. The report does not say whether the listing was later taken down. eSentire isolated the affected computer and helped the customer clean up. The report covers one intrusion, and it does not say how many other PCs installed the app.

```chart
type: bar
title: How often the stager task runs
unit: runs
source: https://www.esentire.com/blog/vinci-rat-lives-in-the-microsoft-store
labels: [Per hour, Per day]
series:
  - name: Task runs
    values: [6, 144]
```

## What this means for you

A Store listing is not a guarantee that an app is safe. Setup Assistant passed the Store review process, carried an Everyone age rating, and showed plausible screenshots of clocks and a stopwatch, while quietly keeping a channel open to its operators. The danger is not the screenshot tool itself: Windows already includes Snipping Tool, so there is no need to download one from anywhere.

The signs to look for are an app called Setup Assistant in the installed apps list, a scheduled task that runs hidden PowerShell every 10 minutes, and traffic to snipp.codes-team[.]com, setup-assistant[.]com or monkeysholder[.]info. The address 67.43.239[.]139 was linked to the Vinci RAT server.

## What to do

1. Open Settings, then Apps, then Installed apps, and search for "Setup Assistant". If it is there, uninstall it.
2. Run a full scan: open Windows Security, go to Virus and threat protection, choose Scan options, then Full scan, and let it finish.
3. Open Task Scheduler from the Start menu, look under Task Scheduler Library, and check for a task you do not recognise that runs PowerShell. Remove anything suspicious, or ask whoever manages the PC to check it.
4. If Setup Assistant was on the PC, treat the PC as compromised: change passwords for email and banking from a different, clean device, and turn on two-factor authentication where it is offered.
5. Only get Windows utilities from the Store app itself or from microsoft.com. Never install a tool from a download link in search results, and open Snipping Tool from the Start menu instead of downloading it.
