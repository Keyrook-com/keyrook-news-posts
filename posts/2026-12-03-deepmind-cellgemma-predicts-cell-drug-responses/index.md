---
title: "CellGemma predicts how cancer cells react to drugs before they reach the lab"
summary: "Google DeepMind introduced CellGemma on 1 December: an open model trained on 564 million cell states that predicts how human cells respond to drugs, cytokines and CRISPR edits."
date: 2026-12-03T00:05:00Z
section: tech
tags: [deepmind, gemma, ai-research, cancer-research, open-source]
layout: feature
accent: green
kicker: "Open research model"
pointsTitle: "In short"
points:
  - "CellGemma predicts how a human cell changes gene activity after a drug, a cytokine or a CRISPR edit."
  - "Trained on more than 564 million cell states, it runs on a single workstation graphics card."
  - "With academic partners it found drugs that made resistant thyroid cancer cells vulnerable to CAR T therapy in lab tests."
  - "The weights are open under Apache 2.0 on Hugging Face, for research use."
affects:
  - name: "Gemma"
  - name: "Google DeepMind"
image:
  file: "cellgemma.webp"
  alt: "The word CellGemma over a network of connected cells"
  caption: "Image: Google DeepMind"
sources:
  - url: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/"
    title: "CellGemma: Predicting cell responses to help accelerate cancer research"
    publisher: "Google DeepMind"
---

Choosing a cancer drug is often educated guesswork. One compound can ripple through many pathways at once, and the same dose can behave differently in different cell types, so labs end up testing candidates one at a time at the bench. Google DeepMind's new model, CellGemma, is built to shrink that guesswork: it predicts how a human cell will react to a candidate treatment before anyone picks up a pipette.

DeepMind introduced the model on 1 December. It is an open foundation model for cellular responses, built on the Gemma 4 E4B architecture and trained on more than 564 million cell states.

```stats
wide: true
items:
  - value: "564M+"
    label: "Cell states trained on"
    note: "Across drugs, cytokines and CRISPR edits"
    tone: green
  - value: "~20,000"
    label: "Genes screened"
    note: "Genome-wide screen with academic partners"
    tone: blue
  - value: "15,000"
    label: "Drugs screened"
    note: "Chemical screen for the same target"
    tone: blue
  - value: "32"
    label: "Benchmarks beaten"
    note: "Beat the population average on all 32"
    tone: green
```

## What it predicts

CellGemma takes a cell's starting state — from a patient tumour, an immune cell or a lab cell line — plus a proposed intervention, and predicts how that cell's gene activity shifts away from the average response. It covers four kinds of intervention:

```cards
columns: 2
wide: true
items:
  - title: "Chemical medicines"
    icon: flask
    tone: blue
    body: "Small-molecule drugs and how a cell reacts to each one."
  - title: "Immune signals"
    icon: shield
    tone: green
    body: "Cytokines, the proteins immune cells use to talk to each other."
  - title: "CRISPR edits"
    icon: dna
    tone: blue
    body: "Genetic perturbations, including combinations of several genes at once."
  - title: "Real-world treatments"
    icon: hospital
    tone: green
    body: "Responses drawn from patient tumour datasets."
```

Three design choices carry the model. Each human gene gets its own token — nearly 20,000 of them — so a gene is never split into pieces the way a language model splits an unfamiliar word. Each prediction is paired with biological context, such as a drug's molecular structure or the local protein network around a gene target. And instead of predicting thousands of unchanged background genes, the model outputs only the compact list of genes that move up or down relative to the expected average, which isolates the true treatment effect.

The result is a model one-sixth the size of DeepMind's 27-billion-parameter model from last year, yet one that captures nearly 50% more true biological signal than a simple statistical average. It was the only model in DeepMind's study to beat the population average across all 32 benchmark evaluations of gene-activity prediction. And its small footprint means a lab can run large virtual screens quickly and privately on a single modern workstation graphics card, with no cloud cluster required.

## From prediction to the lab bench

A prediction only matters if it works in real cells. DeepMind set the model an oncology challenge with its academic partners: could it find a way to sensitise tumour cells that barely display a target antigen to CAR T immunotherapy?

CAR T therapy engineers a patient's immune cells to hunt cancer cells carrying a specific surface target, and it has transformed blood cancer treatment. But it struggles where tumour cells do not display enough of the target. The team aimed at GPNMB, an antigen now drawing interest across several cancers, and ran more than a million virtual simulations: a genome-wide screen of nearly 20,000 human genes and a chemical screen of 15,000 drugs, looking for anything that raises GPNMB expression on tumour cells.

CellGemma's shortlist delivered. In thyroid cancer cell lines with low or undetectable GPNMB, several of the prioritised drugs raised the protein's levels on the tumour cells. Pre-treating those cells with one of the drugs, then adding human GPNMB CAR T cells, eliminated the tumour cells over 48 hours of live-cell microscopy — while CAR T cells alone could not clear them.

```callout
tone: blue
title: "A research tool, not a treatment"
icon: info
body: |
  The CAR T result is a laboratory proof of concept, not patient care. CellGemma is a tool for disease modelling and for choosing which drug combinations deserve bench time, and the drugs it prioritised still need the full path of lab and clinical testing.
```

## Try it

The model is released under an open Apache 2.0 licence, with weights on Hugging Face and access through Google Colab and Google AI Studio. DeepMind published a full scientific preprint alongside the release, and is inviting a small number of research teams to propose collaborations. For a lab choosing between thousands of untested drug and gene combinations, a model that can rank them before the bench work starts is a practical change — and this one is free to download.
