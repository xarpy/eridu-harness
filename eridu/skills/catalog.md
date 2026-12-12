# Catálogo mínimo de skills — Eridu Harness

> Status: proposta da Etapa 5.  
> Escopo: procedimentos canônicos e independentes de host.  
> Regra: skills não possuem ownership; o profissional ativo continua responsável pela decisão.

## Catálogo

| Skill | Propósito único | Ativar quando | Não ativar quando |
|---|---|---|---|
| `task-discovery` | transformar pedido incompleto em tarefa executável | objetivo, escopo ou aceite ainda mudam o trabalho | contrato já é suficiente |
| `plan-change` | produzir sequência executável e verificável | mudança possui dependências, múltiplos passos ou risco de ordem | ajuste trivial e localizado |
| `implement-scoped-change` | implementar mudança aprovada com diff mínimo e testes | owner possui autorização de edição e causa/solução estão definidas | causa desconhecida ou arquitetura em aberto |
| `diagnose-with-evidence` | confirmar causa raiz antes de prescrever | há sintoma ou falha com causa desconhecida | correção já é conhecida |
| `verify-result` | verificar critérios e registrar evidência/lacunas | antes de alegar conclusão ou devolver entrega | para substituir revisão independente |
| `review-specification` | revisar plano/spec antes de execução | ambiguidade ou erro de design ainda pode ser corrigido antes do código | para revisar diff implementado |
| `review-quality` | emitir revisão independente de artefato executado | policy pede veredito pós-implementação | autoverificação do autor |
| `structure-handoff` | transferir ownership sem perder contexto | owner muda, revisão é aberta ou escalonamento ocorre | mero progresso dentro do mesmo owner |
| `model-threats` | modelar abuso, trust boundaries e controles de uma mudança | dados sensíveis, permissões, automação ou sistema externo criam superfície material | mudança comum sem nova fronteira de confiança |
| `review-security` | revisar controles de segurança de modo independente | risco/policy exige gate de segurança | review geral sem aspecto de segurança material |

## Combinações deliberadas

- riscos, suposições e itens não verificados pertencem a `verify-result`; uma skill separada duplicaria o momento de decisão;
- critérios de aceite nascem em `task-discovery`, enquanto `review-specification` avalia a qualidade de uma spec já criada;
- autoverificação usa `verify-result`; revisão independente usa `review-quality`;
- procedimentos documentais específicos permanecem com Nisaba até demonstrarem reutilização suficiente para nova skill.

## Roteamento por profissional

| Profissional | Skills normalmente relevantes |
|---|---|
| Enki | `task-discovery`, `structure-handoff`, `verify-result` |
| Mushdamma | `task-discovery`, `plan-change`, `model-threats`, `verify-result`, `structure-handoff` |
| Kulla | `plan-change`, `implement-scoped-change`, `verify-result`, `structure-handoff` |
| Shamash | `review-specification`, `review-quality`, `review-security`, `structure-handoff` |
| Gula | `diagnose-with-evidence`, `verify-result`, `structure-handoff` |
| Nisaba | `task-discovery`, `verify-result`, `structure-handoff` |

As skills são carregadas apenas quando o gatilho se aplica. Esta tabela não significa carregamento automático de todas elas.

## Convenções

- nomes usam lowercase ASCII e hífen;
- cada pasta contém somente o `SKILL.md` necessário nesta versão;
- detalhes de host, tools concretas e UI ficam para adapters;
- a constituição e os contratos continuam sendo as fontes de autoridade;
- skills podem recomendar handoff, mas não convocam profissionais nem ampliam permissões.
