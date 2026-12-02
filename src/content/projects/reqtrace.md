---
title: "reqtrace"
summary: "A CLI that breaks an HTTP request into DNS, TCP, TLS, time-to-first-byte and download phases, and draws a waterfall in your terminal."
stack: ["Go", "net/http/httptrace", "CLI"]
repo: "https://github.com/your-handle/reqtrace"
order: 1
draft: true
---

<!-- Add a demo GIF: put it in public/projects/reqtrace.gif and uncomment. -->
<!-- ![reqtrace demo](/projects/reqtrace.gif) -->

## Why

When a request is slow, the first question is *where* the time went. `curl -w` can tell
you, but the output is hard to read at a glance and harder to compare across runs.

## What it does

```text
$ reqtrace https://example.com
DNS        ██                      12 ms
TCP          ███                   18 ms
TLS             ██████             41 ms
TTFB                  ████████     55 ms
Download                      █     6 ms
Total                             132 ms
```

- Colored waterfall of each phase
- `--json` for scripting and CI
- `-n 10` to repeat and show p50 / p95

## How it works

Short explanation of `httptrace.ClientTrace` hooks and how phases are timed.

## What I learned

One or two things that surprised you. Link to the blog post.
