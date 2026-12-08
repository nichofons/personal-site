---
title: "reqtrace"
summary: "A CLI that breaks an HTTP request into DNS, TCP, TLS, time-to-first-byte and download phases, and draws a waterfall in your terminal."
stack: ["Go", "net/http/httptrace", "CLI"]
repo: "https://github.com/nichofons/reqtrace"
order: 1
draft: true
---

![reqtrace in a terminal: a colored waterfall for one request to go.dev, then p50 and p95 per phase over 10 runs](/projects/reqtrace-demo.svg)

## Why

When a request is slow, the first question is *where* the time went. `curl -w` can tell
you, but the output is hard to read at a glance and harder to compare across runs.

## What it does

A real run against go.dev:

```text
$ reqtrace go.dev
GET https://go.dev/ · 200 OK · HTTP/2.0 · TLS 1.3 · 216.239.36.21:443 · 63.6 kB

DNS        ██████████                                  48 ms
TCP                  ████                              23 ms
TLS                      ██████████                    49 ms
TTFB                               ███████████████     75 ms
Download                                          █     6 ms
Total                                                 201 ms
```

Repeating it ten times gives the typical (p50) and slow-case (p95) cost of each phase.
DNS drops to under a millisecond after the first run because the operating system caches
the answer, while the server's response time (TTFB) has the widest spread:

```text
$ reqtrace -n 10 go.dev
GET https://go.dev/ · 200 OK · HTTP/2.0 · 10 runs

           p50 waterfall                                 p50      p95
DNS        █                                          0.5 ms     5 ms
TCP        ██████                                      19 ms    26 ms
TLS              █████████                             29 ms    43 ms
TTFB                      ████████████████████████     75 ms   146 ms
Download                                          █     5 ms     9 ms
Total                                                 133 ms   216 ms
```

- Colored waterfall of each phase
- `--json` for scripting and CI
- `-n 10` to repeat and show p50 / p95

## How it works

Short explanation of `httptrace.ClientTrace` hooks and how phases are timed.

## What I learned

One or two things that surprised you. Link to the blog post.
