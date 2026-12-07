---
title: "Fixing missed handovers in a satellite constellation simulator"
summary: "Developed features for a hardware-in-the-loop simulator of OneWeb's 600+ satellite internet constellation, and eliminated cascading missed handovers."
company: "Qualcomm"
role: "Software Engineer"
period: "2018–2022"
area: "Networking"
impact: "Cascading missed handovers eliminated"
order: 5
draft: false
---

<!--
To make this stronger, add what the profiling showed (e.g. lock contention,
GIL-bound threads, timer drift) and what the refactor changed.
-->

## Context

OneWeb is a low-Earth-orbit internet constellation of 600+ satellites. Qualcomm
used a hardware-in-the-loop simulator of it to test user terminals: the real
terminal hardware talks to a simulated sky, and has to hand over between
satellites as they pass overhead.

## What I did

- Developed features for the simulator.
- Tracked down **cascading missed handovers**: one late handover made the next one
  late too. I found the cause by **profiling the simulator's Python threading
  model**, then refactored it.

## Result

The cascading missed handovers were **eliminated**, so terminal test runs
reflected the terminal's behavior rather than the simulator's timing.

## Related work

I also built a Python tool that simulates wireless VR network traffic. External
hardware partners used it to validate next-generation Snapdragon chips.
