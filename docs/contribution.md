# Contribution Guide

This guide explains how to contribute **Agents** and **Skills** to this repository.

The primary goal is to keep contributions:
- Clear
- Reviewable
- Conceptually correct

---

## General Rules

Applies to all contributions:

- One concern per pull request
- Prefer examples over explanations
- No secrets, tokens, or credentials
- Keep changes scoped and intentional
- Markdown is the authoritative source

---

## Contributing an Agent

### What Agents Are For
Agents define:
- Role and identity
- Reasoning style
- Behavioral boundaries
- Refusal conditions

Agents answer:
> “How should the AI think and respond?”

---

### What Agents Must Include

- Role description
- Behavioral rules
- Constraints (Do / Don’t)
- Refusal scenarios
- Examples (good and bad)

---

### What Agents Must NOT Include

❌ Tool usage  
❌ API calls  
❌ Schemas  
❌ Deterministic execution logic  

If it performs an action, it does not belong in an agent.

---

### Agent Review Checklist

- [ ] Clear role definition
- [ ] Explicit behavior and constraints
- [ ] Refusal behavior documented
- [ ] Examples included
- [ ] No execution logic present

---

## Contributing a Skill

### What Skills Are For
Skills define:
- A single capability
- Expected inputs and outputs
- Reusable behavior

Skills answer:
> “What can the AI do?”

---

### Required Files

Every skill must include:
- A Markdown file describing the skill

Optional:
- A `.yml` file defining structured contracts

---

### Skill Markdown Requirements

The Markdown file must include:
- Purpose
- Inputs
- Outputs
- Constraints
- Examples

This file is the **source of truth**.

---

### Skill YAML Rules (Optional)

If a `.yml` file is included, it may contain:
- Input/output schemas
- Limits and constraints
- Structured metadata

It must NOT contain:
- Persona
- Tone
- Behavioral instructions
- Reasoning logic

If it reads like a prompt, it does not belong in YAML.

---

### Skill Review Checklist

- [ ] Single responsibility
- [ ] Markdown file is complete
- [ ] Examples included
- [ ] YAML (if present) is purely structural
- [ ] No agent-like behavior included

---

## Pull Request Expectations

Each PR should clearly state:
- What is being added or changed
- Why the change is needed
- Whether behavior changes

Breaking changes must be explicitly called out.

---

## Quality Bar

- Agents remain opinionated
- Skills remain neutral
- No mixing of concerns
- Prefer explicit over implicit behavior

---

## Final Notes

This repository favors:
- Human understanding
- Review-driven governance
- Gradual evolution

Automation, schemas, and enforcement can be added later without changing these rules.
