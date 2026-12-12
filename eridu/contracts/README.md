# Contratos canônicos — Eridu Harness

> Status: contrato canônico do Eridu Harness.
> Schema version inicial: `0.1.0`.

## Finalidade

Estes contratos tornam estado, handoffs, resultados e aprovações verificáveis sem depender da sintaxe de um host.

| Contrato | Arquivo | Producer principal | Consumer principal |
|---|---|---|---|
| tarefa | `task.schema.json` | Enki ou profissional em chamada direta | owner, checks e adapters |
| handoff | `handoff.schema.json` | Enki ou especialista solicitante | Enki e próximo owner |
| resultado | `result.schema.json` | profissional que executou a etapa | Enki, humano ou revisor |
| aprovação | `approval.schema.json` | quem identifica ação controlada | humano autorizador e executor |

## Regras de uso

- IDs são estáveis dentro do ciclo da tarefa.
- `schema_version` identifica a semântica do contrato, não a versão do agent.
- Roles usam IDs ASCII: `enki`, `mushdamma`, `kulla`, `nisaba`, `shamash`, `gula`, `human`.
- Campos `extensions` permitem metadados de adapter sem alterar o significado canônico.
- O adapter pode converter estes objetos para Markdown, YAML, JSON ou UI, mas deve ser capaz de reconstruir os campos obrigatórios.
- Valores ausentes não podem ser inventados. Informação essencial ausente bloqueia ou devolve o handoff.
- `from_role` e `to_role` devem ser diferentes; validação cruzada fica a cargo de um check porque JSON Schema não compara diretamente dois campos.
- todo handoff declara `decision_gate`: `none`, `non_blocking` ou `blocking`, com IDs estáveis para cada decisão;
- decisão `blocking` pendente exige task em `awaiting_human`, owner `human` e impede handoff de implementação ou review;
- resposta humana resolve somente os IDs de decisão que ela cobre explicitamente; decisões restantes continuam pendentes;
- Quando `independent_required` for verdadeiro, o schema exige `reviewer: shamash`.
- Decisões de aprovação diferentes de `pending` exigem identificação em `decided_by`.
- Os schemas verificam estrutura; comportamento correto continua dependendo de checks e evals.

## Fluxo mínimo

```text
task
  → handoff para owner
  → result do owner
  → [decision gate humano, se blocking]
  → [approval ou handoff de review, se necessário]
  → result da revisão/verificação
  → atualização do task state
```

## Estados e resultados

O contrato de tarefa usa os estados definidos na constituição. O contrato de resultado descreve o desfecho de uma etapa, não substitui o estado da tarefa.

- `completed`: etapa executada e evidenciada;
- `partially_verified`: resultado disponível com lacunas explícitas;
- `blocked`: impedimento sem caminho seguro autônomo;
- `changes_requested`: revisão exige retorno ao owner;
- `rejected`: artefato não atende ao gate;
- `cancelled`: etapa encerrada por decisão autorizada.

## Evolução

Mudança incompatível exige nova versão de schema e migração documentada. Adição opcional compatível pode incrementar versão minor. Correção editorial ou constraint equivalente pode incrementar patch após validação.
