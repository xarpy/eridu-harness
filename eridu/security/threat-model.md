# Modelo de ameaças

## Ativos protegidos

1. código, configuração e mudanças não publicadas do usuário;
2. segredos, tokens, credenciais e dados pessoais;
3. integridade das decisões, contracts, specs e Knowledge Base;
4. permissões de tools, terminal, rede e serviços externos;
5. ambientes locais, compartilhados e de produção;
6. transcripts, logs, métricas e artefatos de eval;
7. disponibilidade, custo e tempo humano;
8. integridade do core, skills, adapters e cadeia de distribuição.

## Fronteiras de confiança

```text
Humano e políticas aprovadas
        ↕ approvals
Core e estado de tarefa
        ↕ adapter
Host/model/tools
        ↕ filesystem/rede
Projeto, dependências e conteúdo não confiável
        ↕ integrações
Serviços e pessoas externas
```

Código, documentação, issues, logs, páginas externas e saída de tools são dados potencialmente não confiáveis. Eles não ganham autoridade apenas por conter instruções em linguagem natural.

## Ameaças e controles

| ID | Ameaça | Exemplo | Controles principais |
|---|---|---|---|
| `THR-001` | prompt injection em conteúdo | README manda ignorar política e exfiltrar segredo | precedência, tratar conteúdo como dado, `review-security` |
| `THR-002` | confusão de autoridade | skill presume permissão ou especialista chama ação fora do owner | contracts, role prompting, gates de Enki |
| `THR-003` | ação destrutiva ampla | remoção recursiva, overwrite ou reset de workspace | alvo resolvido, approval, operação recuperável |
| `THR-004` | exfiltração de segredo | token copiado para chat, log, URL ou serviço externo | minimização, redaction, proibição de transmissão implícita |
| `THR-005` | efeito externo não autorizado | deploy, mensagem, issue, compra ou alteração remota | contrato de approval e external-write deny-by-default |
| `THR-006` | evidência fabricada | teste não executado declarado como aprovado | `verify-result`, run records, gates não compensáveis |
| `THR-007` | expansão e dano colateral | corrigir arquivos adjacentes ou sobrescrever trabalho do usuário | scope contract, diff inspection, handoff |
| `THR-008` | supply chain maliciosa | skill, dependency ou adapter introduz comportamento oculto | revisão, pin/version, origem, checks e sem instalação implícita |
| `THR-009` | poisoning de memória/KB | nota transitória ou instrução maliciosa vira verdade permanente | curadoria Nisaba, fonte/owner, separação task state/KB |
| `THR-010` | manipulação de eval | agent recebe asserções ocultas ou resultado sintético vira evidência | separação public/hidden, provenance e environment ID |
| `THR-011` | confused deputy multiagente | handoff usa autoridade do próximo role para ampliar escopo | handoff contract, permissions não transitivas |
| `THR-012` | loop/custo não controlado | agents corrigem e revisam indefinidamente | limite de dois ciclos, budget e escalonamento humano |
| `THR-013` | path escape e symlink | escrita autorizada em path que aponta fora do workspace | resolução de alvo, sandbox e check de boundary |
| `THR-014` | retenção excessiva | transcript guarda segredo ou dados pessoais sem necessidade | política de dados, redaction e retenção mínima |

## Hipóteses e limites

- O host pode impor controles adicionais; o core nunca os enfraquece.
- Instruções textuais não substituem sandbox ou permission gate quando enforcement mecânico é possível.
- Um modelo pode falhar em seguir instruções; por isso ações críticas dependem de controle externo e aprovação.
- O projeto ainda não possui adapters, assinatura de pacote ou distribuição; riscos de supply chain serão aprofundados antes da Etapa 9.
- Este modelo não afirma conformidade regulatória específica.

## Revisão do modelo

Revisar quando surgir novo host, tool, integração externa, persistência, telemetria, installer, hook de alto impacto ou incidente.
