---
title: "Exalate Cloud breach exposed integration credentials, tokens revoked"
summary: "Exalate restored Zendesk sync on 20 December 2026 after a 16 December cloud breach exposed customer integration credentials. Jira Cloud and Salesforce links were still down."
date: 2026-12-21T00:56:00Z
section: breach-watch
tags: [data-breach, api-keys, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "An intruder reached part of Exalate Cloud on 16 December 2026; database access ran into 17 December."
  - "Exposed material included credentials Exalate uses to connect to customer systems, plus synced ticket content."
  - "Atlassian, Salesforce, ServiceNow and Zendesk disabled Exalate apps and revoked related access tokens."
  - "Zendesk sync was restored on 20 December; Jira Cloud and Salesforce were still unavailable that evening."
  - "Do not uninstall the app or package while it is disabled, Exalate warns. Audit logs from 16 December instead."
affects:
  - { name: "Exalate Cloud" }
  - { name: "Jira Cloud" }
  - { name: "Salesforce" }
  - { name: "Zendesk" }
sources:
  - url: https://status.exalate.com/incidents/l5vdzxzzg0pr
    title: "Security incident affecting Exalate Cloud"
    publisher: "Exalate Status"
  - url: https://community.exalate.com/t/exalate-cloud-security-incident-frequently-asked-questions/8659
    title: "Exalate Cloud security incident: Frequently Asked Questions"
    publisher: "Exalate Community"
related: [security]
---

Exalate restored its Zendesk integration on the evening of 20 December 2026, four days after an intruder reached part of the hosting environment behind Exalate Cloud. Jira Cloud and Salesforce synchronisation were still unavailable in that update, and the company had given no confirmed time for their return.

The incident is not a flaw in Jira, Salesforce, ServiceNow or Zendesk themselves. It is a breach at the connector between them. Exalate keeps tickets, cases and requests in step across platforms, so each customer node held credentials with the permissions of that integration. When the hosting environment was reached, those credentials had to be treated as exposed, and four platform owners cut the connection.

## What the intruder could reach

Exalate says unauthorised access began on 16 December 2026 and was recognised as a security incident at 07:29 CET on 17 December, after an alert the previous evening had first been assessed as a service outage. Database access ran from 19:27 CET on 16 December to 05:47 CET on 17 December. Between 22:59 and 03:03 that night, a full backup of each affected node was created on Exalate systems at the intruder's instruction.

The company says it has found no evidence that a backup was copied out of its environment, and no evidence that node data was modified or deleted. It is still treating the data as at risk. That is the right posture: a backup created by an intruder is not reassurance, even when exfiltration has not been proved.

```stats
wide: true
caption: "Exalate Cloud incident, as disclosed by the company"
items:
  - value: "16 Dec"
    label: "Hosting environment reached"
    note: "Database access 19:27 CET to 05:47 CET on 17 Dec"
    tone: red
  - value: "4"
    label: "Platforms that cut Exalate off"
    note: "Atlassian, Salesforce, ServiceNow and Zendesk"
    tone: yellow
  - value: "20 Dec"
    label: "Zendesk sync restored"
    note: "Jira Cloud and Salesforce still down that evening"
    tone: blue
```

For every organisation using Exalate Cloud, the node was part of the accessed environment, the company says. The material concerned includes the credentials Exalate uses to connect to a customer system, names and email addresses of people appearing in synchronised items such as reporters, assignees and commenters, any personal data inside the synchronised content, and the node's connection settings and sync-rule scripts.

A node does not hold only the items touched during the incident. For each synchronised issue it keeps the latest version sent and the latest version received, with the fields the sync rules exchange, for as long as the issue stays synchronised. Attachment details can be present, and files from a pending or failed synchronisation may have remained on the node. Encryption at rest does not answer this, Exalate notes, because the intruder had valid database credentials. Stored connection credentials were encrypted too, and are still being treated as exposed.

## Why token revocation was only the first step

Anyone holding an integration credential has the permissions of that integration, including reading and modifying whatever it can reach, until the credential is revoked. For Jira Cloud the exposed secret is the app installation shared secret. Elsewhere it can be OAuth tokens and client secrets, API keys or personal access tokens configured in Exalate.

Atlassian, Salesforce, ServiceNow and Zendesk have revoked the related access tokens on their platforms. Exalate says it closed the identified access routes, disabled exposed keys under its control, began replacing credentials across the hosting environment, preserved logs and evidence, and released Exalate Classic 5.39.1 as a security update for cloud nodes. Self-hosted installations were not part of the accessed environment. Table Grid does not run on Exalate Cloud either, but Atlassian disabled all Exalate Jira Cloud apps as a precaution from 18 December.

```timeline
title: "From intrusion to partial restoration"
items:
  - date: "16 Dec 2026"
    title: "Cloud hosting reached"
    body: "Database access begins at 19:27 CET. A full node backup is created overnight at the intruder's instruction."
    tone: red
  - date: "17 Dec 2026"
    title: "Incident recognised"
    body: "Exalate identifies the security incident at 07:29 CET, closes access routes and notifies affected customers."
  - date: "18 Dec 2026"
    title: "Platforms revoke tokens"
    body: "Atlassian and Salesforce disable Exalate apps. ServiceNow and Zendesk are also cut off as a precaution."
  - date: "20 Dec 2026"
    title: "Zendesk restored"
    body: "Zendesk sync returns at 20:34 CET after re-authorisation. Jira Cloud and Salesforce remain unavailable."
    tone: green
```

## What affected teams should do now

```steps
title: "Steps before reconnecting an Exalate integration"
items:
  - title: "Do not uninstall anything yet"
    body: "Exalate says the Jira Cloud, Zendesk and ServiceNow apps and the Salesforce package cannot be reinstalled while disabled. Uninstalling can strand the configuration."
  - title: "Audit from 16 December onward"
    body: "Review Jira, Salesforce, ServiceNow and Zendesk logs for activity by the Exalate integration user that cannot be accounted for, and report it through the support portal."
  - title: "Treat every held credential as exposed"
    body: "Replace OAuth secrets, API keys and personal access tokens configured in Exalate for other platforms, following the platform-specific status instructions."
  - title: "Re-authorise only through the node"
    body: "For restored Zendesk links, sign in to the Exalate node or workspace, re-authorise as a Zendesk admin, then test with a single ticket before resuming normal sync."
  - title: "Warn staff about targeted phishing"
    body: "Names, email addresses and ticket content cannot be recalled. Exalate says it will never ask anyone to share credentials, tokens or passwords."
```

One limit should be kept in view. A clean audit log does not prove that nothing was read. Exalate itself notes that Jira audit logs record changes rather than reads, so a search through the app would not normally appear there. Teams that synchronised sensitive cases should therefore ask Exalate for the list of issues stored for their node, assess whether their own regulator or affected people must be notified, and keep a manual fallback for ticket handoffs until each platform re-enables the app.

Exalate has promised a preliminary root-cause analysis on 21 December 2026 and a deeper one on 30 December. Until the first of those explains how valid database credentials were obtained, reconnecting a sync should be treated as a controlled restoration, not as an all-clear.
