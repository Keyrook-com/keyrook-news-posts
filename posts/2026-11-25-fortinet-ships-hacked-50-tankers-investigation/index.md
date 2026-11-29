---
title: "Up to 50 oil and gas tankers hacked through Fortinet routers"
summary: "US officials are investigating suspected cyberattacks on up to 50 oil, gas and chemical tankers, first reported 23 November, after attackers exploited known Fortinet FortiGate flaws aboard the ships."
date: 2026-11-25T06:00:00Z
section: "threat-brief"
tags: [shipping, fortinet, maritime, cyberattacks]
points:
  - "Up to 50 commercial vessels may have been compromised in recent weeks."
  - "Attackers used known flaws in Fortinet FortiGate routers aboard the ships."
  - "No evidence has been found linking Iran to the attacks, officials said."
  - "Operators should patch FortiGate devices and report anything odd."
affects:
  - name: "Fortinet FortiGate"
    logo: "fortinet"
image:
  file: "tanker.jpg"
  alt: "An oil tanker sailing at sea"
  caption: "Image: Wikimedia Commons"
sources:
  - url: "https://techcrunch.com/2026/11/24/dozens-of-oil-and-shipping-tankers-hacked-in-recent-weeks-per-report/"
    title: "Dozens of oil and shipping tankers hacked in recent weeks, per report"
    publisher: "TechCrunch"
  - url: "https://www.nprillinois.org/2026-11-24/the-u-s-government-is-investigating-iranian-ties-to-as-many-as-50-hacked-commercial-vessels"
    title: "The U.S. government is investigating Iranian ties to as many as 50 hacked commercial vessels"
    publisher: "NPR Illinois"
---

As many as 50 commercial ships carrying oil, gas and chemicals may have been broken into over recent weeks, US officials said, in a wave of suspected cyberattacks first reported on 23 November. The ships were hit through known flaws in Fortinet FortiGate routers used on board, and investigators are still working out who was behind it.

## What happened

The Wall Street Journal first reported the campaign on 23 November, citing US officials familiar with the matter. NPR reported on 24 November that US intelligence suggests up to 50 commercial vessels were recently compromised, and that federal officials are investigating whether Iran is linked. Russia is also being examined as a possible culprit. But the link to Iran is not established: the Journal reported that one administration official said investigators had found no evidence directly tying Iran to the incidents, and played down their scale.

The vessels carried oil, liquefied petroleum gas, liquefied natural gas, chemicals and other hazardous cargo, sailing across Asia and Europe. Three ships were named in the reporting: the oil tanker VL Prosperity, bound for Texas; the gas carrier Kohaku, heading to Texas to load liquefied petroleum gas; and the Vivit Africa, carrying US liquefied natural gas to Italy, which showed irregular movement as it neared the Italian coast, according to ship-tracking data cited by the Journal. Some targeted ships also received bomb threats, ransom demands and messages warning them against carrying cargo linked to the United States. One ransom-style message about the VL Prosperity appeared on a Russian-language Telegram channel.

TechCrunch reported on 24 November that the attackers may have abused a flaw known as FortiBleed, which lets intruders break into a network through a vulnerable Fortinet router. NPR reported that, according to a US official familiar with the investigation, the attackers took advantage of known weaknesses in FortiGate devices, which are widely used in shipping. The Coast Guard and the FBI had already warned the industry in a joint cyber bulletin in September that intruders were breaking into these devices, which manage firewalls and virtual private networks on board.

![An oil tanker sailing at sea](tanker.jpg "Image: Wikimedia Commons")

On some ships, crew noticed email stop working, could not log in to their accounts, or lost communications for a long stretch. According to the US official who spoke to NPR, the attackers got in through the FortiGate flaw and then moved from the ship's office network across to the network of devices that control physical processes on board. The official said the attackers could have affected the systems that control propulsion, steering, navigation and cargo handling, but gave no example of that actually happening.

The US Coast Guard has sent cyber protection teams to at least four vessels as they approached American ports, to check the ships' systems before letting them carry on. The FBI and the Coast Guard also boarded two foreign-flagged vessels in the Gulf of America on 21 and 24 August, after signs that their systems had been compromised. The FBI and Coast Guard press offices told NPR there are no current reports of operational disruption, vessel instability, physical danger to crews, or environmental harm.

![How the break-in worked, in three steps](attack-path.png "From the router, to the office network, to the ship's controls.")

```chart
type: bar
title: The tanker investigation in numbers
unit: ships
source: https://techcrunch.com/2026/11/24/dozens-of-oil-and-shipping-tankers-hacked-in-recent-weeks-per-report/
labels: [Boarded in Aug, Cyber teams sent, Ships suspected]
series:
  - name: Ships in the investigation
    values: [2, 4, 50]
```

## What this means for you

For most people, there is nothing to do and no danger to act on. No crew has been reported hurt, no ship has been reported out of control, and no spill has been reported. The "up to 50" figure is an intelligence assessment, not a confirmed list of hacked ships, and who did it remains an open question. Treat any claim that Iran is behind it as unconfirmed for now.

The story matters because modern ships are floating networks. The same router that gives the crew email and internet can also sit next to the systems that steer the ship, move it and keep explosive cargo at a safe temperature. A known, unpatched flaw in that one box gave attackers a way in, and from there they could reach further. A US official told NPR these were not sophisticated attacks, and that the weakness could have been closed with basic cyber hygiene.

## What to do

These steps are for shipping operators and the teams that look after a vessel's network. If that is not you, there is nothing to change.

1. Patch every FortiGate device on board to the latest FortiOS release, and read Fortinet's advisories for the flaws that affect the models you run.
2. Check whether any FortiGate on a vessel is reachable from the internet and still unpatched, and close that exposure first.
3. Keep the office network apart from the systems that steer the ship, drive it and manage cargo, so a break-in on one side cannot walk across to the other.
4. Treat email outages, failed logins and long communications blackouts on a vessel as possible signs of a break-in, and investigate them rather than writing them off as bad signal.
5. Report anything suspicious to the US Coast Guard National Response Center and to the FBI, and use the Coast Guard's free Maritime Cyber resources for guidance on securing vessel networks.
