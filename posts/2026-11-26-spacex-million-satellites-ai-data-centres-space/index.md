---
title: "SpaceX gets the go-ahead for a million satellites as AI data centres in space"
summary: "On 25 November 2026 the FCC cleared SpaceX to launch up to 1 million Starmind satellites as solar-powered AI data centres in orbit, with the first due by 2033 and the full fleet by 2040."
date: 2026-11-26T06:30:00Z
section: tech
tags: [spacex, satellites, ai, fcc]
points:
  - "The FCC approved up to 1,000,000 Starmind satellites on 25 November 2026."
  - "The first satellite must fly by 25 November 2033, and the full fleet by 2040."
  - "Astronomers objected over the night sky and collision risk; the FCC said that was outside its remit."
  - "There is nothing to do now — the first launch is still years away."
affects:
  - { name: SpaceX, logo: spacex }
sources:
  - url: https://docs.fcc.gov/public/attachments/DA-26-1273A1.pdf
    title: "Memorandum Opinion and Order and Authorization"
    publisher: "Federal Communications Commission"
  - url: https://spacepolicyonline.com/news/fcc-approves-elon-musks-one-million-orbital-data-centers/
    title: "FCC Approves Elon Musk's One Million Orbital Data Centers"
    publisher: "SpacePolicyOnline"
  - url: https://www.theregister.com/off-prem/2026/11/25/the-sky-was-once-full-of-stars-kids-then-the-fcc-let-elon-musk-launch-a-million-datacenter-satellites/5312268
    title: "The sky was once full of stars, kids; then the FCC let Elon Musk launch a million datacenter satellites"
    publisher: "The Register"
  - url: https://techcrunch.com/2026/11/25/fcc-approves-spacex-plan-to-put-ai-data-centers-in-space/
    title: "FCC approves SpaceX plan to put AI data centers in space"
    publisher: "TechCrunch"
image:
  file: "falcon9-starlink-launch.jpg"
  alt: "A Falcon 9 rocket carrying Starlink satellites lifts off from Kennedy Space Center"
  caption: "Image: U.S. Space Force"
---

On 25 November 2026, the United States Federal Communications Commission gave SpaceX permission to put up to one million satellites into low orbit and run them as data centres for artificial intelligence. The network is called Starmind, and the approval is the first of its kind: no regulator has ever licensed a constellation of data centres in space before.

![A Falcon 9 rocket carrying Starlink satellites lifts off from Kennedy Space Center](falcon9-starlink-launch.jpg "A Falcon 9 lifts off with Starlink satellites. Image: U.S. Space Force")

## What happened

SpaceX filed its application on 30 January 2026, and the FCC's Space Bureau granted it in part on 25 November, in an order numbered DA 26-1273. The authorisation covers as many as 1,000,000 satellites flying between 500 and 1,002 kilometres above Earth, in shells 50 kilometres thick. Each satellite would carry computing hardware for AI work, powered by solar panels, and the satellites would talk to each other mainly by laser, with radio links kept as a backup for control from the ground.

The idea behind it is simple. A data centre on the ground needs land, grid power and large amounts of water for cooling. In orbit, sunlight is near-constant for satellites in the right paths, and space itself is cold enough to carry heat away. SpaceX plans to build the satellites at a new factory in Bastrop, Texas, and each one is due to carry Nvidia Rubin graphics processors and Vera central processors. Elon Musk has said he expects the first Starmind satellite to launch in the third quarter of 2027.

The approval comes with a strict timetable. SpaceX must have one satellite working in orbit by 25 November 2033, a tenth of the constellation by 2035, half by 2038, and the whole million by 2040 — or the authorisation lapses. The company must also report twice a year on near-misses in orbit, moments when its satellites come dangerously close to other objects.

Not everything was granted. SpaceX asked to be excused from the rule that dead satellites below 2,000 kilometres must burn up in the atmosphere within five years, so it could park retired satellites in other orbits instead. The FCC said the company had not given it enough detail to judge that request, and put the decision off. A separate debris plan for satellites flying above 600 kilometres is still awaiting approval.

The decision was opposed. Amazon, which is building its own rival to Starlink, called the plan a lofty ambition rather than a real plan and warned it risks real harm. Viasat objected too, and the American Astronomical Society said it was disheartened and dismayed, warning that a million satellites would undermine decades of public spending on telescopes and spoil the night sky for astronomers and everyone else. The FCC rejected the objections, saying the effects on the environment and on astronomy fall outside what it is allowed to consider.

Sceptics also question whether the plan can ever pay. Gartner has called orbital data centres peak insanity. Google has estimated the idea only starts to make sense if launch costs fall to 200 dollars per kilogram, which would mean about 1,800 launches of SpaceX's Starship. SpaceX would need to launch almost daily, far faster than its current pace of about one launch every three days, and to build a million satellites it would need far more factory capacity than exists today.

![The FCC deployment schedule for Starmind, from approval in 2026 to full deployment in 2040](timeline.png "Approval 2026, first satellite 2033, full deployment 2040.")

```chart
type: bar
title: Starmind satellites the FCC requires, by year
unit: satellites
source: https://docs.fcc.gov/public/attachments/DA-26-1273A1.pdf
labels: [2033, 2035, 2038, 2040]
series:
  - name: Satellites required
    values: [1, 100000, 500000, 1000000]
```

## What this means for you

Nothing changes on your phone or laptop today. Starmind is a separate project from Starlink, the satellite broadband service, and the first Starmind satellite is not due for seven years. No app, setting or subscription is affected.

What could change, years from now, is where the computing behind AI services lives. If SpaceX can build and launch these satellites at the scale it promises, part of the world's AI computing would move off the ground, into sunlight-powered hardware that needs no land and no cooling water. That could shape the cost and capacity of AI services in the 2030s, though it is far from certain: the approval is a licence to try, not proof the engineering or the economics work.

The other side of the story is the sky itself. Astronomers warn that a million bright satellites would change what anyone sees after dark, and make ground-based telescopes harder to use. Collision risk grows as orbit fills up, and the rules for sharing those crowded orbits between companies from several countries have not been agreed yet. SpaceX is not alone in this either: other companies are planning their own orbital data centres, and the FCC noted those rival constellations while approving only SpaceX's so far.

## What to do

There is nothing to do now — no setting to change, no update to install, no account to check. What is worth watching:

1. The first Starmind launch, which Musk has pointed to for the third quarter of 2027. A slip there would say a lot about the timetable.
2. Whether the satellite factory in Bastrop, Texas starts producing hardware in late 2027, as SpaceX has said it will.
3. The FCC's still-pending decision on how SpaceX may dispose of dead satellites flying above 600 kilometres.
4. The night sky: as Starlink and other constellations grow, the streaks of satellites after dark are already visible, and Starmind would add to them on a far larger scale.

If you use Starlink, nothing changes for now. Starmind is a different network with a different job, and it will be years before anyone can say whether a million data centre satellites will ever fly.
