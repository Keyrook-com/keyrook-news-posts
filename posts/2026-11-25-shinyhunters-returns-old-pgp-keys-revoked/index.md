---
title: "ShinyHunters says it is back, but its proof uses keys it revoked"
summary: "ShinyHunters launched a new leak site on 23 November after arrests in three countries, signing messages with 2020 keys revoked in March 2026. The signatures prove access to old keys, not who runs the site now."
date: 2026-11-25T06:15:00Z
section: threat-brief
tags: [extortion, data-leaks, phishing]
points:
  - "A new Tor leak site appeared on 23 November, two months after arrests of alleged members."
  - "Two messages were signed with 2020 keys that were revoked in March 2026."
  - "The signatures show access to old keys, not that the same people are back."
affects:
  - name: "Oracle PeopleSoft"
image:
  file: "shinyhunters-leak-site.jpg"
  alt: "The word ShinyHunters in glowing blue letters on a dark background"
  caption: "Image: BleepingComputer"
sources:
  - url: https://www.bleepingcomputer.com/news/security/shinyhunters-resurfaces-after-fbi-arrests-uses-old-pgp-keys-as-proof/
    title: "ShinyHunters claims to return after FBI arrests, uses old PGP keys as proof"
    publisher: "BleepingComputer"
  - url: https://www.bleepingcomputer.com/news/security/fbi-arrests-another-suspected-shinyhunters-hacker-after-agency-breach/
    title: "FBI arrests another suspected ShinyHunters hacker after agency breach"
    publisher: "BleepingComputer"
related: [security]
---

ShinyHunters, the extortion group behind the September breach of the FBI's recruitment site, says it has returned. On 23 November it opened a new leak site on Tor, with messages in Russian and English announcing the comeback and denouncing a former member said to be cooperating with the police. BleepingComputer reported the return on 24 November, after checking the signatures on two messages posted on the site.

![The word ShinyHunters in glowing blue letters on a dark background](shinyhunters-leak-site.jpg "Image: BleepingComputer")

## What happened

The new site carries two messages signed with PGP keys from 2020 — one created in January of that year and used on the RaidForums hacking forum, the other from August 2020 and used on the Empire Market forum. BleepingComputer confirmed that both signatures check out against the public keys, and that one of the keys was also used to authenticate messages from the group as recently as August 2025. Whoever signed the new messages holds the private keys behind them.

That sounds like proof, but it is not proof of who is behind the site. Both 2020 keys were revoked in March 2026, when the group announced a replacement key and said the old ones would no longer be used. The November messages use the revoked keys to introduce yet another new key, and none of them is signed with the March 2026 replacement. The 2020 keys are also reported to have passed through many hands over the years, so holding one shows access to an old secret, not membership of the original group.

![A signed message on the new leak site announcing the group's return, in English](shinyhunters-return-message.jpg "Image: BleepingComputer")

> "We're finally back. A lot has happened recently, and there's still plenty going on right now."

The return follows two months of arrests. In September the group said it had broken into FBI systems through a flaw in Oracle PeopleSoft, the software behind the bureau's recruitment portal, and claimed to have taken data on current and former employees and applicants. Dutch police then confirmed the arrest of a 24-year-old Amsterdam man, identified in media reports as Pepijn van der Stap, known online as Umbreon. Another alleged member, known as Rey or Saif, was reportedly detained in Jordan and is said to be cooperating with investigators. Canadian cybersecurity executive Edward Dubrovsky was also arrested in Pennsylvania, in an extortion case investigators reportedly connect with the group. After the arrests, the group's main contact stopped answering messages, its Telegram account was deleted, and its old leak site went offline.

The new messages say Rey worked with the group before going his own way, setting up Telegram channels without approval, and that he has now been arrested and is "actively cooperating" with the authorities. They say the group has already replaced the key Rey used for its leak site, on the assumption it is compromised. The messages also mock Umbreon and Dubrovsky over their arrests. The operators say they will speak only through the new site and an Exploit hacking forum account they claim to have held since 2020, and that they plan a new content delivery network for hosting stolen data, leaving their old backup servers behind.

![A timeline from March to November 2026: the 2020 keys revoked, the FBI breach, three arrests, and the new leak site](timeline.png)

```chart
type: bar
title: People detained in the ShinyHunters investigation, by country
unit: people
source: https://www.bleepingcomputer.com/news/security/shinyhunters-resurfaces-after-fbi-arrests-uses-old-pgp-keys-as-proof/
labels: [Netherlands, Jordan, United States]
series:
  - name: People detained
    values: [1, 1, 1]
```

## What this means for you

The messages announce a return; they name no new victims and show no new stolen data. For most people the practical risk is not the site itself — it sits on Tor, where ordinary readers will never go — but the wave of copycat extortion that follows a famous name coming back. Expect emails claiming your data will be leaked unless you pay, or messages pretending to come from the group. A signed message is no guarantee either: when a key has been revoked and passed around for years, anyone holding a copy can sign with it.

There is also a lesson in how this unfolded. The September breach came through a flaw in software run by a contractor, not through the FBI's own front door — a reminder that the weakest link is often a supplier, and that a patch left unapplied can open the way to far bigger trouble.

## What to do

1. Never pay anyone who writes saying your data will be leaked. Payment does not delete stolen copies, and it marks you as someone who pays.
2. Do not reply, and do not click links or open attachments in the message. Report it as phishing in your email app, then delete it.
3. If a message names your employer, a school, or a service you use, tell that organisation through its official support or security contact — not by forwarding the threat to colleagues.
4. Turn on two-factor authentication for your email and other important accounts, and give every account its own password with a password manager.
5. Check whether your email address appears in known breaches, for example at [haveibeenpwned.com](https://haveibeenpwned.com), and change the password on any account that shows up.
