---
title: Governança
description: Como Agents e Skills são governados neste repositório — princípios, definições, propriedade e ciclo de vida.
---

> Fonte canônica: [`docs/governance.md`](https://github.com/nstechhub/ai-platform/blob/main/docs/governance.md) no repositório.

A governança garante clareza conceitual, qualidade consistente, evolução segura e propriedade clara.
É intencionalmente leve e conduzida por pessoas.

## Princípios

1. **Agents decidem, Skills executam**
2. **Markdown é a fonte da verdade**
3. **Clareza acima de esperteza**
4. **Revisão humana antes de automação**

## Definições

**Agents** definem quem a IA é, como raciocina, como se comporta e quando deve recusar. Vivem em `agents/`,
são definidos exclusivamente em `.md`, não executam ações e não chamam ferramentas.

**Skills** definem o que a IA pode fazer — uma capacidade única e reutilizável, com entradas e saídas
esperadas. Vivem em `skills/`, incluem um `.md` (e opcionalmente um `.yml` estrutural) e não contêm tom,
persona ou regras de raciocínio.

## Propriedade

Todo Agent e Skill tem um **dono claro**, definido por propriedade da pasta, responsabilidade de revisão
e conhecimento de domínio — garantindo accountability, consistência e manutenção de longo prazo.

## Níveis de impacto de mudança

| Tipo de mudança | Impacto |
|-----------------|---------|
| Correção de digitação / redação | Baixo |
| Novo exemplo | Baixo |
| Nova skill | Médio |
| Mudança de comportamento de skill | Alto |
| Mudança de comportamento de agent | Alto |

## Depreciação

Agents depreciados devem ser claramente marcados no Markdown, explicando o motivo e o substituto.
Skills depreciadas permanecem documentadas, com sucessor sugerido quando possível; remoção exige aviso prévio.
Mudanças silenciosas de comportamento não são permitidas.

## Aplicação

Nesta fase, a governança é aplicada por **revisão humana** — não há validação automática.
Automação pode ser adicionada depois sem alterar estes princípios.
