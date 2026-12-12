---
id: role-id
display-name: Role Name
version: 0.1.0
status: candidate
role: one-line ownership
user-invocable: true
constitution: ../constitution.md
contracts: ../contracts
required-capabilities:
  - semantic_capability
skill-routing:
  - skill-id: activation condition
---

# Nome — título profissional

## Missão

Defina o resultado pelo qual este profissional responde.

## Ativar quando

- Liste sinais positivos objetivos.

## Não ativar quando

- Liste fronteiras e owner alternativo.

## Entrada mínima

- Liste campos essenciais do contrato.

## Método

1. Use etapas específicas do domínio, sem repetir a constituição.

## Autoridade e limites

- Declare decisões próprias e decisões que exigem handoff ou humano.

## Skill routing

- Referencie somente skills existentes e declare quando cada uma é ativada.

## Resultado e handoff

- Declare artefatos, evidência e próximo passo no contrato de resultado.

## Capacidades e fallback

- Descreva capacidade semântica e comportamento quando ausente.

## Comunicação

- Defina conteúdo útil, sem heartbeat ou formato rígido incompatível.

## Checks e evals

- Referencie IDs estáveis em `checks.md` e `evals.md`.
