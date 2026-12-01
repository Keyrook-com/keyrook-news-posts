---
title: "CyberAv3ngers now rewrites PLC safety logic at water and energy sites"
summary: "Palo Alto Networks Unit 42 reported on 30 November that CyberAv3ngers moved from defacing screens to rewriting safety logic in internet-exposed PLCs at US water and UK energy sites, staged from 65+ servers across 11 ports."
date: 2026-12-01T03:05:00Z
section: threat-brief
tags: [ics, plc, cyberav3ngers, water, energy, cisa]
layout: feature
accent: red
kicker: "Threat Brief"
pointsTitle: "What matters"
points:
  - "The group rewrote control and safety logic on internet-exposed controllers, silencing alarms and blinding operators to unsafe conditions."
  - "More than 65 servers on European VPS hosts staged the campaign across 11 ports over 18 months."
  - "No product flaw is involved: the controllers were left reachable from the internet."
  - "Take PLCs, HMIs and engineering workstations off the public internet and hunt the listed indicators."
affects:
  - name: "Rockwell Automation"
  - name: "Schneider Electric"
  - name: "Siemens"
image:
  file: "attack-chain.png"
  alt: "Flow chart of the CyberAv3ngers attack chain, from CIP protocol probing to tampering with control logic and HMI and SCADA displays"
  caption: "Image: Palo Alto Networks Unit 42"
sources:
  - url: "https://unit42.paloaltonetworks.com/cyberav3ngers-ics-attacks/"
    title: "The Evolution of CyberAv3ngers Water and Wastewater Systems Targeting"
    publisher: "Palo Alto Networks Unit 42"
  - url: "https://www.cisa.gov/news-events/cybersecurity-advisories/aa26-097a"
    title: "Iranian-Affiliated Cyber Actors Exploit Programmable Logic Controllers Across US Critical Infrastructure"
    publisher: "CISA"
related: [security]
---

Three years ago, the group calling itself CyberAv3ngers left a political message on the screens of water-system controllers. The machines kept running, and the damage was mostly embarrassment. [Unit 42's new research](https://unit42.paloaltonetworks.com/cyberav3ngers-ics-attacks/), published on 30 November, shows how far the operation has moved since then: the same actors now connect to controllers that face the open internet, pull down their project files, and rewrite the logic that keeps physical processes inside safe limits.

The group, tracked as TGR-STA-1128 and also known as Storm-0784, is affiliated with Iran. Its targets in this campaign were water and wastewater systems in the United States and energy organisations in the United Kingdom. The change is not just one of scale. Defacing a display annoys an operator; rewriting the instructions a controller runs can let a pump, a valve or a chemical dosing process drift into dangerous territory while the screens in the control room still show normal readings.

## From graffiti to safety logic

The turning point is what the intruders do once they are connected. According to the research, they extract the project file from a controller, then change or delete parts of it — including reusable code modules known as add-on instructions — and alter the values shown on human-machine interfaces and supervisory control and data acquisition displays.

[CISA's advisory AA26-097A](https://www.cisa.gov/news-events/cybersecurity-advisories/aa26-097a), first published in April 2026 and updated in July, describes the same pattern from the victims' side: the changes disabled shutdown and alarm logic, so systems could enter unsafe conditions without warning the people watching them. At one US site, investigators found a project file that kept the normal ladder logic for downstream functions but added instructions that overrode the settings holding safe operating parameters.

```markdown
stats
wide: true
caption: "Figures from Unit 42's research, published 30 November 2026"
items:
  - value: "65+"
    label: "Attacker hosts"
    note: "Across 11 distinct ports"
    tone: "red"
  - value: "18"
    label: "Months of activity"
    note: "February 2025 to August 2026"
    tone: "red"
  - value: "4,423"
    label: "Probes in one day"
    note: "24 November 2025, 16 organisations"
    tone: "yellow"
  - value: "11"
    label: "Certificates alike"
    note: "Only 11 such RDP certificates exist online"
    tone: "blue"
```

## No flaw to patch — the door was open

Nothing in this campaign depends on a software bug, and no CVE applies. The controllers were simply reachable from the internet, a configuration error rather than a product defect. Once the attackers found an exposed device, they connected with the vendors' own engineering software — the same tools a legitimate integrator would use — which makes the traffic look like authorised engineering work.

The ports they aimed at are the ordinary ones for industrial automation: EtherNet/IP on 44818, Siemens' ISO-TSAP on 102, Modbus on 502, and remote desktop on 3389. CISA's advisory lists the same set, and adds port 22 on modems. The affected controllers span several major brands, including Rockwell Automation, Schneider Electric and Siemens models.

```markdown
timeline
title: "How the campaign grew"
items:
  - date: "Nov 2023"
    title: "Splash-screen defacements"
    body: "The group replaces HMI screens at US water sites with an ideological message."
  - date: "Jan 2025"
    title: "First server fleet goes live"
    body: "Cluster 1 starts running in the Netherlands and stays active for 13 months."
  - date: "24 Nov 2025"
    title: "Coordinated scan"
    body: "Nine hosts issue 4,423 probes at 16 organisations in a single day."
  - date: "Mar–Jul 2026"
    title: "A new vendor system each month"
    body: "A dedicated workstation adds OPC-UA, engineering consoles, EtherNet/IP and a SCADA gateway in turn."
  - date: "Jul 2026"
    title: "Clusters go dark"
    body: "The observed infrastructure winds down, though one host was still active at publication."
```

## A rented fleet, built to last

Unit 42 traced the operation to a stable set of servers leased from European virtual private server providers, including BelCloud, Ultahost, MivoCloud, CDNEXT, WorldStream and M247. The same hosting operators reappear across separate waves of activity, which points to one coordinated actor rather than copycats.

The infrastructure was built in clusters. The first, in the Netherlands, ran a commercial engineering workstation environment for 13 months across at least nine addresses. A second cluster of eight identical machines was cloned from a single disk image and split between the Netherlands and Bulgaria. A standalone workstation in Switzerland was assembled one vendor system at a time between March and July 2026: an OPC-UA discovery server in March, engineering consoles in April, EtherNet/IP in May, and a SCADA gateway in June.

```markdown
gallery
columns: 1
wide: true
caption: "The actor's staged infrastructure, with clusters in the Netherlands, Bulgaria and Switzerland"
items:
  - file: "infrastructure.png"
    alt: "Diagram of the actor's staged infrastructure, with clusters in the Netherlands, Bulgaria and Switzerland"
    caption: "Image: Palo Alto Networks Unit 42"
```

The most durable clue for defenders is not an address — the servers rotate and go offline quickly — but a certificate. The actor's hosts served a self-signed remote desktop certificate with the subject name WIN-UIFT12B70G4, and Unit 42 found only 11 such certificates anywhere on the internet. Each host regenerated its own copy, so the fingerprints differ, but the shared name betrays a common Windows image deployed across the whole fleet. A standing watch on certificate transparency for that name, and for the second name DESKTOP-BOE5MUC, will surface a freshly provisioned host in the short window before it is rotated away.

```markdown
chart
type: "bar"
title: "Hosts seen running each service"
unit: "hosts"
source: "Unit 42"
labels: ["MSMQ (1801)", ".NET Remoting", "RDP (3389)", "CIP identity"]
series:
  - name: "Hosts"
    values: [17, 15, 8, 6]
```

## What operators should do now

```markdown
callout
tone: "red"
title: "No patch fixes this"
body: |
  The exposure itself is the flaw. A controller that answers from the public internet can be reached by anyone with the vendor's engineering software, and no update changes that. Removing the exposure is the fix.
```

```markdown
steps
title: "Cut the exposure and hunt the signs"
items:
  - title: "Take controllers off the internet"
    body: "Remove PLCs, HMIs and engineering workstations from direct public routing. Reach them through a secure gateway with strict multi-factor authentication instead."
  - title: "Turn on protocol security"
    body: "Enable Common Industrial Protocol security where the device supports it, and follow each vendor's hardening guidance for the models in use."
  - title: "Segment the OT network"
    body: "Separate operational technology from IT networks and from the internet, so a single exposed device cannot become a path into the plant."
  - title: "Hunt the indicators"
    body: "Watch for the certificate names WIN-UIFT12B70G4 and DESKTOP-BOE5MUC, non-standard remote desktop ports, and the addresses listed below."
```

The risk is not only the disruption already seen. Unit 42 notes that the actor pre-positions replacement clusters months in advance and clones master disk images, so capacity can be rebuilt quickly. For water and energy operators, the practical lesson is simple: a controller that the internet can reach is a controller anyone can operate.

```markdown
details
title: "Indicators to hunt"
body: |
  Defanged addresses from Unit 42 and CISA advisory AA26-097A. Check logs for these, then vet before blocking.

  - 185.82.73[.]161, .162, .164, .165, .167, .168, .170, .171, .175 (Cluster 1, Netherlands)
  - 175.110.121[.]39, .41, .42, .107, .108 (Cluster 2A, Netherlands)
  - 88.80.150[.]199, .200, .202 (Cluster 2B, Bulgaria)
  - 141.11.164[.]153 (engineering workstation, Switzerland)
  - 185.225.17[.]225 (active EtherNet/IP host)
  - RDP certificate subject CN=WIN-UIFT12B70G4, and CN=DESKTOP-BOE5MUC
  - RDP certificate SHA-256 (WorldStream): 6641e154aeabb9bd9a19ac385a90233c177541635f8c1d873365f434c580d4aa
  - RDP certificate SHA-256 (BelCloud): 8a4dda1f502269be2d2c21ad97fdbe732a8bb17936c04eb75ed680c553178529
```
