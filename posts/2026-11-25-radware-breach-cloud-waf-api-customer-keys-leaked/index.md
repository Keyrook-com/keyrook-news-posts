---
title: "Radware breach exposes customer cloud keys after internal WAF API left open online"
summary: "On 19 November 2026, an unauthorised party reached Radware's internal-only Cloud WAF management API, which was open online without a login. For some customers, AWS S3, Azure Blob and SFTP log-export keys may have been exposed."
date: "2026-11-25T01:30:00Z"
section: "breach-watch"
tags: ["radware", "breach", "cloud-waf", "aws", "azure", "api", "data-breach"]
points:
  - "An unauthorised party reached Radware's internal-only Cloud WAF management API on 19 November 2026. It was open online without authentication."
  - "For a subset of customers, log-export credentials for AWS S3, Azure Blob Storage or SFTP may have been accessed."
  - "WAF traffic inspection, certificates, end-user data and customer application traffic were not exposed, Radware says."
  - "Affected customers should rotate their log-export credentials and check cloud storage logs back to 19 November."
affects:
  - name: "Radware"
image:
  file: "radware-breach.jpg"
  alt: "Radware branding"
  caption: "Radware's Cloud WAF management API was reachable online without authentication. Image: BleepingComputer"
sources:
  - title: "Radware discloses breach exposing customer cloud access keys"
    publisher: "BleepingComputer"
    url: "https://www.bleepingcomputer.com/news/security/radware-discloses-breach-exposing-customer-cloud-access-keys/"
---

Radware, the application delivery and DDoS protection company, has told customers that an unauthorised party reached an internal management API for its Cloud WAF service on 19 November 2026 — and that the API was open to the public internet without asking for a login. Customer contact details may have been accessed, and for some customers, so were the credentials they use to send WAF logs into their own cloud storage. If you use Radware Cloud WAF, the credentials to rotate are the ones for AWS S3, Azure Blob Storage or SFTP log export.

![Radware branding](radware-breach.jpg "Image: BleepingComputer")

## What happened

The API in question manages Radware's Cloud WAF, the hosted web application firewall that sits in front of customer applications. It was meant to be internal-only. Instead, it was reachable from the public internet, and it did not require authentication — anyone who found it could call it without a username or password.

Radware describes what happened in its own root-cause report:

> On 19 November 2026, an unauthorized party accessed an internal-only Cloud WAF management API that was reachable from the Public Internet without requiring authentication.

Radware detected the access about 10 hours after it began, on the same day, 19 November. It then blocked the originating IP address, cut off external access to the internal API, and revoked and replaced all of its internal account credentials.

What was potentially accessed: customer contact details, and — for a subset of customers — the credentials configured for log export into their self-managed storage. That means AWS S3 access keys, Azure Blob Storage keys or SAS tokens, and SFTP credentials, depending on how each customer had set up log export.

What was not exposed, according to Radware: WAF traffic inspection, certificates, end-users' data, customer application traffic, and cloud DDoS services and data. The company says WAF traffic inspection and protection continued without interruption, and that it has found no evidence so far of changes to customer security policies or of access to customer application traffic.

The investigation is still open. Radware is still working out whether any of the exposed keys were actually used, and it has already received reports from customers about AWS alerts for an unfamiliar IP address trying to reach their log-export buckets.

One important point about where this story comes from: as of 24 November, Radware has not issued a public statement about the incident, and BleepingComputer reports that the company has yet to file a breach report with the US SEC. The account above rests on Radware's root-cause analysis report, which was shared with BleepingComputer by an anonymous source. We are reporting what that report says, not a vendor announcement.

Radware was founded in 1996 and is headquartered in Tel Aviv. It serves more than 12,500 enterprise and telecom carrier customers worldwide.

What we could not verify: how many customers are affected — Radware says only "a subset" — the attacker's IP address, how the API came to be exposed or how long it had been reachable before 19 November, and whether any exposed key was actually abused.

![Radware breach: what happened](steps.png "Radware breach timeline: access on 19 November, detection about 10 hours later, reported on 24 November.")

## What this means for you

If your organisation uses Radware Cloud WAF, the risk is not to the firewall itself — Radware says inspection kept running and no customer security policies were changed. The risk is to the storage where your WAF logs go. Whoever holds an S3 access key, an Azure Blob key or SAS token, or SFTP credentials for your log-export bucket can reach that bucket: they can read the logs stored there, and the AWS alerts some customers have already seen suggest someone is at least trying.

That matters because WAF logs record requests to your applications. They are not your application data, and Radware says application traffic was not accessed — but log data in the wrong hands still tells an attacker how your applications behave and where to probe next.

If you do not use Radware Cloud WAF, there is nothing in this incident that affects you directly. The exposed API was Radware's own internal management API, not something customers run themselves.

## What to do

1. If you are a Radware AppSec customer using WAF or BOT protection, rotate your Cloud WAF log-export credentials as soon as possible: Azure Blob Storage keys and SAS tokens, AWS S3 access keys, and SFTP credentials.
2. Review the access logs on your cloud storage accounts for unexpected access going back to at least 19 November, and look for unfamiliar IP addresses reaching your log-export buckets.
3. If you see AWS alerts about an unfamiliar IP address trying to access a log-export bucket, treat it as connected to this incident: revoke the affected keys, rotate them, and check what that address reached.
4. If Radware has contacted you about this incident, follow the notice it sent you and confirm with your Radware contact that your rotation is complete.
5. Keep watching for updates from Radware while its investigation continues, including whether it confirms any exposed key was actually used.

![A spoken summary of what to do](summary.mp3)
