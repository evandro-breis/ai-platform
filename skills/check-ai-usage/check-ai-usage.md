---
title: Check AI Usage
name: check-ai-usage
description: Audita a atividade do GitHub Copilot e do Cursor a partir de arquivos de telemetria exportados, comparando o padrão de uso individual com a estratégia de AI para desenvolvedores.
type: skill
categories: [observability, productivity]
tools: [claude]
owner: platform-team
status: active
tags: [copilot, cursor, telemetry, adoption]
---

# AI Usage Check

Check AI tool usage by analyzing exported telemetry files from GitHub Copilot and Cursor.

## Overview

AI usage is a critical aspect of modern software development. We consider that a user is using AI tools effectively when they:
- Regularly use the AI tools to assist in coding tasks.
- Use the tool more than 12 days per month.


## When to Use This Skill

### Asked to analyse AI tool usage
Trigger when:
- Receiving files from GitHub Copilot or Cursor telemetry exports

**References:** `references/github-copilot-export-model.ndjson`, `references/cursor-export-model.csv`, `references/user-list.csv`, `references/layout-reference.html`

## AI tool usage Protocol

### Response Pattern
READ THE FILES → UNDERSTAND → VERIFY CONSISTENCY → RESPOND

### Process
1. Get files from GitHub Copilot or Cursor
2. Analyse the frequency of usage for each user
3. Compare against the threshold of 12 days per month
4. Make sure to verify if the users with low usage and no usage at all are new joiners. We consider new joiners as those who have joined within the last month. To check this, a "License Activation Date" may be provided in a csv file with all users. Ask for the file if it was not provided. The complete list of users will be on csv provided, so you can check all users, not only who is using the tools
5. Create only one report summarizing findings by CTO in html format. Highlight users who meet or exceed the threshold with green color, who is using less than expected with yellow color, and who is not using at all with red color
6. Use the `references/layout-reference.html` as a template for the report layout.

## Bottom Line
1. Do not create a report for each user. Create only one report summarizing findings.
2. Financial information about the users should not be included in the report.
