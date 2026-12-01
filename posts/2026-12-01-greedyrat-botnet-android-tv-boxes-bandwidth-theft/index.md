---
title: "GreedyRat botnet turns 100,000 cheap Android TV boxes into a secret bandwidth business"
summary: "QiAnXin XLab said on 30 November that the GreedyRat botnet has quietly run 100,000+ Android TV boxes for four years, selling owners' home internet for about 500,000 RMB a month."
date: 2026-12-01T00:05:00Z
section: threat-brief
tags: [android, botnet, malware, tv-boxes]
layout: feature
accent: red
kicker: "Botnet"
pointsTitle: "In short"
points:
  - "GreedyRat has run for at least four years, with samples dating to August 2023."
  - "A typical hijacked box quietly runs 6 to 8 bandwidth-sharing apps, and the operator pockets the payouts."
  - "One account alone showed more than 450,000 active nodes on 28 September 2026."
  - "Check your box's MAC address against four prefixes and treat unexplained freezing as a warning."
affects:
  - { name: Android, logo: android }
image:
  file: "a95x-f3-air-tv-box.jpg"
  alt: "The label on the underside of an A95X F3 Air TV box, showing its model details and a MAC address starting with 68:1D:EF"
  caption: "Image: QiAnXin XLab"
sources:
  - url: https://blog.xlab.qianxin.com/greedyrat-large-scale-malicious-resource-monetization-through-the-abuse-of-legitimate-commercial-ecosystems/
    title: "月入或达50万元：揭秘GreedyRat僵尸网络利用全球 Android 电视盒子构建的黑产变现体系"
    publisher: "QiAnXin XLab"
  - url: https://thehackernews.com/2026/11/greedyrat-botnet-turns-hijacked-android.html
    title: "GreedyRat Botnet Turns Hijacked Android TV Boxes Into Cash via Legitimate Bandwidth-Sharing Apps"
    publisher: "The Hacker News"
  - url: https://cyberinsider.com/greedyrat-android-tv-box-botnet/
    title: "GreedyRat botnet hijacks Android TV boxes to sell home internet bandwidth"
    publisher: "Cyber Insider"
---

A cheap TV box that plays films in the evening may be working a second job all day — selling the household's internet connection to strangers, and sending the money to criminals. That is the picture painted by QiAnXin XLab, whose researchers published a technical report on 30 November about a botnet they call GreedyRat.

The investigation began on 14 July, when XLab's monitoring flagged a suspicious file nicknamed daemon12138. Inside it sat a domain, aibigdatausa.com, that was drawing tens of millions of DNS lookups. Four months of tracking later, the researchers say the operation has been running for at least four years: the earliest samples they found date to August 2023, and one of the botnet's control domains has been resolving since November 2022.

## A second job the owner never agreed to

Bandwidth-sharing services such as Pawns.app, Honeygain and Repocket are legal businesses. They pay ordinary users a small fee for routing other people's traffic through their home connection, and market it as passive income. GreedyRat takes that model and runs it without the owner's knowledge or consent.

Each hijacked box silently loads 6 to 8 of these programs at once, drawn from 15 different platforms. They hide under system-sounding process names such as systemServer7 and restart themselves if they are killed. The platforms pay about $0.20 per gigabyte of traffic, which sounds trivial — until it is multiplied across hundreds of thousands of boxes.

```stats
wide: true
caption: "Figures from QiAnXin XLab's report, published 30 November 2026"
items:
  - value: "100,000+"
    label: "Daily active nodes"
    note: "Conservative estimate; the true total is unknown"
    tone: red
  - value: "450,000+"
    label: "Nodes in one account"
    note: "28 September 2026, 97.9% on home connections"
    tone: red
  - value: "660,000+"
    label: "MAC addresses collected"
    note: "83.4% fall under four prefixes"
    tone: yellow
  - value: "~500,000 RMB"
    label: "Estimated monthly earnings"
    note: "Bandwidth, ad clicks, proxies and phone rentals"
    tone: yellow
```

The money is real. A single Pawns.app account earned 1.15 bitcoin — about 560,000 RMB — between 23 January and 7 September 2026. A pool of 100,000 nodes on the same platform brought in about $4,500 in July alone, and three months of Repocket earnings between July and October passed $20,000. Across the accounts XLab tracked, total earnings passed 2 million RMB, most of it withdrawn as bitcoin. Extrapolating from those figures, and adding ad clicks, proxy resale and rented phones, the researchers put the operator's income at roughly 500,000 RMB a month.

Brazil accounts for the largest share of the botnet's DNS lookups, at 19.4%. The United States generates only 4.2% of lookups, yet contributes the most bandwidth and the most money, because American home addresses command the highest prices on the proxy market.

```chart
type: bar
title: "Where the botnet's DNS lookups come from"
unit: "%"
source: "QiAnXin XLab"
labels: [Brazil, South Africa, Colombia, Venezuela, Argentina, Spain, United States]
series:
  - name: "Share of DNS lookups"
    values: [19.4, 7.5, 6.3, 5.3, 5.2, 4.4, 4.2]
```

## More than bandwidth: rented phones and remote control

GreedyRat does more than resell connections. Its control channel supports 24 commands, including launching denial-of-service attacks, installing and removing apps, running shell commands, and opening Android Debug Bridge access — a remote door into the device.

The most unusual feature is a "cloud phone" farm. Using QEMU virtual machines and Docker containers, the operator can spin up virtual Android phones on the hijacked boxes and rent them out. Each rented phone spoofs its own identity, down to its MAC address, IMEI and GPS location, and can run apps and automate taps and swipes. XLab describes it as the first cloud phone farm built from masses of real, hijacked devices, and says the phones are useful for click fraud, mass account creation and financial scams.

The group even sells its own hardware. Researchers found a storefront at nas-lh.com offering Android boxes under the slogan that other people's boxes only spend money, while theirs earn money — a pitch that suggests some boxes arrive with GreedyRat already installed.

## How the boxes got infected

One infection route runs through the box's own firmware update channel. In 2025, a user on XDA Forums found that an A95X F3 Air box had automatically downloaded a firmware package that contained the same daemon12138 file. XLab has not been able to reproduce that process, and says it cannot yet tell whether the vendor's update server was compromised or the vendor itself runs the botnet.

Other confirmed cases involve T95MAX, T95N, MXQ PRO, A95X F3 and HK1 RBOX boxes, as well as HY320 projectors running TXCZ firmware. The researchers note that a box maker has faced this accusation before: in late October, Google said it was highly confident that the maker Videostrong had planted a backdoor and sold access to criminals.

## The takedown — and why it may not hold

On 9 November, XLab and partner organisations seized the core domain aibigdatausa.com, temporarily cutting the operator off from its boxes. But the researchers warn the relief may be short-lived: the attackers can push fresh malware through the same firmware update channel and take the boxes back at any time. Commands reached the researchers' monitoring between 21 August and 20 October, then stopped — around the time of the seizure.

Detection is also poor. XLab says mainstream security vendors have barely recognised the threat, so detection rates for GreedyRat samples remain very low. The same lab previously documented Kimwolf, another Android TV box botnet that grew past 2 million devices, most of them turned into residential proxies.

```callout
tone: red
title: "The seizure cut control, not the risk"
body: |
  Taking over one domain stopped the operator reaching its boxes for now. But the firmware update channel that delivered the malware is still there, and the researchers warn the attackers can use it to push a new version and regain control at any time.
```

## Check your box

XLab collected more than 660,000 MAC addresses from infected devices, and 83.4% of them fall under just four address prefixes. A match is not proof of infection — a prefix identifies only the company that registered the address block, not the brand on the box — but it is a reason to look closer, especially if the box often freezes for no clear reason.

```steps
title: "Check a cheap Android TV box"
items:
  - title: "Find the MAC address"
    body: "Open the box's network settings and look at the MAC address. Compare its first three pairs against the four prefixes below."
  - title: "Compare the four prefixes"
    body: "c4:2a:fe, cc:f3:05, 00:1a:79 and 68:1d:ef. The photo above shows an infected A95X F3 Air box whose MAC starts with 68:1d:ef."
  - title: "Watch for unexplained freezing"
    body: "XLab advises treating frequent, unexplained slowdowns or freezing as a warning sign, especially combined with a matching prefix."
  - title: "If you suspect infection, unplug it"
    body: "Disconnect the box from the network and ask the vendor whether it offers verified clean firmware for your exact model."
```

The safest choice for the next purchase is also the simplest: avoid unbranded boxes from unknown sellers. A box with no recognisable maker, no support page and no verifiable firmware updates is exactly the kind of device this operation relies on — cheap, hard to trace, and easy to fill with software its owner never sees.
