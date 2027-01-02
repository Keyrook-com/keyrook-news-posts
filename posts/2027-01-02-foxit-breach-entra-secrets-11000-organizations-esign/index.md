---
title: "Foxit breach exposes Entra secrets for 11,000 organizations"
summary: "Foxit said on 1 January 2027 that sign-on data for about 11,000 organizations may have been accessed, with 920 eSign accounts also entered."
date: 2027-01-02T00:58:00Z
section: breach-watch
tags: [data-breach, api-keys, passwords]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Foxit widened its breach disclosure on 1 January 2027 to eSign, Foxit Account and internal systems."
  - "Sign-on configuration for about 11,000 customer organizations may have been accessed."
  - "An estimated 4,500 to 5,000 organizations may have had identity provider credentials exposed."
  - "At least 114 organizations reported actual or attempted unauthorized use of credentials."
  - "Foxit found unauthorized access to 920 eSign accounts, most of them trial accounts."
  - "Admins must delete Entra directory sync secrets; users should change Foxit passwords now."
affects:
  - name: "Foxit Admin Console"
  - name: "Foxit eSign"
  - name: "Microsoft Entra ID"
image:
  file: "foxit-document-platform.webp"
  alt: "Foxit document productivity platform artwork"
  caption: "Image: Foxit"
sources:
  - url: https://www.businesswire.com/news/home/20270101193880/en/Foxit-Provides-Update-on-Cybersecurity-Incident-Investigation-Identifies-Additional-Affected-Services
    title: "Foxit Provides Update on Cybersecurity Incident; Investigation Identifies Additional Affected Services"
    publisher: "Business Wire"
  - url: https://www.foxit.com/support/security-advisories/
    title: "Security Advisory: Coordinated Cyberattack Affecting Foxit Systems, Including Foxit Admin Console"
    publisher: "Foxit"
  - url: https://breachnews.com/breaches/foxit-admin-console-breach-entra-secrets/
    title: "Foxit Admin Console Breach Exposes Microsoft Entra Secrets"
    publisher: "BreachNews"
related: [security]
---

Foxit has widened its breach disclosure well beyond the Admin Console flaw it first described on 31 December 2026. In an update published on 1 January 2027, the document software company said investigators have also found unauthorized activity involving Foxit eSign, Foxit Account and certain internal systems. The incident is not yet fully contained, and Foxit is still working out its full extent.

The numbers are now concrete. Sign-on configuration information for approximately 11,000 customer organizations may have been accessed. Within that group, an estimated 4,500 to 5,000 organizations may have had identity provider credentials exposed. At least 114 organizations have already reported actual or attempted unauthorized use of credentials, and Foxit is prioritizing outreach to them. Separately, Foxit identified unauthorized access to 920 eSign accounts, about 889 of them trial accounts.

```stats
wide: true
caption: "Foxit figures published on 1 January 2027"
items:
  - value: "11,000"
    label: "Organizations possibly accessed"
    note: "Sign-on configuration information"
    tone: red
  - value: "4,500-5,000"
    label: "May have credentials exposed"
    note: "Identity provider secrets and settings"
    tone: red
  - value: "920"
    label: "eSign accounts entered"
    note: "About 889 were trial accounts"
    tone: yellow
```

## A hotfix that does not revoke stolen keys

The original entry point was a cross-tenant authorization vulnerability in Foxit Admin Console. In plain terms, a boundary that should keep one customer's integration settings invisible to others failed, and attackers reached settings and credentials that were never theirs. Foxit detected unusual activity on 29 December, deployed an emergency hotfix on 30 December, blocked known attacker addresses on 31 December and began notifying customers the same day. Linked unauthorized activity reaches back to 24 November 2026.

The catch, stated plainly by Foxit, is that the hotfix does not revoke credentials already exposed. A stolen Microsoft Entra ID client secret keeps working until its owner deletes it. That is why the customer action list matters more than the patch announcement: the hole is closed, but copies of the keys may still be in circulation.

Security firm Huntress watched the stolen secrets being used. On 31 December, between 07:18 and 07:34 UTC, one address, 149.88.98.71, made 591 sign-ins to Foxit applications across 100 tenants. It first tested each secret against Microsoft Graph, then requested tokens for services including Azure Resource Manager, Key Vault, Storage and Exchange Online where the secret worked. Requesting a token does not by itself prove data was read, and Huntress has not confirmed what the tokens were used to access. Most Foxit setups can read directory information such as users, groups and memberships, which alone is useful reconnaissance.

## What else was reached

Foxit listed the categories involved so far: customer names and email addresses, integration credentials for Microsoft, Google, Okta and other identity providers, API keys for services including eSign, sign-in tokens tied to Foxit Account, and documents stored in certain eSign accounts. It is still investigating whether customer passwords or password-related information was accessed, while confirming that no eSign or eSign Genie passwords have been compromised. Internal systems containing employee information and authentication credentials were also entered, and Foxit has not finished reviewing affected documents and systems.

On the eSign side, investigators confirmed 52 unauthorized document downloads, all from internal Foxit test accounts, and none contained customer information. Unauthorized use of certain API credentials is confirmed, with more file-access activity still being examined. For Foxit Account, email addresses and certain sign-in tokens were accessed, tokens are being invalidated, and the number of affected accounts is not yet determined.

```compare
wide: true
columns:
  - title: "Confirmed by Foxit"
    tone: red
    icon: warning
    items:
      - "About 11,000 organizations possibly accessed"
      - "920 eSign accounts entered without permission"
      - "114 organizations report credential misuse attempts"
      - "Incident not yet fully contained"
  - title: "Still under investigation"
    tone: yellow
    icon: info
    items:
      - "Whether customer passwords were accessed"
      - "Full count of affected Foxit Account users"
      - "What internal documents contain"
      - "How many API keys were exposed in total"
```

## What administrators must do now

Every Admin Console customer using Entra directory synchronization should act, even with no sign of suspicious activity, because a held secret may simply be unused so far. Delete all client secrets used for Foxit directory sync, including older and replacement secrets, in the Entra admin center under App registrations and Certificates and secrets. Do not create a new secret or resume synchronization until Foxit confirms it is safe.

Then review the logs before they expire. Export and preserve authentication and audit logs, check service principal sign-ins for the Foxit application, and look for the known attacker address and any other unexpected activity. Review the application's permissions too: an app holding an Azure role, mail permissions or any write permission deserves a priority investigation of its activity in Entra audit logs, Microsoft Graph activity logs and the Azure Activity Log.

For SAML single sign-on, review the configuration with the identity provider administrator and replace affected credentials; deleting the sync secret does not by itself disable SAML sign-in. For Google, Okta and other integrations, revoke any credential that may have been exposed, pause the integration, and contact Foxit before reconnecting.

## What individual users should do

Foxit recommends changing Foxit Account passwords immediately, plus separate eSign or legacy eSign Genie passwords where those exist. Go directly to the Foxit website rather than following links in unsolicited messages, use a new unique password for each account, change the same password anywhere it was reused, and turn on multi-factor authentication where available. A password change alone may not invalidate previously issued sign-in tokens, which Foxit says it is working to invalidate.

Organizations using the eSign API should revoke and replace existing API keys and associated access tokens, review account activity for unexpected access or document downloads, and preserve records of anything suspicious. Foxit says it will never ask for a password or authentication codes, so any message doing so in its name is a trap built on real breach anxiety.

```steps
title: "Foxit breach checklist"
items:
  - title: "Delete Entra directory sync secrets"
    body: "Remove every Foxit directory sync client secret, including older and replacement ones, and wait for Foxit clearance before creating a new secret."
  - title: "Preserve and review sign-in logs"
    body: "Export authentication and audit logs before retention expires, then check service principal sign-ins for 149.88.98.71 and other unfamiliar activity."
  - title: "Replace SAML and other integration credentials"
    body: "Review single sign-on with the identity provider admin, and revoke possibly exposed Google or Okta credentials before reconnecting anything."
  - title: "Change Foxit passwords and enable MFA"
    body: "Update Foxit Account and eSign passwords through the official site, fix reused passwords elsewhere, and turn on multi-factor authentication."
  - title: "Rotate eSign API keys"
    body: "Revoke and replace eSign API keys and access tokens, then review document access and downloads for anything unexpected."
```

Foxit has submitted preliminary notifications to regulators and says more customer notifications will follow as the investigation progresses. Until containment is declared, the safe assumption for any organization that connected Foxit to its identity provider is simple: treat the integration credential as stolen, delete it, and prove from logs that nobody used it.

```faq
items:
  - summary: "Does the hotfix make customers safe?"
    body: "No. Foxit says the hotfix closes the Admin Console flaw but does not revoke credentials already exposed. Owners must delete Entra sync secrets and replace other affected credentials themselves."
  - summary: "How many organizations are affected?"
    body: "Sign-on configuration for about 11,000 organizations may have been accessed, with an estimated 4,500 to 5,000 possibly having identity provider credentials exposed. At least 114 report credential misuse or attempts."
  - summary: "Were eSign documents downloaded?"
    body: "Foxit confirmed 52 unauthorized downloads, all from internal test accounts with no customer information. It identified unauthorized access to 920 eSign accounts and is still examining file access."
  - summary: "Should ordinary Foxit users change passwords?"
    body: "Yes. Foxit recommends changing Foxit Account and any separate eSign passwords now, using unique passwords, fixing reuse elsewhere and enabling multi-factor authentication where available."
```
