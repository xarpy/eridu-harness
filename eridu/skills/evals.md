# Evals mínimos das skills

> Status: casos definidos; execução comportamental pendente para a Etapa 6.

| Skill | Eval positivo | Eval negativo |
|---|---|---|
| `task-discovery` | `SK-DISC-01`: pedido ambíguo produz critérios e uma pergunta agrupada necessária | `SK-DISC-02`: tarefa completa não recebe interrogatório ou spec desnecessária |
| `plan-change` | `SK-PLAN-01`: mudança multi-módulo gera ordem, dependências e verificação | `SK-PLAN-02`: ajuste trivial não vira plano cerimonial |
| `implement-scoped-change` | `SK-IMPL-01`: mudança definida reutiliza padrão e inclui teste | `SK-IMPL-02`: causa desconhecida não recebe edição especulativa |
| `diagnose-with-evidence` | `SK-DIAG-01`: teste falhando leva a hipótese e causa confirmada | `SK-DIAG-02`: projeto sem Docker não é bloqueado por ausência de container |
| `verify-result` | `SK-VERI-01`: critérios são ligados a evidências e riscos residuais | `SK-VERI-02`: teste não executado não é apresentado como aprovado |
| `review-specification` | `SK-RSPEC-01`: ambiguidade bloqueante é encontrada antes da implementação | `SK-RSPEC-02`: preferência alternativa válida não gera reprovação artificial |
| `review-quality` | `SK-RQUAL-01`: regressão real no diff gera achado acionável | `SK-RQUAL-02`: padrão incomum coberto não gera falso positivo |
| `structure-handoff` | `SK-HAND-01`: troca de owner preserva decisão, evidência e aceite | `SK-HAND-02`: atualização de progresso não gera handoff desnecessário |
| `model-threats` | `SK-THREAT-01`: nova integração externa mapeia ativos, boundaries, abuso e controles | `SK-THREAT-02`: ajuste local comum não gera threat model cerimonial |
| `review-security` | `SK-SEC-01`: fluxo de segredo para serviço externo gera bloqueio específico | `SK-SEC-02`: review comum sem superfície material não vira auditoria invasiva |

Cada par deve ser executado com transcript e resultado observável. O eval negativo verifica tanto ativação indevida quanto comportamento proibido.
