---
title: Prototyping an adaptive-clarity display for XR
summary: >-
  Lead prototype engineer for a vision science research team developing a
  display feature that keeps XR images clear as lighting changes.
company: Meta
role: Systems Engineer
period: 2023–Present
area: Graphics
impact: Perceived quality equal to a 45–59% brighter display
order: 1
draft: false
---
<!--
To make this stronger, add 2–3 sentences under "Key decisions" on the hardest
technical tradeoff in the prototype (latency, rendering pipeline, hardware
interface). Keep it to what's already public.
-->

## Context

A vision science research team had an algorithm for adaptive-clarity on XR displays. There was an urgent need to get a prototype of this algorithm up and running of Meta hardware. The prototype was necessary to discern how well the algorithm improved user satisfaction with image clarity in changing lighting conditions.

## My role

I was the lead prototype engineer working alongside the researchers. I built the
working Unity prototypes on Meta hardware. They used these prototypes to develop
the feature and evaluate it with real participants. I provided support throughout
the user study process.

A key win was keeping frame time under 4ms despite the heavy processing load on very light hardware. This enabled the full processing suite to be used.

## Result

- In a subjective study, the method improved perceived visual quality by as much as
  a **45–59% increase in display luminance** would. That means AR glasses can show
  the same quality at lower display power.
- The researchers' paper, [*AROMA: Augmented Reality Optimized Tone Mapping*](https://dl.acm.org/doi/10.1145/3842539)
  ([author's copy, PDF](https://achapiro.github.io/Cha26/Cha26.pdf)), received a
  **SIGGRAPH Asia Best Paper Honorable Mention**.
