---
title: "Attackers compromised 24 Check Point management servers at 22 organisations"
summary: "GreyNoise reports a campaign tracked as GT13 compromised 24 Check Point management servers at 22 organisations in 17 countries, including Vietnam. Activity ran from 17 October to 2 November 2026 and may still be going on."
date: "2026-11-25T03:21:00Z"
updated: "2026-11-25T03:23:00Z"
section: "breach-watch"
tags: ["check-point", "breach", "gt13", "greynoise", "cve-2026-16232", "cve-2026-61500", "firewall", "smartconsole"]
points:
  - "Threat intelligence firm GreyNoise says attackers compromised 24 Check Point Security Management servers at 22 organisations in 17 countries."
  - "The attackers stole firewall databases, credentials and internal certificate files, and switched off security policies on the compromised servers."
  - "How they first got in is still unknown — install the July Jumbo Hotfix, keep management servers off the internet, and check for rogue logins and certificates."
cves:
  - { id: "CVE-2026-16232", affects: "Check Point SmartConsole", cvss: 9.8 }
  - { id: "CVE-2026-61500", affects: "Rejetto HTTP File Server", cvss: 9.8 }
affects:
  - { name: "Check Point Security Management" }
image:
  file: "check-point-gt13-campaign.png"
  alt: "Four figures from the GT13 campaign: 24 servers, 22 organisations, 17 countries, 99 IP addresses"
  caption: "The GT13 campaign at a glance, from GreyNoise's report of 23 November 2026."
sources:
  - { title: "Hackers compromise Check Point Servers in 22 organizations", publisher: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/hackers-compromise-check-point-servers-in-22-organizations/" }
  - { title: "Check Point Security Management Servers Hacked in AI-Assisted Campaign", publisher: "SecurityWeek", url: "https://www.securityweek.com/check-point-security-management-servers-hacked-in-ai-assisted-campaign/" }
---

Attackers have compromised two dozen Check Point Security Management servers at 22 organisations around the world, including organisations in Vietnam. Threat intelligence firm GreyNoise, which found the campaign and tracks it as GT13, published its report on 23 November 2026. The attackers stole firewall databases, passwords and internal certificate files, switched off security policies, and used the servers to probe deeper into the victims' networks. GreyNoise believes the campaign is still going on.

## What happened

A Security Management server is the control centre for an organisation's Check Point firewalls: it holds the rules, the credentials and the certificates that decide what traffic is allowed in and out. GreyNoise says the GT13 attackers compromised 24 of these servers at 22 organisations in 17 countries, among them government bodies and companies in finance, energy, transport, mining and manufacturing. The victims show no clear pattern of targeting by country or sector.

GreyNoise confirmed activity from 17 October to 2 November 2026, when it lost sight of the operation. It believes the campaign is still active, because the attackers kept their access to the victims' devices. The attacks came from 99 internet addresses, most of them either compromised Check Point devices or exit points of the ExpressVPN service.

Once inside, the attackers worked methodically. They copied firewall databases, credentials, configuration data and internal certificate authority files. In one victim's environment they created a new certificate, a file named pivot.p12. They unloaded security policies, which effectively switches off the firewall's protections. They probed domain controllers, mail servers running Exchange, and virtualisation systems, looking for a way deeper into each network. GreyNoise recorded more than 1,400 network sessions, 800 command-line actions and 1,200 file actions in the campaign. On 26 October the attackers sent a bulk certificate task to all 24 servers at once. It failed, but the replies helped GreyNoise identify the victims.

```chart
type: bar
title: What GreyNoise recorded during the campaign
unit: items
source: https://www.bleepingcomputer.com/news/security/hackers-compromise-check-point-servers-in-22-organizations/
labels: [Sessions, Cmd artifacts, File actions]
series:
  - name: Recorded activity
    values: [1400, 800, 1200]
```

The attackers also set up a relay to manage the intrusions: a Rejetto file server they had taken over by exploiting CVE-2026-61500, a flaw in Rejetto HTTP File Server that scores 9.8 out of 10. Stolen data and command results passed through that relay.

One thing GreyNoise could not establish is how the attackers first got into the Check Point servers. That part remains unknown. The researchers did see the attackers exploit CVE-2026-16232, a flaw in the SmartConsole login process, but only after the servers were already compromised. That flaw lets an attacker without an account obtain a login token and sign in with full administrator rights. Check Point warned about it in July 2026 as an actively exploited zero-day, and the United States cybersecurity agency put it on its list of flaws known to be used in attacks the same month. GreyNoise also assesses that the attackers used an automated, AI-powered offensive tool, based on the behaviour, automation and custom tooling it observed — but it says plainly that the use of AI in the campaign remains unconfirmed.

![The Check Point logo](check-point-logo.png "Image: Check Point")

## What this means for you

For most readers this is not a patch to install on a home computer. It matters to anyone whose organisation runs Check Point firewalls, and to the people who rely on those organisations. A management server holds the keys to the perimeter: with its databases, credentials and certificate files, an attacker can rewrite the rules, open paths into the network, and sign in as an administrator. Switching off the policies removes the protection the firewall was bought to provide, and the probes of domain controllers and mail servers show the attackers wanted more than the firewall itself.

The unknown entry point is the uncomfortable part. Because nobody has published how the first access happened, simply installing one fix cannot be shown to close the door. That is why the steps below cover patching, exposure and checking for signs of intrusion together. No victim has been named, and GreyNoise says it has notified government partners and computer emergency response teams to alert the organisations affected.

## What to do

1. **Install the July Jumbo Hotfix if you run Check Point management servers.** The fix is Jumbo Hotfix Take 36 on R82.10, Take 118 on R82, and Take 158 on R81.20. Older tracks have no fix and need an upgrade to a supported version.
2. **Keep management servers off the internet.** They should only be reachable from the internal network and from the workstations that administer them.
3. **Restrict SmartConsole Trusted Clients.** Limit sign-in to the specific addresses of real management workstations instead of allowing any address.
4. **Look for rogue logins.** Check for application-token logins you do not recognise, new administrator accounts, and logins from unusual addresses or hours.
5. **Check the certificates.** Look for unexpected certificates on the management servers, including any certificate you did not create.
6. **Check the policies.** Confirm the security policies on each management server are the ones your team set, and that none have been unloaded or changed.
7. **If anything looks wrong, treat it as a breach.** Rotate credentials and certificates, preserve the logs, and bring in your incident response team.

![A spoken summary of what to do](summary.mp3)
