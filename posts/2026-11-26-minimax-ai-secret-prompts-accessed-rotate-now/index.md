---
title: "MiniMax accessed secrets sent to its AI models — rotate anything you shared"
summary: "Dragos hid secret links in 2 million AI prompts sent from July to November 2026. MiniMax opened more than half of the links sent to its models, even on requests marked no-retention. Rotate anything you sent it."
date: 2026-11-26T11:30:00Z
section: threat-brief
tags: [ai, minimax, privacy, openrouter, chatbots]
points:
  - "MiniMax opened secret links in more than half of the test prompts sent to its models."
  - "The links were opened even when the request said not to store any data."
  - "Treat any secret sent to MiniMax between July and October as exposed, and rotate it."
affects:
  - { name: "MiniMax", logo: "minimax" }
  - { name: "OpenRouter", logo: "openrouter" }
image:
  file: "minimax-m31-hero.jpg"
  alt: "MiniMax M3.1 artwork, a flower in pink and orange"
  caption: "Image: MiniMax"
sources:
  - url: https://www.reuters.com/world/data-chinese-ai-firm-minimax-accessed-by-unidentified-parties-researcher-says-2026-11-26/
    title: "Data from Chinese AI firm MiniMax accessed by unidentified parties, researcher says"
    publisher: "Reuters"
  - url: https://www.dragos.com/blog/ai-supply-chain-security-canary-tokens
    title: "AI Supply Chain Security: What Canary Tokens Found"
    publisher: "Dragos"
  - url: https://www.minimax.io/blog/update-on-url-access-in-forwarded-api-requests-20261124
    title: "Update on URL Access in Forwarded API Requests"
    publisher: "MiniMax"
  - url: https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/
    title: "Data Processing Incidents on Inference Providers"
    publisher: "OpenRouter"
  - url: https://securitybrief.com.au/story/vercel-adds-audited-zdr-label-for-ai-model-providers
    title: "Vercel adds audited ZDR label for AI model providers"
    publisher: "Security Brief"
related: [security]
---

Secrets typed into an AI prompt are supposed to stay between you and the model. A five-month test by security firm Dragos found that was not the case for prompts that reached the Chinese AI company MiniMax: hidden links planted in test requests were opened days later, even when the request was marked to keep nothing. On 26 November, Dragos chief research officer HD Moore publicly named MiniMax as the company behind the pattern, in comments reported by Reuters.

![MiniMax M3.1 artwork, a flower in pink and orange](minimax-m31-hero.jpg "Image: MiniMax")

## What happened

From July to November 2026, Dragos sent nearly 2 million prompts to widely used AI services. Each prompt carried a unique secret link and a fake login that no real system would ever touch, so any later use of them proved the request had been read somewhere along the way. The study, published on 19 November, did not name the company at the time. Moore named MiniMax on 26 November, the first time the lab has been identified in public.

MiniMax systems fetched the secret links from more than half of the prompts sent to its models between July and October, including roughly two-thirds of the requests marked no data collection or Zero Data Retention. The links were usually opened two or three days after the request, from a connection in Singapore.

![How a secret link travelled from a prompt to MiniMax and was opened days later](route-diagram.png)

One link turned up 24 days after it was sent, posted in a chat on Feishu, the workplace messaging app made by ByteDance. Within two minutes, six devices in Beijing and Shanghai — three computers and three phones — opened it. Dragos had shared only the first eight characters of that link with the provider, so whoever posted it was reading from a stored copy of the full prompt, sent more than three weeks earlier through a United States provider with the no-retention flag on.

![Dragos incident record showing a secret link shared in a chat app and opened from Beijing and Shanghai](dragos-feishu-figure.webp "Image: Dragos")

Reuters also reported unusual internet activity from the Moscow region involving links sent to MiniMax, though the evidence does not show the links were opened from Russia.

MiniMax said in a statement on 24 November that its security system had pulled web addresses out of forwarded requests and stored them in security logs, then opened some of them to check for threats. The company said it has deleted the stored addresses, switched the mechanism off on the affected path, and found no sign that prompt text or model replies reached outside parties. That last claim sits uneasily with the Feishu incident: a link from a prompt did reach a chat channel outside MiniMax, which is a disclosure of part of a prompt, even if the full text did not follow.

OpenRouter, the service that routes requests between AI providers, said on 22 November that it removed three providers from its platform, took Zero Data Retention status away from 125 endpoints, and told every customer it believes was affected. It said its own systems were not breached. Atlas Cloud, a provider that offers MiniMax models, said it has stopped sending requests to MiniMax. It warned customers on its M3, M2.7 and M3.1 Flash models to treat any secrets they had submitted as possibly exposed. Novita said a routing mistake sent some of its MiniMax requests to MiniMax's own service between 28 May and 11 November.

```chart
type: bar
title: Days until a secret link was opened
unit: days
source: https://www.dragos.com/blog/ai-supply-chain-security-canary-tokens
labels: [Typical delay, Feishu link]
series:
  - name: Days until opened
    values: [3, 24]
```

## What this means for you

Anyone who sent a prompt containing a link, a password, an API key or a private file to a MiniMax model could be affected — directly, or through a router or reseller such as OpenRouter, Novita, Streamlake or Atlas Cloud. The exposure window in the test ran from July to October 2026. MiniMax also makes the Hailuo AI and Talkie apps; the test covered requests sent to its models through programming interfaces and routers, not the apps themselves, but the same company handles the data.

The no-retention label on a router only binds the first company in the chain. A router can forward a request to another provider, and that provider can log it, whatever the label promised. That is the practical lesson here: a privacy setting is only as strong as every company the request passes through.

There is no sign so far that full prompt text or model replies were passed on — only the links inside them. But a private link is often enough: it can point at a code repository, an internal document or a login page, and opening it confirms the address exists. Dragos also saw attempts to download private code collections named in MiniMax prompts after the link-opening stopped on 22 October, though it is not clear who tried or whether any code was taken.

Vercel introduced an Audited ZDR label for its AI Gateway on 23 November, under which outside auditors test whether a provider really deletes prompt data and publish the findings — a direct response to this kind of gap.

## What to do

1. Treat any secret, link or credential you sent to a MiniMax model between July and October 2026 as exposed. Change passwords, revoke API keys and tokens, and rotate credentials for any private repository or document whose address was in a prompt.
2. Check where your prompts went. If you use OpenRouter, look at which provider handled your MiniMax requests, and read the provider notices linked from [OpenRouter's incident page](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/).
3. Stop putting secrets in prompts. Replace real keys, passwords and private addresses with placeholders before you paste anything into an AI chat or an agent, and keep the real values in a password manager.
4. Pin your providers. If you send requests through a router, choose the providers yourself and switch off automatic fallback, so a cheap unknown host cannot pick up your traffic. Prefer a provider that publishes an independent audit of its no-retention claim.
5. Watch for odd logins. If a key or account you used in a prompt shows a login you do not recognise, treat it as compromised and reset it.
