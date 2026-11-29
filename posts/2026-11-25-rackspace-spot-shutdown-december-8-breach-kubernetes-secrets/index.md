---
title: "Rackspace shuts down Spot on 8 December after breach exposed customer Kubernetes secrets"
summary: "Rackspace will shut down its Spot platform on 8 December 2026 at 5 PM Central, after a 17 November breach let attackers read customer Kubernetes Secrets. All Spot customers must rotate tokens and move workloads before then."
date: "2026-11-25T01:30:00Z"
section: "breach-watch"
tags: ["rackspace", "rackspace-spot", "kubernetes", "breach", "cloud", "shutdown"]
points:
  - "On 17 November 2026, attackers used leaked credentials to reach Rackspace Spot and read customer Kubernetes Secrets."
  - "Rackspace will permanently discontinue Spot on 8 December 2026 at 5 PM Central Time."
  - "All Spot customers should treat API tokens, refresh tokens, kubeconfigs and Kubernetes Secrets as potentially compromised."
  - "Customers must retrieve their data and move workloads off Spot before the 8 December deadline."
affects:
  - name: "Rackspace Spot"
image:
  file: "main.png"
  alt: "Timeline of the Rackspace Spot breach, from 17 November to the shutdown on 8 December 2026"
  caption: "Spot was breached on 17 November and will be permanently discontinued on 8 December 2026."
sources:
  - title: "Rackspace shuts down Spot cloud platform after security breach"
    publisher: "BleepingComputer"
    url: "https://www.bleepingcomputer.com/news/security/rackspace-shuts-down-spot-cloud-platform-after-security-breach/"
  - title: "Rackspace Spot breach let hackers access customer Kubernetes secrets"
    publisher: "BleepingComputer"
    url: "https://www.bleepingcomputer.com/news/security/rackspace-spot-breach-let-hackers-access-customer-kubernetes-secrets/"
---

Rackspace is shutting down Spot, its cloud platform for running containerised applications on Kubernetes, after a breach on 17 November 2026 let attackers read customer Kubernetes Secrets. Spot will be permanently discontinued on 8 December 2026 at 5 PM Central Time — 23:00 UTC — and after that, remaining workloads will be terminated and customer data will no longer be accessible. Every Spot customer, whether or not they received a breach notice, should treat their Spot tokens and secrets as potentially compromised and move off the platform before the deadline.

## What happened

Spot is Rackspace's platform for deploying and managing containerised applications using managed Kubernetes, including GPU containers, pitched as a low-cost way to run Kubernetes workloads.

On 17 November 2026, between about 00:20 and 22:00 UTC — roughly 21 hours and 40 minutes — an unauthorised party used leaked or compromised credentials to access parts of Spot. Acting as legitimate users inside some customer organisations, the attackers could create unauthorised pods in customer Kubernetes clusters, read Kubernetes Secrets, and list nodes and volumes.

Rackspace described the breach to customers in these terms:

> An unauthorized party gained access to parts of the Spot platform and may have read cluster Secrets and files on storage volumes.

Rackspace found out on 18 November, after a customer reported suspicious activity, and confirmed that customer's organisation was affected the same day. It disabled the admin console while it secured the infrastructure. The service was fully restored on 21 November, after an extended outage — an outage that, for a time, also stopped customers from rotating their credentials through the console.

After reviewing the incident, Rackspace decided to wind down Spot, saying the move would give customers a clear path forward. The shutdown notice went to customers on 24 November. Spot will be permanently discontinued on 8 December 2026 at 5 PM Central Time. All remaining workloads will be terminated then, and customer data will no longer be accessible.

Rackspace says the Spot environment is segmented from its core infrastructure, and that it has no evidence of unauthorised access to its core systems or to other customers' environments. It says it has already revoked affected tokens and sessions, removed the unauthorised pods, rotated keys, and strengthened access controls and monitoring.

Customers reacted with disappointment. Some, writing on Reddit, urged Rackspace to reconsider the shutdown, and some offered to pay more to keep Spot running. Rackspace has not indicated that it will reconsider or extend the deadline.

One important point about where this story comes from: we could not find a public Rackspace notice about the breach or the shutdown. The shutdown was announced in a customer-only security notification obtained by BleepingComputer. The Spot status page shows only a 21 November notice restricting new sign-ups until 25 November at 17:00 UTC, with no mention of a breach. We are reporting what the customer notifications say, not a vendor announcement.

What we could not verify: how many customers were affected, whether any data was actually stolen, how the credentials leaked, or who the attacker was.

![Rackspace Spot: breach to shutdown](main.png "Timeline: breach on 17 November, discovered on 18 November, service restored on 21 November, shutdown announced on 24 November, Spot discontinued on 8 December.")

## What this means for you

If you run anything on Rackspace Spot, two things are true at once: your credentials may have been exposed, and the platform itself is going away in days. The breach advice applies to all Spot customers, not only those who got a breach notice — Rackspace's shutdown notice says every customer should treat their credentials as potentially compromised.

Kubernetes Secrets often hold the keys to everything else: database passwords, API keys, cloud credentials. Anyone who read them during the 17 November window could reuse them elsewhere, even after Spot itself is gone. That is why rotation matters even for customers who plan to leave Spot anyway.

The deadline is fixed. After 5 PM Central on 8 December, remaining workloads are terminated and data is no longer accessible, so anything still on Spot after that point is lost. Rackspace has given no sign of an extension.

If you do not use Spot, this does not affect you. Rackspace says the Spot environment is segmented from its core infrastructure, with no evidence of access to core systems.

## What to do

1. Treat your Spot API tokens, refresh tokens, kubeconfigs and Kubernetes Secrets as potentially compromised. Reissue Spot API tokens, replace refresh tokens used in automation, download fresh kubeconfig files, and rotate every credential stored in a cluster Secret.
2. Review access logs dating back to 16 November and hunt for these indicators: the IP address 23.224.79.106, the range 23.224.0.0/15, and suspicious Kubernetes pod or object names starting with `i1`, `glm-` or `probe`.
3. Retrieve your data and migrate your workloads off Spot before 8 December 2026 at 5 PM Central Time (23:00 UTC). After that, remaining workloads are terminated and data is no longer accessible.
4. If you reuse any Spot credential anywhere else — the same API key, token or password in another system — rotate it there too.
5. If Rackspace sent you a breach notice, follow the steps in it and confirm with Rackspace that your rotation is complete.

![A spoken summary of what to do](summary.mp3)
