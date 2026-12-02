---
title: "NVIDIA and SpaceX put a Vera Rubin supercomputer into orbit"
summary: "NVIDIA and SpaceX unveiled Kyber Galaxy on 1 December 2026, a space-ready Vera Rubin NVL72 for solar-powered orbital data centres, with a first flight targeted for 2027."
date: 2026-12-02T00:15:00Z
section: tech
tags: [nvidia, spacex, ai, data-centres, satellites]
layout: feature
accent: green
kicker: "Orbital computing"
pointsTitle: "In short"
points:
  - "Kyber Galaxy packs 72 Rubin GPUs and 36 Vera CPUs into one system built to survive in orbit."
  - "The hardware rides on solar-powered SpaceX Starmind satellites in low Earth orbit."
  - "A first flight is targeted for 2027, according to Reuters reporting."
affects:
  - { name: "NVIDIA", logo: "nvidia" }
  - { name: "SpaceX", logo: "spacex" }
image:
  file: "nvidia-space-computing.jpg"
  alt: "A satellite carrying computing hardware above Earth, with the planet's curve below"
  caption: "Image: NVIDIA"
sources:
  - url: https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex
    title: "NVIDIA Launches Vera Rubin NVL72 Space Computing Platform in Partnership With SpaceX"
    publisher: "NVIDIA Newsroom"
  - url: https://www.techrepublic.com/article/news-nvidia-spacex-kyber-galaxy-orbital-ai/
    title: "Nvidia and SpaceX Unveil Kyber Galaxy for Orbital AI"
    publisher: "TechRepublic"
  - url: https://blogs.nvidia.com/blog/ian-buck-gtc-dc-26/
    title: "NVIDIA's Ian Buck: America's AI Infrastructure Is Being Built at Home, and Headed to Orbit"
    publisher: "NVIDIA Blog"
---

The next data centre NVIDIA wants to build has no ground beneath it. On 1 December 2026, at GTC Washington, NVIDIA and SpaceX [unveiled Kyber Galaxy](https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex), a version of the company's flagship Vera Rubin NVL72 rack rebuilt to run in space — the centrepiece of a new NVIDIA Space Computing platform for orbital data centres.

The idea is simple to state and hard to build: instead of beaming every satellite picture down to Earth for analysis, run the AI where the pictures are taken. A satellite could send down a finished answer — a flood map, a wildfire perimeter, a crop report — before the raw imagery behind it ever reaches the ground.

```stats
wide: true
caption: "Kyber Galaxy, as announced on 1 December 2026"
items:
  - value: "72"
    label: "Rubin GPUs"
    note: "Linked with 36 Vera CPUs as one system"
    tone: green
  - value: "36"
    label: "Vera CPUs"
    note: "Connected over NVLink"
    tone: blue
  - value: "1/3"
    label: "The size of the ground rack"
    note: "Same compute density, in a compact, cableless box"
    tone: neutral
  - value: "2027"
    label: "First flight targeted"
    note: "Reported by Reuters"
    tone: yellow
```

## Why put a supercomputer in orbit

Two pressures are pushing computing upward. On the ground, AI agents are consuming ever more tokens, and data centres face hard limits on power and cooling. Above, satellites now collect far more Earth observation data than they can analyse on board, and sending it all down takes time and bandwidth.

Orbital data centres sidestep both problems at once, at least on paper. Sunlight is abundant and uninterrupted for much of an orbit, and heat can be radiated straight into the vacuum of space. NVIDIA says the systems will run inference work that would otherwise burden Earth-based infrastructure, and process satellite sensor data close to where it is collected.

SpaceX brings the other half of the plan. The Kyber Galaxy hardware is designed to fly on Starmind, SpaceX's proposed network of solar-powered satellites — a network the US Federal Communications Commission authorised on 25 November 2026, allowing deployment of up to one million satellites, subject to conditions. SpaceX chief executive Elon Musk argues that fully reusable Starship rockets will make launching such infrastructure cheap enough to be worth doing, calling space "the most economically compelling place to put compute".

## Rebuilt for the harshest room in computing

A rack designed for a cooled data centre hall does not survive launch, radiation and vacuum unchanged. NVIDIA and SpaceX redesigned the NVL72 together, and the changes show how hostile orbit is to ordinary hardware:

- **Radiation hardening.** The design tolerates cosmic radiation and recovers from single-event upsets — the bit flips a stray particle can cause in a chip — instead of crashing.
- **No cables, no outgassing.** A single circuit-board midplane replaces the heavy cable cartridges of the ground rack, and the materials are chosen to release almost no gas in vacuum, where escaping vapour can fog lenses and coat sensors.
- **Cooling without air.** Liquid loops carry heat away from the chips, and deployable radiators release it into space. There is no air to carry heat away, so the radiators do the work a fan and a cold aisle would do on Earth.
- **The same software.** Developers keep the familiar CUDA stack, so a workload written for a ground-based Vera Rubin system can move to orbit without being rewritten. Geospatial tooling — the GeoNeMo toolkit and the cuGeo and cuRF libraries — travels with it, aimed at satellite imagery and mapping work.

The result, NVIDIA says, is the same compute density as the terrestrial rack in about a third of the size, making it easier to fit inside a spacecraft.

```timeline
title: "How the orbital plan came together"
items:
  - date: "25 Nov 2026"
    title: "Starmind gets the green light"
    body: "The US Federal Communications Commission authorises SpaceX to deploy up to one million Starmind satellites, subject to conditions."
  - date: "1 Dec 2026"
    title: "Kyber Galaxy unveiled"
    body: "NVIDIA and SpaceX announce the space-qualified Vera Rubin NVL72 at GTC Washington, as part of the new NVIDIA Space Computing platform."
  - date: "2027"
    title: "First flight targeted"
    tone: green
    body: "NVIDIA is targeting 2027 for the [first Kyber Galaxy flight](https://www.techrepublic.com/article/news-nvidia-spacex-kyber-galaxy-orbital-ai/), Reuters reported. No launch customer has been named."
```

## What is still unproven

For all the ambition, the announcement leaves the practical questions open. NVIDIA gave no weight, power draw or price for the space system, and named no first customer. A failed chip hundreds of kilometres up cannot be swapped by a technician, and every launch carries risk. Orbital congestion is a live concern too: a million-satellite authorisation, even a conditional one, means far more hardware sharing low Earth orbit.

The economics are the biggest open question. Musk's case rests on Starship flying often and cheaply, which is still a work in progress. And SpaceX is not alone in this race — China has its own plans for space-based data centres.

Still, the direction of travel is clear. If the 2027 flight happens, the first real test will be a practical one: whether a satellite can turn its own pictures into usable intelligence — a flood map in the hands of rescuers, a fire line drawn before the smoke clears — faster than the old way of shipping everything home first.

