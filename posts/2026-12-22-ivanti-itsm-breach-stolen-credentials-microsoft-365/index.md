---
title: "Ivanti ITSM breach: stolen credentials used in Microsoft 365"
summary: "Ivanti suspended its cloud ITSM service on 21 December 2026 after attackers took integration credentials and used some in customer Microsoft 365 sign-ins."
date: 2026-12-22T00:57:00Z
section: breach-watch
tags: [data-breach, api-keys, microsoft]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Ivanti suspended cloud ITSM on 21 December 2026 and its status page still showed the service down late that day."
  - "Attackers reached a database of integration credentials customers had shared with the hosted service desk."
  - "Harvested secrets were used in Microsoft 365 sign-ins for a limited number of customer environments."
  - "Application secrets sign in without a user password or a multi-factor prompt, so rotation cannot wait."
  - "Ivanti says a handful of customers may have data affected and has contacted them directly."
affects:
  - { name: "Ivanti" }
  - { name: "Microsoft 365", logo: microsoft }
sources:
  - url: https://thehackernews.com/2026/12/ivanti-takes-cloud-itsm-offline-after.html
    title: "Ivanti Takes Cloud ITSM Offline After Attackers Use Stolen Credentials to Access Microsoft 365"
    publisher: "The Hacker News"
  - url: https://status.ivanticloud.com/
    title: "Ivanti Cloud Status"
    publisher: "Ivanti"
related: [security]
---

Ivanti took its cloud-hosted IT Service Management service offline on 21 December 2026 after attackers reached a database of credentials that customers had shared with the platform. The status page was still repeating the suspension notice late on 21 December, with no restoration estimate.

The damaging part is not the outage. Some of the harvested credentials have already been used against customer environments, including sign-ins to Microsoft 365 seen by Nomios UK, a security firm and Ivanti partner that monitors customer tenants. Ivanti says it knows of only a handful of customers whose data may have been affected and has contacted them directly, and whether data was actually taken has not been established.

## Why these secrets bypass the usual defences

The stolen credentials belong to integrations, the connections between the hosted service desk and a customer system such as email or a directory. An integration authenticates as an application with its own secret. Whoever holds a valid secret can sign in as that application, with no user password to guess and no multi-factor prompt to approve or deny.

Nomios said monitoring picked up misuse from about 01:38 UTC on 20 December: failed and successful sign-ins using application credentials against Microsoft Entra applications tied to Ivanti ITSM integrations. Where sign-ins succeeded, Microsoft Graph requests followed for directory information and other resources within reach. The access went no further than the permissions each application already held, which makes the permission list the blast radius.

```compare
wide: true
columns:
  - title: "What the secret unlocks"
    tone: red
    icon: key
    items:
      - "Sign-in as the integration application"
      - "Mail access where the app can read or send"
      - "Directory listings where the app can read users"
      - "No user password or multi-factor prompt"
  - title: "What limits the damage"
    tone: green
    icon: shield-check
    items:
      - "Only permissions already granted to the app"
      - "Rotation that invalidates the old secret"
      - "Sign-in logs that show unusual applications"
      - "Narrower permissions after the incident"
```

## Four days from outage to suspension

```timeline
title: "How the incident unfolded"
items:
  - date: "17 Dec 2026"
    title: "First suspicious activity"
    body: "Ivanti now dates the earliest suspicious activity to 17 December, in its WAZ cloud region."
    tone: red
  - date: "19 Dec 2026"
    title: "WAZ access cut"
    body: "After a global VPN outage, Ivanti cuts access to WAZ environments to protect customer environments."
  - date: "20 Dec 2026"
    title: "Secrets replayed in Microsoft 365"
    body: "Nomios sees failed and successful application sign-ins from about 01:38 UTC, followed by Microsoft Graph requests. Activity reaches other environments."
  - date: "21 Dec 2026"
    title: "Cloud ITSM suspended"
    body: "Ivanti proactively suspends the ITSM service to contain the incident and gives no restoration date. Disaster recovery switching was not an option."
```

How the attackers got into the credential database has not been established in the reporting so far. Ivanti does not currently believe a zero-day flaw was involved, and attributes the activity to automated tooling without publishing evidence for that assessment. Suspicious sign-ins initially came from Hong Kong, China and Singapore, and the advisory lists 23 suspected malicious addresses; an address match alone does not confirm a compromise.

## What customers should do now

Waiting for the service to return is the wrong order. A secret copied before the suspension stays valid in the customer tenant until it is rotated there, regardless of whether Ivanti ITSM is up or down.

```steps
title: "Steps for Ivanti cloud ITSM customers"
items:
  - title: "List every shared integration credential"
    body: "Start with email and identity connectors, then directory, business and infrastructure integrations. The advisory rotation list covers 30 credential types."
  - title: "Rotate secrets and kill the old values"
    body: "Regenerate application secrets, API keys and service-account credentials shared with the hosted service, then confirm the old values no longer authenticate."
  - title: "Hunt sign-ins from 17 December onward"
    body: "Check application sign-ins and Microsoft Graph activity, especially apps holding mail read and write, mail send, or directory read permissions."
  - title: "Cut permissions and preserve logs"
    body: "Reduce each application to the permissions it needs, keep sign-in and audit logs for the investigation, and block address ranges that should never call the tenant."
```

The question that decides the size of this incident is not when ITSM returns. It is how many customer secrets were in the database, how many were replayed before rotation, and what the successful Graph requests returned. Ivanti has not published those numbers yet.
