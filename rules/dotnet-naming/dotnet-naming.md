---
title: .NET Naming Conventions
description: Regras de nomenclatura para projetos .NET da nstech — casing, prefixos, assíncronos e organização de namespaces.
type: rule
categories: [quality, devops]
owner: platform-team
status: active
tags: [dotnet, csharp, conventions]
---

# .NET Naming Conventions

Regras de nomenclatura aplicáveis a todo código C#/.NET da nstech. Reviewers devem fazê-las cumprir.

## Regras

- **PascalCase** para tipos, métodos, propriedades e constantes públicas.
- **camelCase** para variáveis locais e parâmetros; `_camelCase` para campos privados.
- Interfaces começam com `I` (`IOrderRepository`).
- Métodos assíncronos terminam com o sufixo `Async` (`GetOrderAsync`).
- Um tipo público por arquivo; o nome do arquivo casa com o tipo.
- Namespaces seguem a estrutura de pastas e o bounded context (`Nstech.Orders.Domain`).

## Não fazer

- Abreviações obscuras (`mgr`, `svc`) em APIs públicas.
- Notação húngara (`strNome`, `iTotal`).
- Sufixo `Async` em métodos síncronos.

## Exemplo

```csharp
public interface IOrderRepository
{
    Task<Order?> GetOrderAsync(Guid orderId, CancellationToken cancellationToken);
}
```
