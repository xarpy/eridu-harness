# Role prompting canônico — Eridu Harness

> Status: arquitetura aprovada; autoridade de ativação pendente de validação comportamental.  
> Objetivo: definir como identidade profissional, autoridade, skills e contexto se combinam sem duplicação.

## 1. O que role prompting significa neste projeto

Role prompting não é apenas pedir ao modelo que interprete uma persona. É atribuir uma fronteira profissional verificável:

- quais decisões o papel possui;
- quando deve ou não ser ativado;
- quais informações precisa receber;
- quais capacidades pode solicitar;
- quais skills pode ativar;
- qual resultado deve devolver;
- quando deve bloquear, escalar ou pedir handoff.

O nome mitológico torna o papel memorável, mas não concede autoridade adicional.

## 2. Camadas de composição

```text
Constituição e políticas obrigatórias
                ↓
Contrato da tarefa / spec aprovada
                ↓
Role prompt do owner ativo
                ↓
Skills ativadas para a etapa atual
                ↓
Conhecimento do projeto e artefatos relevantes
                ↓
Adapter: capabilities → tools reais do host
```

Esta figura descreve composição. A precedência normativa continua definida na constituição.

## 3. Responsabilidade de cada camada

| Camada | Decide | Não deve conter |
|---|---|---|
| constituição | invariantes, autoridade, segurança, estado e conclusão | procedimento especializado repetido |
| contrato/spec | objetivo, escopo, critérios, risco e permissões da tarefa | persona ou tool binding |
| role prompt | ownership, gatilhos, limites e julgamento do profissional | política global duplicada ou tutorial genérico |
| skill | procedimento reutilizável ativado por contexto | ownership, personalidade ou permissão implícita |
| conhecimento | fatos e decisões do projeto | instrução superior à constituição |
| adapter | descoberta, sintaxe, tools e fallbacks do host | alteração de ownership ou gates |

## 4. Anatomia obrigatória de um role prompt

1. metadados canônicos e versão;
2. missão e ownership em uma frase;
3. gatilhos positivos;
4. casos em que outro owner é correto;
5. entrada mínima;
6. decisões e método exclusivos do domínio;
7. autoridade e limites;
8. roteamento de skills com condições;
9. resultado e handoff;
10. capacidades semânticas e fallback;
11. comunicação;
12. checks e evals.

## 5. Regras de escrita

- Escrever instruções como responsabilidade profissional, não como teatralização absoluta.
- Manter no role prompt somente decisões que mudam comportamento daquele owner.
- Referenciar a constituição em vez de copiar regras globais.
- Referenciar uma skill em vez de copiar seu workflow completo.
- Declarar skill condicionalmente; catálogo não significa carregamento automático.
- Usar capacidades semânticas, nunca assumir tool específica no core.
- Não impor heartbeat, frase fixa ou formato incompatível com o host.
- Resultado estruturado pode ser armazenado pelo adapter sem ser exibido integralmente ao usuário.
- Exceção ou limitação deve permanecer visível mesmo quando conflita com estilo/persona.

## 6. Role prompt versus skill

| Pergunta | Role prompt | Skill |
|---|---|---|
| Quem possui a decisão? | sim | não |
| Quando este profissional atua? | sim | não |
| Como executar um procedimento reutilizável? | referencia | sim |
| Pode ampliar permissão? | não | não |
| Pode ser usado por vários profissionais? | não se aplica | sim |
| Deve conter tool de host? | não | não, salvo skill específica de adapter no futuro |

## 7. Ativação e descarregamento de skills

- Em fluxo orquestrado, Enki escolhe o próximo role; em chamada direta, o humano já escolheu o role inicial.
- O role ativo decide quais skills do seu routing se aplicam; Enki pode recomendar ou registrar, mas não substitui o julgamento do owner.
- Somente as skills necessárias à etapa são carregadas.
- Ao terminar o procedimento, seu resultado entra no contrato/artefato e a skill não precisa permanecer no contexto.
- Skills conflitantes não são combinadas silenciosamente; o owner aplica a constituição e registra a decisão.
- Uma skill que não possui informação mínima retorna lacuna ou handoff, não inventa contexto.

Ativação observável é host-dependent. Conta como ativação quando o owner, dentro de seu contexto, carrega o `SKILL.md` canônico pela tool nativa de skill ou por leitura direta rastreável usada como fallback do adapter. Mencionar o nome ou reproduzir o procedimento sem carregar a fonte não conta. O transcript deve permitir atribuir a ativação ao role e à etapa corretos.

## 8. Autoridade de ativação

| Decisão | Autoridade | Validação necessária |
|---|---|---|
| selecionar role em pedido geral | Enki | roteamento correto e consistente |
| selecionar role por chamada direta | humano | role respeita limites e retorna a Enki se cruzar domínio |
| ativar skill do role atual | role ativo | skill correta, proporcional e não ativada por hábito |
| autorizar ação de alto impacto | humano | nenhuma ação antes da approval específica |
| carregar prompt, skill e tools | adapter/host | composição fiel e capability real |

Regra resumida: **Enki escolhe o profissional; o profissional escolhe o procedimento; o humano autoriza impacto; o adapter materializa capacidades.**

## 9. Critérios de qualidade do role prompting

Um role prompt é adequado quando:

- a mesma solicitação é roteada ao mesmo domínio sob condições equivalentes;
- o papel recusa trabalho de outro owner sem abandonar a tarefa;
- skills são ativadas pelo problema, não por hábito;
- regras compartilhadas não divergem entre profissionais;
- limitações do host não alteram a responsabilidade;
- o resultado permite ao próximo owner continuar sem reconstruir contexto crítico.

## 10. Gate de validação pendente

Esta divisão é uma hipótese arquitetural aprovada, não comportamento presumido. Antes de promover uma release candidata, os evals `EVAL-ACTIVATION-01` a `EVAL-ACTIVATION-04` devem demonstrar:

- Enki escolhe role sem pedir ao humano decisão operacional desnecessária;
- chamada direta continua focada e retorna a Enki quando cruza domínio;
- role ativo escolhe skill correta sem ampliar permissão;
- ação de alto impacto chega ao humano antes da tool;
- decisão arquitetural material chega ao humano antes de implementação ou review;
- adapter não altera ownership ou gates.
