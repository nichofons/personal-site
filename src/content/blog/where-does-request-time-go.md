---
title: "Where does an HTTP request's time actually go?"
description: "Breaking a single HTTPS request into DNS, TCP, TLS, and server time, and what each phase tells you when something is slow."
date: 2026-12-30
tags: ["networking", "http", "tools"]
draft: true
---

<!--
Outline: expand each bullet into 1–3 short paragraphs. Target 600–900 words.
Use real reqtrace output as your figures.
-->

## The question

- A concrete moment: "the API is slow." Where do you even start?

## Anatomy of a request

- DNS lookup: caching, resolvers, why it's sometimes 0 ms
- TCP handshake: one round trip, why distance matters
- TLS handshake: TLS 1.3 vs 1.2 round trips, session resumption
- Time to first byte: the server's share
- Download: size, congestion window

## Measuring it

- Show `reqtrace` output for a nearby vs. a faraway server
- Show a cold vs. warm (keep-alive) connection

## What each slow phase usually means

- Slow DNS → ...
- Slow TLS → ...
- Slow TTFB → ...

## Takeaways

- Three bullets the reader can use tomorrow.
- Link to the reqtrace repo.
