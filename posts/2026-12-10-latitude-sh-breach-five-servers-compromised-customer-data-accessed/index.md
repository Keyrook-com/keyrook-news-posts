---
title: "Latitude.sh breach: five customer servers compromised, customer data accessed"
summary: "Megaport said on 9 December that attackers reached 20 customer servers at its Latitude.sh hosting unit and compromised five, and that a back-office database holding limited customer data appears to have been accessed."
date: 2026-12-10T01:05:00Z
section: breach-watch
tags: [data-breach, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
points:
  - "Attackers reached 20 physical customer servers at Latitude.sh and compromised five of them, Megaport said on 9 December."
  - "A back-office database holding limited customer information appears to have been accessed; the full scope is still being checked."
  - "About 13,000 of more than 16,000 customer servers have been reviewed so far, and 3,000 are still being examined."
  - "Customers should change root passwords, review SSH keys and rotate secrets stored on affected servers."
affects:
  - { name: Latitude.sh }
  - { name: Megaport }
image:
  file: "server-racks.jpg"
  alt: "Rows of server racks in a data centre"
  caption: "Image: NOIRLab"
sources:
  - url: https://www.bleepingcomputer.com/news/security/bare-metal-host-latitudesh-breach-led-to-customer-server-hacks/
    title: "Bare metal host Latitude.sh breach led to customer server hacks"
    publisher: "BleepingComputer"
  - url: https://unchainedcrypto.com/megaport-discloses-latitude-sh-breach-a-day-after-a-user-said-wallets-were-drained/
    title: "Megaport Discloses Latitude.sh Breach a Day After a User Said Wallets Were Drained"
    publisher: "Unchained"
  - url: https://cointelegraph.com/news/megaport-confirms-5-latitudesh-servers-compromised-amid-crypto-theft-reports
    title: "Megaport Confirms Latitude.sh Server Breach Amid Crypto Theft"
    publisher: "Cointelegraph"
---

Megaport, the Australian network company, said on 9 December that attackers broke into Latitude.sh, the bare-metal hosting business it bought in November 2025, reaching 20 physical customer servers and compromising five. A back-office database holding limited customer information also appears to have been accessed.

The attack disrupted Latitude.sh services from 7 December. The company took its application programming interface offline that day, suspended access to virtual machines early on 8 December, and told customers to change root passwords, check SSH keys and rotate stored secrets. Megaport asked the Australian Securities Exchange to halt trading in its shares on 8 December after they fell sharply, then filed details of the incident on 9 December. The interface and customer portal were back online at 05:47 UTC on 9 December with limited functionality, but restoring virtual machines had not yet started.

```stats
wide: true
caption: "The breach in figures, from Megaport's filing"
items:
  - value: "20"
    label: "Physical customer servers accessed"
    tone: red
  - value: "5"
    label: "Servers confirmed compromised"
    tone: red
  - value: "13,000"
    label: "Servers reviewed of more than 16,000"
    tone: blue
  - value: "3,000"
    label: "Servers still being examined"
    tone: yellow
```

## What is confirmed — and what is not

```compare
wide: true
columns:
  - title: "Confirmed"
    tone: green
    icon: shield-check
    items:
      - "20 physical customer servers were accessed and five were compromised"
      - "A back-office database holding limited customer information appears to have been accessed"
      - "The customer portal and interface are back with limited functionality"
      - "Australia's Cyber Security Centre has been notified"
  - title: "Not confirmed"
    tone: yellow
    icon: warning
    items:
      - "Whether any customer funds were stolen"
      - "Exactly what customer data sat in the back-office database"
      - "How the attackers got in"
      - "Whether the 3,000 servers still being checked hold more victims"
```

Megaport said it has contacted the customers it believes were affected, reset authentication keys and credentials as a precaution, and increased monitoring of its internal systems. The company said its core network runs on separate systems and was not affected, and that the suspended virtual machines account for about 0.3 percent of its compute revenue. It does not expect the incident to have a material effect on its operations or finances, though it cautioned that the forensic work will take time.

Separately, some Latitude.sh customers have reported cryptocurrency drained from wallets, and blockchain security researcher Chaofan Shou put his team's loss at nearly one million dollars. Megaport has not confirmed that any funds were stolen, and its filing does not mention cryptocurrency losses. The reports so far involve only wallets whose private keys were kept on a hosted server, a reminder to keep keys off machines that other people operate.

## What Latitude.sh customers should do

```steps
title: "If you host with Latitude.sh"
items:
  - title: "Change root passwords"
    body: "Change the root password on every server hosted with Latitude.sh, starting with the ones that hold anything sensitive."
  - title: "Review SSH keys"
    body: "Check authorised keys on each server for entries you did not add, and remove any you cannot account for."
  - title: "Rotate stored secrets"
    body: "Rotate API keys, tokens and other secrets stored on hosted servers, and treat any private key kept on a server as exposed."
  - title: "Watch for suspicious activity"
    body: "Look for unexpected logins, new accounts and outbound connections, and report anything odd to Latitude.sh support."
```

## How the incident unfolded

```timeline
title: "How the incident unfolded"
items:
  - date: "7 Dec 2026"
    title: "Services go offline"
    body: "Latitude.sh takes its interface offline after detecting a cyberattack, disrupting the management platform and virtual machines."
  - date: "8 Dec 2026"
    title: "Virtual machines suspended, trading halted"
    body: "Access to virtual machines is suspended and customers are told to rotate credentials. Megaport requests a trading halt after its shares fall."
  - date: "9 Dec 2026"
    title: "Breach confirmed in a market filing"
    body: "Megaport tells the exchange that 20 servers were accessed and five compromised, and that a back-office database appears to have been accessed. The portal returns with limited functionality at 05:47 UTC."
```

No group has claimed the attack, and neither Megaport nor Latitude.sh has said how the attackers got in. With 3,000 servers still to examine, the count of affected customers may still rise, and the back-office database means some customer details may have been exposed even for customers whose servers were untouched.
