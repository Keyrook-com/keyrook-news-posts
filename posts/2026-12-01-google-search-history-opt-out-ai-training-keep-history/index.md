---
title: "Google lets you keep search history and opt out of AI training"
summary: "Google said on 30 November it will let users keep Search Services History on while opting future Search, Maps and Shopping activity out of generative AI training, undoing an all-or-nothing choice from June."
date: 2026-12-01T03:00:00Z
section: tech
tags: [google, search, privacy, ai]
layout: standard
accent: green
kicker: "Privacy U-turn"
points:
  - "Keep Search Services History on and still opt out of having future activity used to train generative AI models."
  - "The new control rolls out globally over the coming months, so it may not be in your account yet."
  - "Google has not said whether activity already collected, or models already trained on it, are affected."
affects:
  - { name: "Google Search", logo: "google" }
  - { name: "Google Maps", logo: "googlemaps" }
image:
  file: "search-history-controls.png"
  alt: "Google Search controls illustration from the company's announcement of a new model training setting"
  caption: "Image: The Keyword"
sources:
  - url: "https://blog.google/products-and-platforms/products/search/search-services-history-controls/"
    title: "We're rolling out a new model training control for Search Services History"
    publisher: "The Keyword"
  - url: "https://therecord.media/google-allows-search-history-users-opt-out-ai-training"
    title: "Google to stop blocking search history for users who opt not to share it for AI training"
    publisher: "The Record"
  - url: "https://techcrunch.com/2026/11/30/google-backtracks-on-controversial-ai-training-policy/"
    title: "Google backtracks on controversial AI training policy"
    publisher: "TechCrunch"
  - url: "https://www.howtogeek.com/google-will-finally-let-you-opt-out-of-having-your-data-used-for-training-ai/"
    title: "Google will finally let you opt out of having your data used for training AI"
    publisher: "How-To Geek"
---

Google is undoing the all-or-nothing bargain it struck with search users over the summer. Since June, the only way to keep your activity out of the company's generative AI training was to switch off Search Services History altogether — and lose the saved record of your searches along with it. A new standalone control, announced on 30 November, breaks that link: history can stay switched on while future activity stays out of training data.

The change matters because the original policy arrived quietly. Google told users by email over the summer that activity across its Search services could be used to train AI models. The Record reports that the message never mentioned AI in its subject line, so many people missed it — and only found out later that refusing training meant giving up their history too. Google's new post frames the fix as a setting that gives people "more granular control over your data", and says nothing about why the old approach is being dropped.

```compare
wide: true
columns:
  - title: "Until now"
    tone: red
    icon: lock
    items:
      - "Refusing AI training meant switching off Search Services History entirely"
      - "Saved searches, Maps places and Shopping lookups went with it"
      - "One switch governed both keeping history and allowing training use"
  - title: "With the new control"
    tone: green
    icon: shield-check
    items:
      - "History stays on while future activity is kept out of training"
      - "Search, Maps and Shopping are named as covered services"
      - "A separate control for training, apart from the history switch"
```

```timeline
title: "How the policy flipped"
items:
  - date: "June 2026"
    title: "Summer email"
    body: "Google tells users that Search services activity can feed AI training unless they turn history off. The Record reports the email's subject line never mentioned AI, so many people missed it."
  - date: "26 August 2026"
    title: "Investigation opens"
    body: "Consumer-protection firm Migliaccio & Rathod LLP says it is examining whether search histories were used for training without clear consent."
  - date: "30 November 2026"
    title: "Reversal announced"
    body: "Google says a standalone training opt-out is coming, rolling out worldwide over the months ahead."
```

## What is still unclear

The announcement leaves several questions open. Google's post names only Search, Maps and Shopping as services whose activity can be kept out of training. The earlier policy also swept in Flights, Hotels, News and Translate, and The Record notes it is not clear whether those are covered by the new opt-out.

The control also only governs what happens next. It applies to future activity, and Google has not said what happens to activity already collected, or to models already trained on it. Reporting on the company's own documentation adds a sharper edge: material already selected for training can be kept for up to four years even after the original activity is deleted, according to [How-To Geek](https://www.howtogeek.com/google-will-finally-let-you-opt-out-of-having-your-data-used-for-training-ai/).

Google gave no reason for the change. [TechCrunch](https://techcrunch.com/2026/11/30/google-backtracks-on-controversial-ai-training-policy/) reports that privacy groups including the Electronic Frontier Foundation and the Consumer Federation of America had criticised the burden the old policy placed on users, and that the company did not answer a request for comment.

```steps
title: "Check the setting when it reaches you"
items:
  - title: "Open your Search Services History page"
    body: "Sign in to your Google Account and open the Search Services History settings."
  - title: "Look for the new training control"
    body: "It sits beside the history switch. If it is not there yet, check back later — the rollout takes months."
  - title: "Turn training off, leave history on"
    body: "That keeps past searches searchable while future activity stays out of model training."
  - title: "Consider auto-delete too"
    body: "Schedules of 3, 18 or 36 months clear older activity from your account automatically."
```

```callout
tone: yellow
title: "Do not expect it today"
body: |
  Google says the setting reaches accounts gradually over the coming months, so the switch may not be visible in your account yet. When it appears, use it — and remember it only governs what happens next, not what Google already holds.
```
