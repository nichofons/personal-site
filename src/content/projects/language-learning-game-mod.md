---
title: "Language-Learning Game Mod"
summary: "A client-side game mod that shows translated names next to the originals, built from one codebase for several game versions and mod loaders, with automated release builds."
stack: ["Java", "Gradle", "Mixin", "GitHub Actions"]
order: 3
draft: false
---

*Source available on request: [email me](mailto:nicholas.a.fonseca@gmail.com).*

## Why

Games are full of short, concrete vocabulary that players see over and over. Pairing each name
with its translation turns that repetition into practice, without changing how the game plays.

## How it works

- **No translation service.** Translations come from the language files the game and other
  installed mods already ship, so nothing goes over the network and the wording is the same as
  the game's own. Names a player has customized are left alone.
- **Bilingual search.** The mod adds the translated names to the game's own search indexes and
  to several popular companion mods, so players can find an item using whichever language they
  remember.
- **Plays well with others.** Integrations with other widely used mods are optional: each one
  loads only when that mod is installed, through its plugin API.
- **Fully localized itself.** The mod's own settings screen and messages are translated into
  more than twenty languages.

## Engineering

- **One codebase, several targets.** Shared logic lives in a common Gradle module. Thin
  loader-specific modules handle startup and events, and bytecode patches (Mixin) are kept to a
  minimum. Every supported game version gets a separate branch.
- **One-click releases.** A GitHub Actions workflow builds every supported game version and mod
  loader and attaches all the builds to a single release, so versions never drift apart.
- **Tests.** Unit tests cover config handling, text resolution and the search index, and run on
  every build.
