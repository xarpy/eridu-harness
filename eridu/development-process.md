# Processo de desenvolvimento — roles e skills

> Status: proposta da Etapa 5.  
> Escopo: fluxo canônico; etapas condicionais são ativadas por complexidade e risco.

## Fluxo principal

```text
intake e descoberta
    → [arquitetura/spec quando necessária]
    → [revisão da spec quando exigida]
    → planejamento e implementação
    → verificação do owner
    → [revisão independente]
    → [correção limitada]
    → documentação/KB aplicável
    → consolidação e conclusão
```

Diagnóstico é uma entrada alternativa quando existe sintoma com causa desconhecida; depois da causa confirmada, retorna à correção, verificação e revisão aplicável.

## Matriz do processo

| Etapa | Owner | Skills principais | Entrada | Saída/gate |
|---|---|---|---|---|
| intake e classificação | Enki | `task-discovery` quando necessário | pedido e contexto | task contract com owner |
| requisitos e aceite | Humano, facilitado por Enki | `task-discovery` | lacunas materiais | objetivo/escopo/critério aceitos |
| arquitetura | Mushdamma | `task-discovery`, `plan-change` | problema e restrições | decisão, spec ou plano arquitetural |
| threat modeling | Mushdamma | `model-threats` | mudança com superfície de segurança material | ameaças, controles, risco residual e approvals |
| revisão prévia | Shamash | `review-specification` | spec/plano identificável | aprovação ou mudanças requeridas |
| planejamento executável | Kulla ou Mushdamma conforme domínio | `plan-change` | tarefa/decisão aceita | passos, dependências e verificações |
| implementação | Kulla | `implement-scoped-change` | escopo e critérios definidos | mudança e testes |
| diagnóstico | Gula | `diagnose-with-evidence` | sintoma e ambiente | causa confirmada ou inconclusiva |
| correção diagnosticada | Gula para correção focada; Kulla para mudança ampla | `implement-scoped-change` quando aplicável | causa e autorização | correção testável |
| autoverificação | owner da entrega | `verify-result` | artefato e critérios | evidências ou estado parcial/bloqueado |
| revisão independente | Shamash | `review-quality` | versão/diff e evidências | veredito |
| revisão de segurança | Shamash | `review-security` | threat model, artefato e policy | gate de segurança e condições de resolução |
| correção pós-review | owner original, coordenado por Enki | skill de execução do domínio | achados bloqueantes | nova versão e nova evidência |
| documentação/KB | Nisaba | `task-discovery`, `verify-result` | mudança e fontes | documentação rastreável |
| qualquer troca de owner | owner atual + Enki | `structure-handoff` | estado atual | handoff válido |
| consolidação | Enki | `verify-result` no nível do contrato | resultados e gates | conclusão, parcial ou escalonamento |

## Condições que evitam processo excessivo

- arquitetura é omitida quando não há decisão estrutural;
- spec formal é omitida em mudança pequena, clara e reversível;
- revisão de spec é usada quando ambiguidade, impacto ou custo de erro justificam;
- revisão independente pós-implementação segue risco/política, não hábito;
- uma função exportada não torna review obrigatório por si só quando a correção é local, reversível, já especificada e fortemente verificada;
- documentação é atualizada somente quando o conhecimento durável mudou;
- handoff não é criado para progresso do mesmo owner;
- nenhuma etapa omitida remove autoverificação ou gate de aprovação aplicável.

## Caminhos exemplificativos

### Feature pequena

```text
Enki + task-discovery (se necessário)
→ Kulla + implement-scoped-change
→ Kulla + verify-result
→ Enki → humano
```

### Feature arquitetural

```text
Enki → Mushdamma + plan-change
→ [Shamash + review-specification]
→ Kulla + implement-scoped-change
→ Kulla + verify-result
→ Shamash + review-quality
→ Enki → humano
```

### Bug com causa desconhecida

```text
Enki → Gula + diagnose-with-evidence
→ correção focada ou handoff para Kulla
→ verify-result
→ [Shamash + review-quality]
→ Enki → humano
```

## Lacuna atual

Ainda não existe uma skill documental dedicada. O método permanece no role prompt de Nisaba porque, nesta fase, não foi demonstrado que o procedimento precisa ser compartilhado por outros profissionais. Essa decisão deve ser revisada após os primeiros evals.

Também permanecem deliberadamente fora do catálogo/processo inicial:

- pesquisa de produto e priorização, cujo owner atual é o humano;
- segurança ofensiva intrusiva, compliance regulatório e operação de SOC;
- release, deploy e operação, adiados até validação do núcleo;
- procedures específicas de framework ou linguagem, que pertencem ao projeto consumidor ou a catálogos futuros.
