---
title: "Mastodon 5.0 redesigns the interface and blocks AI crawlers by default"
summary: "Mastodon 5.0 launched on 2 December 2026 for its 10th anniversary: a new compose window, friendlier names and a default robots.txt that blocks major AI crawlers."
date: 2026-12-03T03:10:00Z
updated: "2026-12-03T07:23:26Z"
section: tech
tags: [mastodon, social-media, fediverse, privacy]
layout: feature
accent: green
kicker: "Release"
toc: true
points:
  - "Mastodon 5.0 launched on 2 December, in the platform's 10th anniversary season."
  - "The composer becomes a pop-up window that can be minimised; features get familiar names such as Like and Save Post."
  - "The default robots.txt file now blocks major AI crawlers; admins can still customise it."
  - "Admins get a new server health page; moderators get all workflows on a single page."
affects:
  - { name: Mastodon, logo: mastodon }
image:
  file: "mastodon-hero.png"
  alt: "Mastodon 5.0 release artwork"
  caption: "Image: Mastodon"
sources:
  - url: "https://blog.joinmastodon.org/2026/12/mastodon-5.0/"
    title: "Mastodon 5.0"
    publisher: "Mastodon Blog"
---

Mastodon has released version 5.0, the biggest update to the decentralised social network in years. The team announced the release on 2 December, in the season of Mastodon's 10th anniversary, after six months of work that began with a week of community research in May.

The biggest changes are to the interface and to one privacy decision: the default robots.txt file on every Mastodon server now bars major AI crawlers from indexing content. Users need do nothing, and admins can still write their own robots.txt file if they want a different policy.

## What users will see

The composer is the most visible change. Instead of sitting fixed in a side column, it now opens as a pop-up window in the middle of the screen, giving more room to write, and it can be minimised to keep reading the thread being replied to, with the draft still there on return. Options for who can see a post, its language and quotes sit on the toolbar directly above the text box.

Mastodon has also renamed several features with more familiar words, so newcomers do not have to guess what they mean:

```cards
columns: 3
wide: true
items:
  - title: "Like"
    tone: green
    body: "The new name for Favourite: liking a post, as other social networks call it."
  - title: "Save Post"
    tone: blue
    body: "The new name for Bookmark: saving a post to read again later."
  - title: "Custom Feeds"
    tone: yellow
    body: "The new name for Lists: build your own feeds and switch between them from the sidebar."
  - title: "Messages"
    tone: blue
    body: "The new name for Private mentions: private messages, with the recipient shown clearly from the start."
  - title: "Explore"
    tone: green
    body: "The old name returns in place of Trending: the page for discovering content that is getting attention."
  - title: "Hide from search"
    tone: yellow
    body: "The new name for Quiet public: a public post that stays out of search results."
```

The interface also gains five theme colours, which combine with light, dark and high-contrast modes for up to 20 display styles. The main font changes from Roboto to Inter, which reads better at small sizes and supports more languages, and the icon set moves to the open-source Phosphor library.

## Blocking AI crawlers by default

This is the most talked-about change. Mastodon 5.0's default robots.txt file bars major AI crawlers from indexing content on a server. It is a technical signal to companies that collect data to train models, not an absolute wall: crawlers that respect robots.txt will comply, and each server's admin can replace the file with a policy of their own.

For users, the practical effect is that public posts on Mastodon are by default no longer in the sights of major AI crawlers, unless the server they use changes the policy itself. It is also part of Mastodon's long-held position: users' content is not default raw material for training models.

## What moderators and admins get

```compare
wide: true
columns:
  - title: "Everyday users"
    tone: green
    items:
      - "Pop-up composer that can be minimised"
      - "Familiar names: Like, Save Post, Messages"
      - "Build Custom Feeds from the sidebar"
      - "Hide your own posts from the home feed, hide interaction counts"
  - title: "Server admins"
    tone: blue
    items:
      - "Server health page checks the server's configuration"
      - "Set a custom app icon for the server"
      - "Relays gain opt-in and broadcast-only modes that save bandwidth"
      - "Customise the robots.txt file if wanted"
```

Moderators get a single page that gathers every workflow, with a clear explanation of what each action does. Moderation response templates can now be tied to specific action types. The first step of syncing block and allow lists between servers is also here, but still behind a feature flag, so admins can try it before it rolls out to everyone in a later release.

Mastodon has also fixed a long-standing performance problem: when many accounts were deleted at once, the system used to send hundreds of millions of delete notices to every server it knew. From 5.0, a server only sends notices to servers that actually know the account, thanks to a requirement that account data requests carry a signature.

## What users need to do

Nothing needs doing right away. Version 5.0 reaches users when the admin of the server they use upgrades, and the new interface applies automatically. To find out whether your server is on 5.0 yet, ask its admin or check the server's about page. Anyone running their own Mastodon server needs to upgrade to 5.0 to get these changes, and can decide the robots.txt policy for their own community.
