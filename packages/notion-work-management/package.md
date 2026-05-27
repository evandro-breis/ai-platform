---
type: package
title: Notion Work Management
description: Conjunto coeso de skills e um agente para gestão de trabalho e conhecimento no Notion — capturar tarefas, gerar relatórios e rotear entradas para o lugar certo.
categories: [productivity, notion]
tools: [claude]
mcp: [notion]
owner: productivity-guild
status: active
version: "1.0.0"
members:
  - agent/notion-orchestrator
  - skill/notion-create-task
  - skill/notion-weekly-report
tags: [notion, productivity, bundle]
---

## Como usar

1. O time envia uma atualização em texto livre.
2. O **Notion Orchestrator** classifica a intenção e roteia.
3. A skill correspondente executa a escrita no Notion.

> Este pacote demonstra que skills **e** agents podem compor um mesmo bundle, e que a categorização
> (`productivity`, `notion`) pode existir no nível do pacote.
