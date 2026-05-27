---
title: Notion Create Task
description: Cria uma pendência (tarefa) no database de trabalho do Notion a partir de uma descrição livre, com título, contexto e relações validadas.
type: skill
categories: [notion, productivity]
tools: [claude]
owner: productivity-guild
status: active
package: notion-work-management
tags: [notion, task, workflow]
---

# Notion Create Task

Create a work item ("pendência") in the team's Notion workspace.

## Purpose

Capture an actionable piece of work as a structured Notion task, ready to be picked up.

## Inputs

- `summary` (required): one-line description of the work.
- `context` (optional): background, links, acceptance notes.
- `assignee` (optional): person responsible (must exist in the workspace).
- `due` (optional): due date (ISO 8601).

## Outputs

- The created task's URL and id.
- A short confirmation of the fields written.

## Constraints

- Validate `assignee` against existing users before writing; never create a phantom person.
- Do not set a persona or tone — this skill only executes the capability.
- If `summary` is empty, return an error instead of creating an empty task.

## Examples

**Good:** `summary: "Revisar índice da tabela orders"` → creates task, returns URL.

**Bad:** Inventing an assignee that does not exist in the workspace.

## Part of a Package

Member of the **Notion Work Management** package. The `notion-orchestrator` agent decides when to call it.
