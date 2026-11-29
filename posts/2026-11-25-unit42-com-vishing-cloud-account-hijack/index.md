---
title: "Unit 42: vishing gangs hijack cloud accounts with fake IT calls"
summary: "Since August 2026, callers posing as IT staff have tricked staff at finance, healthcare and legal firms into fake sign-in pages, hijacked their cloud accounts and stolen files for extortion, Unit 42 said on 20 November."
date: 2026-11-25T08:57:00Z
section: threat-brief
tags: [vishing, phishing, microsoft-365, cloud-security, extortion]
points:
  - "Callers posing as IT staff send staff to fake sign-in pages that steal passwords and session tokens."
  - "The attackers enrol their own MFA devices within minutes, then copy mail, OneDrive and SharePoint files."
  - "Never approve an MFA prompt you did not ask for, and check your account for devices and apps you do not recognise."
affects:
  - { name: "Microsoft 365" }
  - { name: "Google Chrome", logo: googlechrome }
sources:
  - url: https://unit42.paloaltonetworks.com/com-affiliate-vishing-attacks/
    title: "Dialing for Data: Inside the Com's High-Profile Heists"
    publisher: "Palo Alto Networks Unit 42"
  - url: https://thehackernews.com/2026/11/com-affiliated-hackers-hijack-cloud.html
    title: "Com-Affiliated Hackers Hijack Cloud Accounts via Vishing for Data Theft and Extortion"
    publisher: "The Hacker News"
image:
  file: "targeted-countries.png"
  alt: "Bar chart showing the share of targeted organisations by country, August to October 2026"
  caption: "Image: Palo Alto Networks Unit 42"
related: [security]
---

Palo Alto Networks' research team Unit 42 said on 20 November that a loose network of online criminals known as the Com has been ringing employees at data-rich companies since August 2026, pretending to be IT support, and walking away with cloud files and a ransom demand. The victims are mostly finance, healthcare and legal firms in the United States, the United Kingdom and Australia.

## What happened

The campaign is not one gang but several clusters that share tools and tricks. Unit 42 names Bling Libra, also known as ShinyHunters, alongside Redact, Pink, Falcon and Helix, plus two groups first spotted in September 2026, Vortex and Cinder. Their targets hold large amounts of sensitive company data, so a leak carries heavy legal and regulatory consequences.

![A hooded figure on the phone at a laptop, with the word vishing behind](vishing-call.jpg "The call is the break-in: the voice on the phone is the attack. Image: The Hacker News")

The attack starts with a phone call. Someone claiming to work in IT says there is a problem with the employee's sign-in, then sends them to a login page built to look like their own company's. Behind that page sits a phishing kit called Doko's Panel, which passes whatever the person types, including the second-factor approval, straight to the attackers in real time.

![Five steps of the vishing attack, from a fake IT call to stolen files](attack-steps.png "Five steps, from the first call to the ransom demand.")

Once inside, the attackers move fast. Unit 42 saw them register their own second-factor device within minutes of signing in, in some cases reusing one device named Pixel 10a across several accounts. They also create temporary cloud credentials and approve third-party apps, so they can get back in even if the password changes. Then they pull files from mailboxes, OneDrive and SharePoint with scripts and ordinary cloud tools, and send staff messages over Microsoft Teams pointing to a negotiation site on the Tor network. Nothing is encrypted: stealing the data is the leverage.

One cluster went further. Helix, tracked by Google as UNC6671, sideloaded a browser extension named "Google Chrome" after getting victims to switch on Developer Mode. The add-on logs keystrokes, steals cookies and stored login data for Microsoft and Google accounts, reads QR codes to capture login codes, streams the webcam, and lets the operator steer the browser from afar.

The targeting has shifted over the months. In August 2026, finance firms were hit about twice as often as healthcare. By September, healthcare had moved ahead and stayed the most targeted industry into October. The United States still accounts for most victims, but its share fell from 95.3% in August to 76.2% in October, while Australia rose from under 1% to 13%.

```chart
type: bar
title: Share of targeted organisations by country
unit: percent
source: https://unit42.paloaltonetworks.com/com-affiliate-vishing-attacks/
labels: [Aug 2026, Sep 2026, Oct 2026]
series:
  - name: United States
    values: [95.3, 91.9, 76.2]
  - name: Australia
    values: [0.5, 0.5, 13.0]
```

![Unit 42 chart of the countries whose organisations were targeted, August to October 2026](targeted-countries.png "Image: Palo Alto Networks Unit 42")

## What this means for you

The entry point is an ordinary employee, not a software flaw. The call can reach a work phone or a personal mobile, and the fake page is built for the victim's own company, so it looks right. A second-factor prompt is no safety net here: if you approve a sign-in you did not start, the attackers capture the live session and can act as you.

The extension is a reminder that a browser add-on can see everything typed and shown on screen. Anything installed outside the official store, especially after turning on Developer Mode, deserves suspicion.

## What to do

1. Hang up on any unexpected call about a sign-in problem, then ring the help desk on the number your employer publishes — never a number the caller gives you.
2. Never approve a second-factor prompt you did not trigger. Report it to your IT or security team straight away.
3. Check the devices registered on your work account and remove any you do not recognise. Do the same for connected third-party apps and remove anything unfamiliar.
4. Open your browser's extensions page and remove anything you did not install yourself. Switch Developer Mode off unless your job needs it.
5. Where your employer offers it, switch to passkeys or a hardware security key, which a fake login page cannot replay.
6. If you typed a password into a page you now doubt, tell your IT or security team at once and change the password from a device you trust.
