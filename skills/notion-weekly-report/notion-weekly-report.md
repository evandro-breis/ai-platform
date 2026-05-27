---
title: Notion Weekly Report
description: Gera um relatório semanal a partir das pendências concluídas e dos destaques do período registrados no Notion, em Markdown pronto para coordenação.
type: skill
categories: [notion, productivity, documentation]
tools: [claude]
owner: productivity-guild
status: active
package: notion-work-management
tags: [notion, report, status]
---

# Notion Weekly Report

Generate a period report from Notion work items.

## Purpose

Summarize what got done and what stands out over a period, for coordination/management consumption.

## Inputs

- `period` (required): date range (e.g. `2026-05-19..2026-05-25`).
- `area` (optional): team or area filter.
- `format` (optional): `markdown` (default) or `slides`.

## Outputs

- A Markdown report: highlights, lowlights (by effort) and completed work items.
- Optionally, a standardized slide when `format: slides`.

## Constraints

- Only include items whose status and dates fall within `period`.
- Do not include financial or sensitive personal data.
- If no items match, state that clearly rather than padding the report.

## Examples

**Good:** `period: 2026-05-19..2026-05-25` → report with 6 completed items and 2 highlights.

**Bad:** Including in-progress items in the "completed" section.

## Part of a Package

Member of the **Notion Work Management** package, downstream of the `notion-orchestrator` agent.
