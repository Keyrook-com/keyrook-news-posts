---
title: "ZeroTier breach: rebuild your networks and reset MFA now"
summary: "ZeroTier disclosed on 25 December 2026 that intruders were inside its systems from 18 to 22 December, and users should recreate hosted networks and reset MFA."
date: 2026-12-25T12:55:00Z
section: breach-watch
tags: [data-breach, mfa, passwords, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "ZeroTier says it detected unauthorised access on 21 December 2026, with preliminary findings placing the intrusion from 18 to 22 December."
  - "The access reached ZeroTier's internal network, databases and limited billing data, and possibly its code repositories."
  - "Hosted controller keys may have been reachable, so old networks cannot be trusted even without proof the keys were taken."
  - "Networks created after the 25 December notice use new controller keys and are not affected, ZeroTier says."
  - "Users should recreate networks, move every device, reset MFA and check for unfamiliar members or settings."
affects:
  - name: "ZeroTier"
image:
  file: "zerotier-network-dashboard.png"
  alt: "The ZeroTier logo over a dark background of glowing numbers"
  caption: "Image: CyberInsider"
sources:
  - url: https://status.zerotier.com/posts/details/PEAUZTB
    title: "Important information regarding December 21, 2026 data security incident"
    publisher: "ZeroTier"
  - url: https://cyberinsider.com/zerotier-data-breach-network-security/
    title: "ZeroTier confirms data breach, urges users to recreate their networks"
    publisher: "CyberInsider"
related: [security]
---

ZeroTier, the software that joins laptops, servers and home-lab machines into private virtual networks, disclosed on 25 December 2026 that an intruder had unauthorised access to its systems. The company says it detected the activity on 21 December, and its preliminary findings put the access between 18 and 22 December.

The instruction to users is unusually heavy for a breach notice: create new networks, move every device across, and set up multi-factor authentication again. The reason is not confirmed theft. It is uncertainty about keys that decide which devices may join a customer's network.

## What the intruder reached

ZeroTier says the access covered its internal network, its databases and limited billing data, and possibly its code repositories. Four services were listed as affected: the legacy Central dashboard, the new Central dashboard, the controller pool and identity management.

Traffic inside ZeroTier networks is end-to-end encrypted, and the company says that traffic could not be read by ZeroTier or by anyone outside a network. That limits one kind of harm. It does not settle who controls membership of the network itself.

```timeline
title: "ZeroTier incident timeline"
items:
  - date: "18 Dec 2026"
    title: "Access begins"
    body: "Preliminary findings place the start of unauthorised access to ZeroTier systems on this date."
  - date: "21 Dec 2026"
    title: "ZeroTier detects the intrusion"
    body: "The company says it found the unauthorised activity and began investigating and re-securing its environment."
  - date: "22 Dec 2026"
    title: "Last known access"
    body: "The preliminary window for the intrusion ends, although ZeroTier says the dates may still change."
  - date: "25 Dec 2026"
    title: "Public notice and rebuild advice"
    body: "ZeroTier tells users to recreate hosted networks, reset MFA and audit their accounts."
```

## Why old networks have to go

Every ZeroTier network has a controller. It holds the network settings and authorises the devices that join. For networks created in ZeroTier's Central dashboards, ZeroTier hosts that controller and holds its keys.

ZeroTier says the attacker could have accessed those hosted controller keys, that it cannot confirm whether that happened, and that it has no evidence the keys were taken or used. With such keys, a skilled attacker could change a network's configuration or authorise a device that does not belong there.

Because that doubt cannot be removed from an existing network, changing settings on the old network is not enough. A replacement network created after the notice runs on new controller keys, which ZeroTier says are unaffected. A network created after the intrusion window but before the notice does not get that reassurance.

ZeroTier says it has rotated its own credentials and security keys, patched the vulnerabilities involved, moved to newly deployed servers and increased monitoring. It has not disclosed how the intruder got in, who was responsible, or how many customers are affected, and the investigation is still open.

## What to do now

```steps
title: "Steps for ZeroTier users"
items:
  - title: "Reset MFA first"
    body: "Remove the current MFA setup from the ZeroTier account, delete the old entry from the authenticator app, enrol again and store the new recovery codes safely. Turn MFA on if it was never enabled."
  - title: "Create replacement networks"
    body: "Make new networks in Central, copy the settings that matter such as address ranges, routes and flow rules, then join and authorise every device on the new networks."
  - title: "Audit before switching off the old"
    body: "Check each old network for devices, administrators and configuration changes nobody recognises, and keep a list of members so no device is left behind on the old network."
  - title: "Treat unexpected notices with care"
    body: "ZeroTier is contacting affected customers by email. Verify any message through the official status page or Central dashboard rather than following links in the message."
```

The burden falls on exactly the people who used ZeroTier to avoid exposing services to the open internet. Until a device sits on a network built after the notice, its membership still rests on keys ZeroTier cannot vouch for, so the rebuild is the fix rather than a precaution to postpone.
