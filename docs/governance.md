# Governança

Princípios e ciclo de vida dos artefatos do registro.

Governança leve, conduzida por revisão humana.

## Princípios

1. **Agents decidem, Skills executam.** Agents carregam persona, raciocínio e limites; Skills carregam capacidades concretas.
2. **Markdown é a fonte da verdade.** O site só renderiza o que está versionado.
3. **Clareza acima de esperteza.** Prefira a forma óbvia.
4. **Revisão humana antes de automação.** Validação automática (build) cobre forma; intenção cabe ao reviewer.

## Propriedade

Todo artefato tem um **dono** — pessoa ou time responsável pela revisão e manutenção. Registre em `owner` no frontmatter.

## Depreciação

- Marque `status: deprecated` no frontmatter e explique o motivo + substituto no corpo.
- Remoção exige aviso prévio em PR separado.
- Mudança silenciosa de comportamento não é permitida — vire `status: draft` enquanto reformula.

## Aplicação

A governança é aplicada por **revisão de PR**. O build cobre integridade estrutural (schema, taxonomia, refs MCP); o resto é leitura humana.
