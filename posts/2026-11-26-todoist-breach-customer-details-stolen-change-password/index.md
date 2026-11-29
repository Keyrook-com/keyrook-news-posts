---
title: "Todoist breach: details of 6% of users taken, change your password"
summary: "Todoist said on 24 November that an attacker reached its production systems on 22–23 November and took email addresses and old password hashes for about 6% of users; affected accounts should reset passwords and replace tokens."
date: "2026-11-26T00:00:00Z"
section: "breach-watch"
tags: ["todoist", "passwords", "breach"]
points:
  - "About 6% of Todoist users had email addresses and old salted SHA1 password hashes taken."
  - "Smaller groups had API tokens, Slack tokens, task content, or Outlook mail data taken."
  - "Todoist has disabled affected passwords and revoked the tokens; check for its notification email."
affects:
  - name: "Todoist"
    logo: "todoist"
image:
  file: "todoist-app.png"
  alt: "Todoist's homepage artwork with the words Organize work and life, finally, and the Todoist mark"
  caption: "Image: Todoist"
sources:
  - url: "https://www.todoist.com/help/todoist/get-started/security-incident-in-november-2026-cG0EIACNU"
    title: "Security incident in November 2026"
    publisher: "Todoist"
  - url: "https://techcrunch.com/2026/11/25/todoist-confirms-6-of-customers-details-were-stolen-in-data-breach/"
    title: "Todoist confirms 6% of customers' details were stolen in data breach"
    publisher: "TechCrunch"
---

Todoist has confirmed a breach of its production systems. The company published its account of the incident on 24 November, saying an attacker got in with a stolen credential on 22 November, reached customer systems the next day, and took account details for about 6% of its users. Smaller groups lost tokens, task content, or mail data. Todoist says it has shut the attacker out, protected the accounts involved, and emailed everyone affected.

![Todoist's homepage artwork with the words Organize work and life, finally, and the Todoist mark](todoist-app.png "Image: Todoist")

## What happened

The break-in began with a stolen credential for Todoist's version control system, first used at 14:04 UTC on 22 November. The attacker changed automated workflows in three code repositories to collect further credentials, then used one of them to alter employee sign-in settings, take over an employee work account, and reach the company's cloud infrastructure. By the morning of 23 November the attacker was running commands inside production systems and reading production databases. Between 12:45 and 12:51 UTC that day, the attacker downloaded a file of account records for early users whose passwords were still stored with an older method, salted SHA1. Todoist says the attacker could read its source code during the incident but made no changes to application code.

The records taken for about 6% of users held email addresses, password hashes, and account creation dates. The hashes were not plain-text passwords, and Todoist says its review of new sign-in sessions found no sign the attacker signed in to those accounts. The company admits it kept the old hashing method for accounts whose passwords had not changed since it stopped using it more than a decade ago, and says it should have retired support for it sooner. That support is now gone.

```chart
type: bar
title: Share of users affected, by group
unit: "% of users"
source: "https://www.todoist.com/help/todoist/get-started/security-incident-in-november-2026-cG0EIACNU"
labels: ["Legacy hashes", "API tokens", "Task content", "Outlook mail"]
series:
  - name: "Users affected"
    values: [6, 0.003, 0.001, 0.001]
```

Three smaller groups were hit in different ways. For about 0.003% of users, the attacker took Todoist API tokens and Slack integration tokens, and for a smaller subset used an exposed API token to read project, task, and comment data. For about 0.001% of users, the attacker searched tasks, comments, and attachment names for text that looked like credentials, such as API keys, tokens, and recovery phrases, and took matching excerpts. For another 0.001% of users, the attacker used credentials from the Todoist for Outlook add-in to request subjects, senders, the first 255 characters of messages, and attachment names and details from connected mailboxes. Full message bodies were not requested.

Todoist says it still does not know how the first credential was stolen. Its leading theory is that an employee device may have been compromised, but that is unconfirmed. The company blocked the access paths, removed accounts the attacker created, revoked and replaced exposed internal credentials, and restricted remote command execution. It disabled affected passwords, revoked API tokens, disconnected linked apps, and ended active sessions. The Outlook add-in was switched off on 24 November at 05:06 UTC, and emails to affected customers were completed on 25 November at 09:39 UTC.

## What this means for you

Most Todoist users need do nothing. Todoist says it emailed everyone affected, so no email means no incident-specific action for that account. The 6% group is the one that matters most: those hashes used salted SHA1, an old method that can be attacked by guessing, so a weak password, or one reused on other services, is the real exposure here. Signing in with Google or Apple does not change this, since some of those accounts also had a separate Todoist password, and the stolen hashes belonged to Todoist passwords.

The smaller groups face a narrower risk. Tokens have already been revoked, so the danger sits with secrets that were written into tasks or comments: deleting that text now does not undo a copy already taken. The Outlook group had only the beginnings of messages read, not whole inboxes, but subjects and attachment names can still reveal what a person was working on.

## What to do

1. Look for Todoist's notification email and follow the instructions in it, since each one is written for that account's case. The full incident notice is on [Todoist's help site](https://www.todoist.com/help/todoist/get-started/security-incident-in-november-2026-cG0EIACNU).
2. If your password was disabled, set a new one that is long, unique to Todoist, and unlike any password used elsewhere. Change the same password on every other service where it was reused.
3. Turn on two-factor authentication in Todoist under Settings, then Account, then Password and security.
4. If a Todoist API token was used in scripts or other services, replace it with the new token shown on the web under Settings, then Integrations, then Developer.
5. If a Slack or Outlook integration was disconnected, reconnect it and check what it is allowed to do while reconnecting.
6. If API keys, access tokens, recovery phrases, or other secrets were stored in Todoist projects, tasks, or comments, revoke and replace each one with the service that issued it.
7. Treat unexpected messages about this breach with care. Todoist says it will not ask anyone to send a password or install software, so open Todoist directly rather than following links in a message.
