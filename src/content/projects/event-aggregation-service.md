---
title: "Real-Time Event Aggregation Service"
summary: "A self-hosted service that merges live event streams from several third-party platforms into one feed, with automation rules and on-device speech-to-text."
stack: ["Python", "FastAPI", "asyncio", "SQLite", "React", "faster-whisper"]
order: 2
draft: false
---

*Source available on request: [email me](mailto:nicholas.a.fonseca@gmail.com).*

## Why

Live events from different platforms arrive through different protocols: some push over
websockets, some only offer polling against a strict daily quota. This service is one place that
collects all of them in order, keeps a searchable record, and reacts to them automatically,
running entirely on the user's own machine.

## How it works

- **One event bus.** A connector per platform turns its events into a shared
  format and publishes them to an asyncio event bus. Storage, the dashboard and the automation
  engine all subscribe to that bus, so adding a platform means writing one connector.
- **Connectors that recover on their own.** Websocket connectors reconnect with backoff. OAuth
  tokens refresh before they expire, and secrets live in the operating system's credential store,
  not in config files.
- **Polling within a budget.** One platform allows only a fixed number of API units per day. The
  service tracks what it has spent, slows its polling as it nears a warning level, and stops
  until the daily reset instead of failing mid-session.
- **Restart-safe sessions.** If the service restarts mid-session, it reattaches to the same
  session once each platform confirms it's still active, so the record has no gaps or duplicates.
- **Speech-to-text in its own process.** Microphone audio is transcribed on the GPU with
  faster-whisper, falling back to a smaller model on the CPU. It runs in a separate process so a
  slow model never stalls the event loop. Each transcribed line is timestamped and
  interleaved with the events in one timeline, which can be searched and exported as JSON, Markdown
  or CSV.
- **Automation rules.** Rules of the form "when this event matches these filters, run this
  action" have cooldowns, an on/off switch, a test button and a log of recent runs.
- **Local first.** The API and React dashboard listen only on localhost by default. LAN access
  for a tablet is opt-in.

## Testing

Every external service has a fake server in the test suite, plus simulated microphone input and
a stand-in transcription model. That lets the whole pipeline, from incoming event to stored record to fired rule,
run in CI without any accounts or hardware.
