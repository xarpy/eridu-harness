# Checks estáticos dos agents candidatos

> Execução inicial: manual/CLI em 2026-12-12. Automação formal pertence à Etapa 6.

| ID | Regra | Gate |
|---|---|---|
| `AG-001` | frontmatter parseável e campos canônicos presentes | bloqueante |
| `AG-002` | `id`, nome e arquivo são únicos | bloqueante |
| `AG-003` | constituição e diretório de contratos referenciados existem | bloqueante |
| `AG-004` | nenhum path, tool ou mecanismo de subagent específico de host no core | bloqueante |
| `AG-005` | ativação, não ativação, entrada, método, limites, resultado e fallback presentes | bloqueante |
| `AG-006` | ownership não contradiz `architecture-audit.md` | bloqueante |
| `AG-007` | nenhum heartbeat ou formato absoluto compete com a constituição | bloqueante |
| `AG-008` | handoffs de especialistas retornam a Enki em sessão orquestrada | bloqueante |
| `AG-009` | seção `Skill routing` e metadado correspondente estão presentes | bloqueante |
| `AG-010` | toda skill referenciada existe no catálogo | bloqueante |
| `GATE-001` a `GATE-008` | decisão material, capability e handoff bloqueiam dispatch inválido no core, contrato, adapter e sequência observada | bloqueante |

## Resultado inicial

| Agent | AG-001 | AG-002 | AG-003 | AG-004 | AG-005 | AG-006 | AG-007 | AG-008 |
|---|---|---|---|---|---|---|---|---|
| Enki | passa | passa | passa | passa | passa | passa | passa | passa |
| Mushdamma | passa | passa | passa | passa | passa | passa | passa | passa |
| Kulla | passa | passa | passa | passa | passa | passa | passa | passa |
| Shamash | passa | passa | passa | passa | passa | passa | passa | passa |
| Gula | passa | passa | passa | passa | passa | passa | passa | passa |
| Nisaba | passa | passa | passa | passa | passa | passa | passa | passa |

## Evidência da execução inicial

- delimitadores e campos obrigatórios do frontmatter verificados por CLI;
- seis IDs únicos e correspondentes aos nomes dos arquivos;
- referências relativas à constituição e aos contratos resolvidas;
- todas as dez seções canônicas presentes;
- busca negativa para bindings de host e regras de heartbeat nos seis arquivos;
- handoff por Enki e ownership comparados manualmente com `architecture-audit.md`;
- um parser YAML dedicado não está instalado; validação formal do frontmatter será automatizada na Etapa 6.

Os checks estruturais passam nesta rodada. Isso não altera o status `candidate`, pois os evals comportamentais permanecem não executados.

### Checks adicionados na versão 0.2.0-candidate

| Agent | AG-009 | AG-010 |
|---|---|---|
| Enki | passa | passa |
| Mushdamma | passa | passa |
| Kulla | passa | passa |
| Shamash | passa | passa |
| Gula | passa | passa |
| Nisaba | passa | passa |

Evidência: as seis definições possuem metadado e seção `Skill routing`; todas as referências resolvem para skills existentes em `eridu/skills/`.
