---
title: Secure Coding Baseline
description: Linha de base de codificação segura da nstech — validação de entrada, autorização, segredos e tratamento de dados sensíveis.
type: rule
categories: [security, quality]
owner: security-team
status: active
tags: [appsec, owasp, secrets]
---

# Secure Coding Baseline

Requisitos mínimos de segurança para qualquer código que chegue à `main`.

## Regras

- **Autorização** derivada sempre do principal autenticado, nunca de um id vindo do corpo da requisição.
- **Validação de entrada** em todas as fronteiras; rejeite por padrão (allow-list, não deny-list).
- **Segredos** nunca no código ou em logs — use o cofre de segredos / variáveis de ambiente.
- **Consultas parametrizadas** sempre; proibido concatenar SQL com entrada do usuário.
- **Dados sensíveis** (PII, financeiro) não vão para logs nem para relatórios de uso.
- **Tokens de concorrência** em entidades sujeitas a edição simultânea.

## Não fazer

- Confiar em validação somente no cliente.
- Logar `Authorization`, tokens ou payloads completos de requisições.
- Desabilitar verificação de certificado "temporariamente".

## Exemplo

```csharp
// Bom: identidade vem do principal autenticado
var userId = User.GetUserId();
var order = await _orders.GetForUserAsync(userId, orderId, ct);
```
