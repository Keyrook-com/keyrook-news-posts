---
title: "MiniMax H3 Family: five video and image models, priced from $0.025 a second"
summary: "MiniMax turned its open video model H3 into a five-model family on 26 November 2026, with video from $0.025 a second and images from $3.80 per million tokens. Here is how to pick the right tier."
date: 2026-11-27T08:30:00Z
section: tech
tags: ["ai", "video", "minimax", "image-generation"]
points:
  - "MiniMax packaged its open video model H3 into a family of five priced tiers on 26 November 2026."
  - "Video starts at $0.025 a second; images cost from $3.80 per million tokens."
  - "The open weights carry a licence that excludes the US, EU, UK and South Korea."
affects:
  - { name: "MiniMax H3", logo: "minimax" }
image:
  file: "h3-family-main.webp"
  alt: "A rainy city street at night, generated as a video still with MiniMax H3"
  caption: "Image: MiniMax"
sources:
  - url: https://www.minimax.io/blog/minimax-h3-family
    title: "The H3 Family: Models, Community, and What's Next"
    publisher: "MiniMax"
  - url: https://gptonline.ai/minimax-h3-family-video-image-models-pricing/
    title: "MiniMax Unveils H3 Family: Five Flagship Video and Image Models With New Pricing"
    publisher: "GPTOnline"
  - url: https://casrai.org/news/minimax-h3-image-model-release-2026
    title: "MiniMax H3-Image licence: US, EU, UK excluded"
    publisher: "CASRAI"
---

MiniMax has turned H3, the video model it open-sourced about 100 days ago, into a full product family. The company announced the H3 Family on 26 November 2026: five flagship models with published prices, plus more than ten variants built by partners for music videos, advertising, avatars and short dramas.

![A rainy city street at night, generated as a video still with MiniMax H3](h3-family-main.webp "A cinematic still generated with MiniMax H3. Image: MiniMax")

## What happened

Three of the five flagships make video, and two make still images. The top video tier, H3, renders at up to 2K resolution and starts at $0.08 a second. MiniMax pitches it for high-end commercial work, including precise edits that swap one person, one outfit or one patch of light while the rest of the shot stays put.

H3-Highspeed is the everyday tier. From $0.04 a second, it makes a five-second clip in about 11 seconds on average, finishes clips of up to 15 seconds within a minute, and supports clips up to 30 seconds long.

H3-Lite is the cheapest way in, from $0.025 a second. On some hardware it makes a five-second 768P clip in about eight seconds, and MiniMax puts the video output for that clip at about $0.20.

On the image side, H3-Image costs $3.80 per million tokens, takes up to 16 reference images, and, according to MiniMax, runs at 150% to 200% of the speed of mainstream models for 50% to 70% of the price. H3-Image Highspeed costs $7.60 per million tokens and can produce a 4K image in under 10 seconds, running three to four times as fast as mainstream models in the same tier.

```chart
type: bar
title: Starting price for 10 seconds of video
unit: US cents
source: https://www.minimax.io/blog/minimax-h3-family
labels: [H3, Highspeed, H3-Lite]
series:
  - name: Video cost
    values: [80, 40, 25]
```

These are starting prices: what you actually pay varies with resolution, clip length and volume.

The family also counts more than ten partner models built on H3. Suno made H3 Move for music videos, with lip movements matched to the song. HeyGen made Video 1, which can produce a complete video of up to 30 seconds in one pass, including visuals, dialogue and sound effects. Pika made H3 Flex, which generates video in six steps and gives creators close control over camera movement, action and sound effects. Creatify made Boreal-H3 for e-commerce ads, fal made H3 Max for fast clips, and Nunchux AI made H3-Fast, which produces a 15-second 768P clip in about 6.5 seconds.

MiniMax says the open release has grown fast: developers built 1,472 derivative models in 100 days, downloaded more than 148 million times, or over 17 downloads a second on average. Companies including NVIDIA, Tencent and Alibaba trained their own versions, and more than ten companies worldwide now hold licensing partnerships with MiniMax. The flagship models are available through the MiniMax Open Platform, MiniMax Code and other platforms.

## What this means for you

The choice is now a trade-off you can price. Pick H3 when the picture matters most, Highspeed for steady daily output, Lite for trying ideas cheaply, and the H3-Image tiers when you need stills rather than clips. The partner models matter when the job is specific: a music video, an avatar-led ad, a short drama or a product shot each has a variant tuned for it.

One thing to keep straight: this is not a brand-new model. H3 itself was open-sourced about 100 days ago, and the H3-Image weights arrived on 10 November. What is new is the packaging: five priced tiers, published prices and a partner line-up, not a new base model.

The open weights also come with strings attached. The community licence does not cover the European Union, the United Kingdom, South Korea or the United States, and larger businesses need written permission from MiniMax first: above $20 million in yearly revenue for H3, and above $1 million for H3-Image. Products built on the models must also show a "Powered by MiniMax H3" mark. The hosted API is a different route, sold globally through the open platform, so the territory limit bites on self-hosted weights, not on using the service.

Treat the speed and price figures as MiniMax's own claims. The 1,472 derivatives vary widely in quality, and the company is selling the same technology back as a priced, tiered service, so a short test on the tier you plan to use is worth more than any benchmark.

## What to do

1. Open the [MiniMax Open Platform pricing page](https://platform.minimax.io/docs/pricing/overview) and compare the five tiers against the job at hand: quality, bulk output, experiments or stills.
2. Start with H3-Lite for experiments. At $0.025 a second, a short test clip costs a few cents before you commit to a pricier tier.
3. Before downloading the open weights, read the community licence and check whether your country and your revenue sit inside its terms. If you are in an excluded territory, use the hosted API instead.
4. Run a small paid test on the tier you plan to use for real work, and check the result frame by frame before ordering a batch.
