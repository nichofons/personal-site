---
title: Crash recovery for an ML-driven adaptive testing library
summary: >-
  Added stop and cold-restart support to an internal ML-driven A/B testing
  library, so crashed study sessions resume mid-study instead of starting over.
company: Meta
role: Systems Engineer
period: 2023–Present
area: AI/ML
impact: Crashed sessions resume mid-study
order: 3
draft: false
---
<!--
To make this stronger, add a sentence on how you verified that a rebuilt
model state matched the original (tests, replaying histories, etc.).
-->

## Context

An internal A/B testing library (Python, MATLAB, Unity) picks each next trial in a
study adaptively, using a model updated from the participant's earlier responses.
If a session crashed, that model state was lost, and the participant's progress
went with it.

## What I did

I extended the library with **stop and cold-restart** support. On restart, it
rebuilds the adaptive model's state from the participant's recorded history, then
continues where the session left off. Created and ran a suite of tests with mock user data to ensure the model's state matched the expected state.

## Result

Crashed sessions now **resume mid-study** rather than restarting, which saves
participant time and keeps study data consistent.
