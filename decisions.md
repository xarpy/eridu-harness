# Registro de decisões — Eridu Harness

Este documento contém apenas decisões vigentes. Material anterior ao Eridu não integra o produto, sua documentação, suas avaliações ou seu histórico publicado.

## Decisões aceitas

### ERIDU-001 — Natureza do produto

Eridu Harness é um harness portátil de desenvolvimento assistido por agentes, com uma base de conhecimento integrada. Não é apenas uma coleção de prompts nem depende de runtime próprio nesta fase.

### ERIDU-002 — Público e distribuição

O projeto deve servir ao criador, equipes e outros desenvolvedores. A fonte canônica vive em um repositório próprio; adapters materializam somente o necessário em cada host ou projeto consumidor.

### ERIDU-003 — Núcleo independente de host

`eridu/` é a fonte canônica. Agents declaram responsabilidade e capacidades semânticas; skills descrevem procedimentos; contratos estruturam tarefas e handoffs; adapters traduzem isso para recursos concretos do host.

### ERIDU-004 — Profissionais canônicos

Os profissionais ativos são Enki, Mushdamma, Kulla, Shamash, Gula e Nisaba. Cada profissional possui ownership exclusivo, limites, skill routing e retorno coordenado por Enki.

### ERIDU-005 — Role prompting e skills

Role prompting define quem decide, quando atuar, limites e resultado esperado. Skills definem como executar procedimentos recorrentes. Enki escolhe o profissional; o profissional escolhe a skill; o humano autoriza impacto; o adapter materializa capacidades.

### ERIDU-006 — Supervisão humana

O modo inicial é supervisionado. Decisões materiais pendentes interrompem implementação e review. Ação externa, destrutiva, sensível ou de alto impacto exige autorização humana explícita.

### ERIDU-007 — Segurança e evidência

Privilégio mínimo, conteúdo não confiável, separação entre participante e avaliador, handoffs completos e evidência não fabricada são requisitos do produto. Mudanças precisam passar pelos checks automatizados e por avaliações proporcionais ao risco.

### ERIDU-008 — Exclusividade do Eridu

Eridu é o único projeto considerado. Definições, nomes, baselines, adapters comparativos e relatórios de sistemas anteriores não devem ser rastreados nem publicados. Entradas correspondentes permanecem no `.gitignore` para evitar reintrodução acidental.

### ERIDU-009 — Comparação entre releases

O framework de evals pode comparar `baseline` e `candidate`, mas ambos representam releases do próprio Eridu. Essa nomenclatura não representa produtos ou famílias de agentes diferentes.

### ERIDU-010 — Ordem dos adapters

Cada adapter constitui uma fase com gate próprio:

1. completar o adapter GitHub Copilot;
2. criar e validar o adapter Codex;
3. criar e validar o adapter Claude Code;
4. criar e validar o adapter Cursor;
5. executar a validação de portabilidade multi-host.

Nenhum adapter posterior deve ser iniciado para compensar lacunas do anterior.

### ERIDU-011 — Estado do Copilot

Os pilotos supervisionados demonstraram sinais úteis do fluxo Eridu no Copilot, mas o material experimental de comparação foi removido. A próxima entrega é um adapter Copilot de produto, instalável e validável, derivado diretamente de `eridu/`.

### ERIDU-012 — Repositório

O repositório canônico é `xarpy/eridu-harness`, inicialmente privado. O commit raiz foi substituído e contém somente o Eridu.

### ERIDU-013 — Contrato inicial do adapter Copilot

O adapter Copilot v0.1 usa CLI Node.js e suporta escopos `user` e `workspace`, sendo `user` o padrão. Operações mutáveis exigem confirmação explícita por `--yes`; manifesto e hashes comprovam ownership; drift interrompe update e uninstall; hooks, plugins e MCP ficam fora da primeira entrega.

A implementação automatizada não equivale à promoção do adapter. O gate permanece aberto até o VS Code/Copilot descobrir os seis agents e dez skills, Enki delegar corretamente e os casos comportamentais prioritários passarem.

## Gate concluído

Consolidação do repositório Eridu puro:

- nenhuma referência ou dependência do sistema anterior;
- estrutura canônica sob `eridu/`;
- documentação e tooling coerentes;
- validação automatizada integral;
- commit inicial refeito, branch `main` atualizada e GitHub Actions aprovado.

## Próxima decisão

Validar o adapter Copilot no host real: instalação supervisionada, descoberta pelo VS Code, seleção do Enki, carregamento das skills, delegação e gates humanos.
