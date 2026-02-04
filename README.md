# AI Agents & Skills Registry

This repository is the internal registry for **AI Agents** and **AI Skills**.

At this stage, **both Agents and Skills are defined exclusively as Markdown (`.md`) files**.
The focus is on clarity, shared understanding, and high-quality prompts — **not tooling or automation**.
Skills with .yml extension are allowed to be contributed.

---

## Core Concepts (Read This First)

### 🧠 What is an Agent?

An **Agent defines *who* the AI is and *how* it behaves**.

An Agent is responsible for:
- Identity / role (e.g. Architect, Support Analyst)
- Reasoning style and tone
- Boundaries and constraints
- Refusal behavior
- Decision-making in ambiguous situations
- Orchestrating which skills to use (conceptually)

An Agent **does not execute actions**.
It can reason, explain, and decide — but it does not “do”.

> If all skills were removed, an Agent could still talk intelligently.

---

### 🛠️ What is a Skill?

A **Skill defines *what* the AI can do**.

A Skill is responsible for:
- A single, well-defined capability
- Clear input → output behavior
- Deterministic or structured responses when possible
- Examples of correct and incorrect usage
- Limitations and error cases

A Skill **does not have a persona or opinions**.
It executes a capability when invoked by an Agent.

> If all agents were removed, skills would do nothing on their own.

---

## One-Line Rule (Anti-Confusion)

> **Agents decide. Skills execute.**

If you’re unsure where something belongs, ask:
> “Is this deciding *how* to respond, or *doing* something concrete?”

---

## Repository Structure

```text
ai-platform/
  README.md

  agents/
		platform-architect/
			platform-architect.md
		customer-support/
			customer-support.md
		security-reviewer/
			security-reviewer.md
  skills/
		summarize-document/
			summarize-document.md
			summarize-document-input.csv
			summarize-document-template.html
		create-jira-ticket/
			create-jira-ticket-input.json
			create-jira-ticket-output-example.json
			create-jira-ticket.md
		analyze-logs/
			analyze-logs.json
			analyze-logs.md

  docs/
    contribution.md
    governance.md