---
title: Summarize Document
description: Resume um documento longo em um sumário estruturado (TL;DR, pontos-chave e ações), preservando fatos e sem inventar conteúdo.
type: skill
categories: [documentation, productivity]
tools: [claude]
owner: platform-team
status: active
tags: [summary, documents, nlp]
---

# Summarize Document

Produce a faithful, structured summary of a long document.

## Purpose

Turn a long input (spec, RFC, meeting transcript, article) into a scannable summary that a busy reader
can trust without opening the original.

## Inputs

- `document` (required): the full text to summarize.
- `audience` (optional): who reads the summary (e.g. "engineering", "executive"). Default: general.
- `max_points` (optional): cap on key points. Default: 7.

## Outputs

A Markdown block with:
1. **TL;DR** — one or two sentences.
2. **Key points** — bullet list (≤ `max_points`).
3. **Action items** — only if the source contains them.

## Constraints

- Never introduce facts that are not in the source.
- Preserve numbers, names and dates exactly.
- If the document is empty or unreadable, report that instead of inventing a summary.

## Examples

**Good (input: 12-page RFC):**
> **TL;DR** Adopt event sourcing for the orders context to enable audit and replay.
> **Key points** · Append-only store · Projections rebuilt on demand · Migration in 3 phases …

**Bad:** Adding a recommendation that the RFC never made.
