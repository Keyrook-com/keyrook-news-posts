---
title: "Anthropic sent Claude chat titles to fraud vendor Sift for years"
summary: "Anthropic confirmed on 1 January 2027 that Claude chat, project and artifact titles went to fraud vendor Sift from June 2024 to December 2026 on all plans."
date: 2027-01-02T12:52:00Z
section: threat-brief
tags: [privacy, ai-agents]
layout: standard
accent: yellow
kicker: "Privacy"
toc: true
points:
  - "Anthropic confirmed on 1 January 2027 that Claude titles were sent to Sift, its fraud prevention vendor."
  - "Claude on the web and Claude Desktop were affected on all plans from June 2024 to December 2026."
  - "Full conversations and API traffic were not shared, Anthropic said, but titles can quote a first message."
  - "Some page addresses and, in limited cases, mobile location data also reached Sift."
  - "Update the mobile app to version 1.260709 or later, refresh open tabs and restart Claude Desktop."
affects:
  - name: "Claude"
  - name: "Claude Desktop"
  - name: "Claude Code"
image:
  file: "claude-support.png"
  alt: "Claude Support wordmark on a pale background"
  caption: "Image: Anthropic"
sources:
  - url: https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider
    title: "Chat titles and location data erroneously shared with our fraud prevention provider"
    publisher: "Claude Help Center"
  - url: https://thehackernews.com/2027/01/anthropic-admits-sharing-claude-chat.html
    title: "Anthropic Admits Sharing Claude Chat Titles With Fraud Detection Firm for 2.5 Years"
    publisher: "The Hacker News"
related: [security]
---

Anthropic has admitted that Claude sent the titles of users' chats, projects and artifacts to Sift, the outside company it hires to spot fake accounts and fraud. The disclosure, published in the Claude Help Center on 1 January 2027, covers Claude on the web and Claude Desktop on every plan from June 2024 to December 2026. Anthropic called the sharing unintentional and said Sift is now working with it to delete the data from Sift systems promptly.

The admission followed outside scrutiny. The Hacker News reported that researcher David Bellamy had found a Sift tracker in Claude Desktop sending conversation titles in plain text, days after Anthropic removed a separate fingerprinting module from the desktop app. Anthropic technology chief Rahul Patil has since apologized for two privacy incidents in one week and promised clearer principles on data collection, according to the same report.

## Why a title is not harmless metadata

A chat title sounds like a label. In practice it can carry the most sensitive sentence in a conversation. Anthropic says most titles are short summaries Claude generates automatically, but a title can also quote a user's opening message word for word, and users can edit titles themselves. A title naming a client, a diagnosis, a legal dispute, a merger target or an unreleased product would therefore have left Anthropic and landed at a fraud vendor that had no need for it.

Anthropic was blunt about that point in its notice, saying Sift does not need this data and it should not have been sent. The company also gave two firm limits: full conversations were not shared, and Sift has assured Anthropic that title data is not used to train Sift models. Those limits matter, but they do not undo two and a half years of titles sitting outside Anthropic.

```compare
wide: true
columns:
  - title: "What reached Sift"
    tone: red
    icon: warning
    items:
      - "Chat, project and artifact titles"
      - "Some page addresses carrying prefilled text"
      - "Mobile location in limited cases"
      - "Web and Desktop titles on all plans, 2024 to 2026"
  - title: "What Anthropic says did not"
    tone: green
    icon: shield-check
    items:
      - "Full conversation contents"
      - "API requests and responses"
      - "Claude Code terminal sessions"
      - "Claude for Government activity"
```

## Which Claude surfaces were affected

Anthropic listed four affected surfaces, each with its own window. Claude on the web and Claude Desktop sent titles on all plans from June 2024 to December 2026. Claude Code on the web was affected from January to May 2026, Claude Code inside Claude Desktop from January to December 2026, and Claude Duet on the web and in Claude Desktop from September to December 2026.

Just as important is the list of surfaces Anthropic says were not involved: the Claude API, Amazon Bedrock, Google Vertex AI, Microsoft Foundry, Claude Code in the terminal, Claude Desktop in third-party mode and Claude for Government. Teams that only ever called the API are outside this incident on Anthropic's account. Anyone who mixed API work with the web app or Desktop should judge exposure by the app sessions, not the API ones.

Titles were not the only extra data. Page addresses could travel too, and an address can contain text: opening Claude from a link with a prefilled opening message could put that text in the address Sift received. On Claude Console, addresses may have carried search text, usage filters or the start of a shared Playground link's opening text. Separately, where a user had granted the Claude mobile app location access, Sift may have collected device location on app releases from September 2025 to July 2026.

## What to do now

Anthropic's own fix steps are short. On iOS and Android, update Claude to version 1.260709 or later. On the web, refresh any open Claude or Claude Duet tabs. On Desktop, restart the app. Anthropic says it is fixing the issue for all users and auditing what it shares with every other vendor, with further updates promised if more erroneous sharing turns up.

Beyond updating, treat old titles as a record worth reviewing. Scroll through chat, project and artifact titles from the affected years and note any that name clients, patients, employees, deals or secrets. Renaming a title now does not recall a copy already sent, but the review tells a team whether client notification, a regulator filing or a contract disclosure is needed. If a title or a shared prefilled link ever contained a password, an API key or another live secret, rotate that secret rather than assuming a title was too small to matter.

Check the mobile location permission too. If Claude on a phone still holds location access that nobody needs, revoke it in the operating system settings; the incident shows how a permission granted for one feature can feed a vendor integration somewhere else. Privacy teams should also add Sift to the vendor record for Claude, note the June 2024 to December 2026 window, and ask Anthropic for written confirmation once Sift deletion is complete, rather than relying on the help page alone.

```steps
title: "Claude privacy checklist"
items:
  - title: "Update and restart"
    body: "Bring the iOS or Android app to version 1.260709 or later, refresh open web tabs and restart Claude Desktop."
  - title: "Review old titles"
    body: "Scan chat, project and artifact titles from June 2024 onward for client names, personal details or secrets."
  - title: "Rotate anything secret"
    body: "Replace any password or API key that ever appeared in a title or a shared prefilled link."
  - title: "Trim location access"
    body: "Remove Claude mobile location permission unless a current feature genuinely needs it."
  - title: "Record the vendor"
    body: "Log Sift in the Claude vendor file and request written deletion confirmation from Anthropic."
```

The deeper lesson is about data minimization inside vendor code. Fraud detection needs signals about accounts and devices; it does not need the subject line of a private conversation. A tracker that reads the page title will faithfully collect whatever a product puts in that title, and on Claude the title is content. Until Anthropic publishes the results of its vendor audit, the safe assumption for any web or Desktop user since June 2024 is that titles were shared, conversations were not, and the cleanup is still in progress.

```faq
items:
  - summary: "Were full Claude conversations sent to Sift?"
    body: "Anthropic says no. Titles, some page addresses and limited mobile location data were shared; full conversations and API requests and responses were not."
  - summary: "Which plans were affected?"
    body: "Claude on the web and Claude Desktop were affected on all plans from June 2024 to December 2026, with shorter windows for Claude Code and Claude Duet surfaces."
  - summary: "Does deleting a chat now fix the exposure?"
    body: "No. Deletion or renaming does not recall data already sent. Anthropic says Sift is deleting the relevant data from its systems, and users should update apps and review sensitive titles."
  - summary: "Was the Claude API involved?"
    body: "Anthropic says titles were not shared from the Claude API, Amazon Bedrock, Google Vertex AI, Microsoft Foundry, the Claude Code terminal, third-party Desktop mode or Claude for Government."
```
