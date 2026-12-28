---
title: "Frappe Cloud breach: rotate every credential again after new server access"
summary: "Frappe said on 28 December 2026 that sites from a Virginia server are back after fresh unauthorised access, and told customers to repeat password and key rotation."
date: 2026-12-28T00:56:00Z
section: breach-watch
tags: [data-breach, api-keys, passwords]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Frappe found unauthorised access to its f4-virginia server and switched it off on 27 December 2026."
  - "Sites from that server returned on a new server on 28 December, with database passwords changed by Frappe."
  - "Customers on f4-virginia must reset all user passwords and replace connected API keys again, even after earlier rotation."
  - "The wider 23 December attack collected credentials stored on customer sites, mainly hunting AI provider API keys."
  - "Frappe asks every Frappe Cloud customer to treat stored credentials as compromised, notified or not."
affects:
  - name: "Frappe Cloud"
sources:
  - url: https://docs.frappe.io/cloud/security-incident-2026-12-23
    title: "Security Incident 2026-12-23"
    publisher: "Frappe"
related: [security]
---

Frappe said on 28 December 2026 that active sites from its f4-virginia server are back online on a new server, after unauthorised access forced the company to switch that server off on 27 December. The update, posted at 1:30am India time, carries an instruction that is easy to miss: customers whose sites were on f4-virginia should reset every user password, change the site encryption key and replace the API keys of connected services again, even if that work was already done before the server was taken offline.

Frappe changed the database passwords of the restored sites itself, and asked owners to check their data, especially changes made from 26 December, because recovery of every change is not yet confirmed. Sites that do not open, or records that are missing, should go to support by ticket rather than being dropped or migrated.

```timeline
title: "How the Frappe Cloud incident unfolded"
items:
  - date: "23 Dec 2026"
    title: "Attacker reaches internal systems and customer sites"
    tone: red
    body: "Flaws in Frappe software were exploited, and credentials stored on customer sites were collected across regions."
  - date: "24 Dec 2026"
    title: "Administrator credentials reset"
    tone: yellow
    body: "Frappe reset Administrator passwords, API keys and sessions, and logged out Frappe Cloud and support users."
  - date: "26 Dec 2026"
    title: "Password guessing against customer sites"
    tone: yellow
    body: "About 50 sites were targeted with weak-password guesses on 24 December, with one confirmed compromise."
  - date: "27 Dec 2026"
    title: "Virginia server switched off"
    tone: red
    body: "Unauthorised access was found on f4-virginia, and sites on it went offline for checks and hardening."
  - date: "28 Dec 2026"
    title: "Sites restored, rotation to be repeated"
    tone: green
    body: "Active sites returned on a new server. Passwords, encryption keys and connected API keys must be replaced again."
```

## A credential harvest, aimed at AI keys

The server shutdown is the latest turn in an incident Frappe first disclosed on 23 December, when an attacker exploited vulnerabilities in its software to reach internal systems, Frappe Cloud infrastructure and customer sites. Frappe says the collection that followed was highly automated, appears to have been driven by AI agents using a tool similar to the ARTEX attack framework, and was aimed mainly at API keys for AI providers such as OpenAI and Anthropic.

The exposure list is broad: credentials in site configuration and bench environment variables, passwords, API keys, API secrets and tokens stored inside sites, site encryption keys, GitHub tokens linked to Frappe Cloud, and third-party integration credentials for AI services, payment gateways, email and cloud storage. Frappe says further activity, including unauthorised logins and newly created API keys, was seen on fewer than 10 customer sites, and that there is no indication so far that business data was the primary target. A forensic assessment is still running, and no detailed report has been published yet.

That is why the repeat-rotation instruction matters. A key replaced on 24 or 25 December was stored on infrastructure where fresh access was found on 27 December, so the replacement cannot be assumed clean for f4-virginia sites. The same logic applies to user passwords set during the first response.

## What every Frappe Cloud customer should do

```steps
title: "Rotation order for Frappe Cloud sites"
items:
  - title: "Revoke third-party keys at the provider first"
    body: "Start with AI providers, then payment, email, storage and code-hosting integrations. Deleting a key from a site does not invalidate it."
  - title: "Check usage and billing from 23 December"
    body: "Look for unexpected API consumption or charges, above all on AI provider accounts, and report anything odd to that provider."
  - title: "Change the site encryption key"
    body: "Use the dashboard action, and select the option that also resets API secrets and two-factor login where that is wanted."
  - title: "Reset every user password"
    body: "Team administrators can reset all passwords under Actions, then Security Actions. Warn users first, because no email is sent to them."
  - title: "Review site activity from 23 December"
    body: "Check the activity log for unfamiliar logins, new API keys or added scripts, and request access logs from Frappe if needed."
```

Frappe asks all customers to complete these measures for every site they manage, whether or not an individual notification arrives, and warns against changing the database password manually because that can break a site. Until the forensic report explains how the software flaws were reached and why access surfaced again on a Virginia server four days later, the safe assumption is the one Frappe itself gives: stored credentials may have been copied, and copied credentials stay usable until they are revoked.
