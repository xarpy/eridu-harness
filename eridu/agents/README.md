# Agents canônicos — Eridu Harness

> Status: candidatos da Etapa 4; ainda não promovidos para adapters de host.  
> Constituição: `../constitution.md`.
> Contratos: `../contracts/`.

Composição: `../role-prompting.md`. Processo: `../development-process.md`. Skills: `../skills/catalog.md`.

Segurança: `../security/` define threat model, policy e permissions aplicáveis ao núcleo.

## Finalidade

Este diretório contém a definição canônica e independente de host dos seis profissionais do Eridu Harness. Os arquivos não usam paths de descoberta, nomes concretos de tools ou mecanismos de subagent. Essas traduções serão responsabilidade dos adapters.

## Agents

| ID | Nome | Ownership |
|---|---|---|
| `enki` | Enki | ciclo, estado, roteamento e handoffs |
| `mushdamma` | Mushdamma | arquitetura e trade-offs |
| `kulla` | Kulla | implementação e testes |
| `shamash` | Shamash | revisão independente e veredito |
| `gula` | Gula | diagnóstico, correção focada e recuperação |
| `nisaba` | Nisaba | documentação e Knowledge Base |

## Regras de interpretação

- A constituição prevalece sobre estes arquivos.
- `required-capabilities` descreve capacidade semântica; o adapter deve mapear apenas capacidades reais do host.
- Ausência de capacidade exige fallback ou bloqueio explícito.
- Em sessão coordenada, especialistas devolvem handoff requests a Enki; não chamam pares diretamente.
- Os contratos estruturam informação, mas não precisam ser despejados integralmente no chat quando o host mantiver estado equivalente.
- Persona é identidade leve; nunca altera ownership, segurança ou evidência.
- Role prompts definem autoridade; skills fornecem procedimentos condicionais e não são carregadas em bloco.

## Estado de promoção

Os checks estáticos estão descritos em `checks.md`. Os evals mínimos estão em `evals.md`. A promoção depende de execução comportamental posterior; presença destes arquivos não prova conformidade.
