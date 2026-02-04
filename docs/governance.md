# Governance

This document defines how **AI Agents** and **AI Skills** are governed in this repository.

The goal of governance is to ensure:
- Conceptual clarity
- Consistent quality
- Safe evolution
- Clear ownership

Governance is intentionally lightweight and human-driven.

---

## Core Principles

1. **Agents decide, Skills execute**
2. **Markdown is the source of truth**
3. **Clarity over cleverness**
4. **Human review before automation**

---

## Definitions

### Agents
Agents define:
- Who the AI is
- How it reasons
- How it behaves
- When it must refuse

Agents represent **organizational behavior** and **decision-making style**.

Agents:
- Live in `agents/`
- Are defined exclusively in `.md`
- Do not execute actions
- Do not call tools

---

### Skills
Skills define:
- What the AI can do
- A single, reusable capability
- Expected inputs and outputs

Skills represent **capabilities**, not personas.

Skills:
- Live in `skills/`
- Must include a `.md` file
- May optionally include a `.yml` file for structured contracts
- Do not contain tone, persona, or reasoning rules

---

## Ownership

Every Agent and Skill must have a **clear owner**, defined implicitly by:
- Folder ownership
- Review responsibility
- Domain knowledge

Ownership ensures:
- Accountability
- Consistency
- Long-term maintainability

---

## Change Impact Levels

| Change Type | Impact |
|-----------|--------|
| Typo / wording clarification | Low |
| New example | Low |
| New skill | Medium |
| Skill behavior change | High |
| Agent behavior change | High |

Higher-impact changes require more careful review.

---

## Deprecation Policy

### Agents
- Must be clearly marked as deprecated in the Markdown file
- Should explain why and what replaces them (if applicable)
- Silent behavior changes are not allowed

### Skills
- Deprecated skills must remain documented
- A successor skill should be suggested when possible
- Removal requires prior notice

---

## Conflict Resolution

When disagreement occurs:
1. Favor conceptual correctness
2. Prefer least surprising behavior
3. Defer to domain ownership
4. Document decisions clearly

---

## Enforcement

At this stage:
- Governance is enforced by **human review**
- There is no automated validation
- Reviewers are expected to enforce these rules manually

Automation may be added later without changing these principles.
