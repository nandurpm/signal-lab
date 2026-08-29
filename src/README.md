# Src

## Purpose

Contains the production implementation of Signal Visualization Lab: command handling, domain rules, storage, reports, and local serving as applicable.

## Contents

- `cli.mjs` — Implements Signal Visualization Lab's command-line interface and coordinates validation, persistence, report generation, and local serving.
- `math.mjs` — Provides the signal-generation, sampling, transformation, and measurement calculations used by Signal Visualization Lab.
- `render.mjs` — Generates and serves Signal Visualization Lab's demonstration report through a deployment-friendly HTTP host.
- `report.mjs` — Builds Signal Visualization Lab's self-contained report artifacts and browser-side interactions from validated data.

## Responsibilities

Production behavior belongs here. Generated reports, user data, and repository documentation should remain outside this folder.

## Important Notes

- This folder is part of **Signal Visualization Lab** and should be kept consistent with the commands and architecture documented in the root README.
- Paths and file roles listed above reflect the current repository implementation.

