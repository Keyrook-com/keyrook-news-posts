---
title: "HashiCorp suspends HCP Terraform after unauthorized access"
summary: "HashiCorp suspended HCP Terraform on 9 December after finding unauthorized access inside the hosted service. Self-hosted products are unaffected; customers should pin versions and review stored state now."
date: 2026-12-10T13:00:00Z
section: breach-watch
tags: [data-breach, privacy, api-keys]
layout: standard
accent: red
kicker: "Breaking"
toc: true
points:
  - "HashiCorp found unauthorized access inside HCP Terraform on 9 December."
  - "The service is suspended while the company investigates; no return time is set."
  - "HashiCorp has not said whether customer data, state or secrets were reached."
  - "Self-hosted Vault, Terraform and other tools are not affected, the company says."
  - "Pin provider versions, pause auto-upgrades and review state for stored secrets."
affects:
  - { name: "HCP Terraform", logo: "terraform" }
image:
  file: "hashicorp-logo.png"
  alt: "The HashiCorp logo"
  caption: "Image: HashiCorp"
sources:
  - url: https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-9-2026/78844
    title: "HCSEC-2026-64 - Security Update Regarding HashiCorp CI Systems (Updated: December 9, 2026)"
    publisher: "HashiCorp"
  - url: https://status.hashicorp.com/history
    title: "HashiCorp Services Status"
    publisher: "HashiCorp"
  - url: https://www.infosecurity-magazine.com/news/hashicorp-hcp-terraform-suspended/
    title: "HashiCorp Halts HCP Terraform Over Unauthorized Access"
    publisher: "Infosecurity Magazine"
  - url: https://www.stepsecurity.io/blog/hashicorp-ci-bot-compromise-timeline
    title: "Seven Payloads in 80 Minutes: How the HashiCorp CI Attacker Adapted When Their Workflows Were Held"
    publisher: "Step Security"
related: [security]
---

HashiCorp has suspended HCP Terraform, its hosted infrastructure service, after finding unauthorized access inside the service environment. The company disclosed the access at 16:13 UTC on 9 December and said it is investigating under its incident response process. As of the morning of 10 December the service was still down, with no time given for its return.

HCP Terraform, formerly Terraform Cloud, is where many teams run Terraform plans and applies and store the state files that describe their infrastructure. With the service suspended, customers cannot run plans, apply changes or read state from the hosted service until HashiCorp brings it back.

## What HashiCorp has confirmed

```callout
tone: red
title: "What is known so far"
icon: shield-check
body: |
  HashiCorp has confirmed unauthorized access inside the HCP Terraform environment and suspended the service to contain it. The company has not confirmed whether any customer data was reached, and has not given a time for the service to return.
```

- **Unauthorized access inside HCP Terraform.** HashiCorp identified the access on 9 December and took steps to contain it, including suspending HCP Terraform services.
- **Self-hosted products are out of scope.** Vault, Terraform, Packer, Boundary, Consul and Nomad run by customers themselves are not impacted, the company says.
- **No evidence published releases were compromised.** Releases delivered through releases.hashicorp.com and IBM Passport Advantage have been verified as authentic, and HashiCorp-maintained Terraform providers and Vault plugins passed integrity checks.
- **Customers will be told if they are affected.** HashiCorp says it will notify any client if it finds an impact on that client or its data, and will publish regular updates on resuming the service.

## What is still unknown

HashiCorp has not said whether customer data was reached, including Terraform state, workspace variables or stored secrets. That gap matters because Terraform state often holds database passwords, private keys and API tokens in clear text, alongside the network, security group and access maps of an environment. Until HashiCorp says otherwise, customers should act as if secrets stored in HCP Terraform may have been exposed.

The company has also not said when the access began, how the intruder got in, or whether the incident is connected to the separate breach of its continuous integration systems disclosed on 7 December. HashiCorp has not linked the two events, and they should not be treated as one.

## The earlier CI incident

The HCP Terraform disclosure sits in the same security bulletin, HCSEC-2026-64, as a different incident HashiCorp disclosed two days earlier:

```timeline
title: "The CI incident, 5 to 9 December"
items:
  - date: "5 Dec 2026"
    title: "Malicious activity found in CI systems"
    body: "HashiCorp identifies malicious activity involving its continuous integration systems and starts an investigation."
  - date: "7 Dec 2026"
    title: "Incident disclosed publicly"
    body: "Aikido Security publishes its research; HashiCorp opens bulletin HCSEC-2026-64 at 18:51 UTC."
  - date: "8 Dec 2026"
    title: "Signing key cleared, releases verified"
    body: "HashiCorp finds no evidence its Signore1 signing key was compromised and no unauthorized release signing from 4 to 8 December."
  - date: "9 Dec 2026, 16:13 UTC"
    title: "HCP Terraform access disclosed"
    body: "HashiCorp reports unauthorized access inside the HCP Terraform environment and suspends the service."
```

Researchers at Aikido Security found that two HashiCorp bot accounts had pushed secret-stealing workflows to 12 repositories, including Vault, Consul, Packer and the Terraform providers for AWS, Google, Azure and HCP. The credentials that left the CI environment included release signing keys, signing-service credentials, a Terraform Registry sync token and other tokens, according to the researchers. HashiCorp says it found no evidence that published releases were compromised, and has restricted new software releases while the investigation continues.

## What HCP Terraform customers should do now

```steps
title: "Protect your Terraform setup while the service is down"
items:
  - title: "Pin provider versions with a lock file"
    body: "Commit .terraform.lock.hcl to every Terraform configuration so no new provider version can slip in unnoticed."
  - title: "Pause automatic upgrades"
    body: "Temporarily avoid automated upgrades of Terraform, providers and other HashiCorp software until HashiCorp confirms the exposed credentials are rotated."
  - title: "Review state for stored secrets"
    body: "Check Terraform state for database passwords, private keys and API tokens stored in clear text, and rotate anything that appears there."
  - title: "Check logs against the published indicators"
    body: "Review activity logs for suspicious activity, including the addresses and domains HashiCorp published in its bulletin."
  - title: "Use official channels only"
    body: "Get providers only from the Terraform Registry and official HashiCorp distribution channels."
  - title: "Watch for the resumption notice"
    body: "Follow the HashiCorp status page and bulletin HCSEC-2026-64. Aikido advised HCP Terraform customers to prepare for possible credential rotation."
```
