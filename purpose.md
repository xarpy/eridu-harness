# Purpose e guia de execução — Eridu Harness

## Propósito

Construir um harness portátil, seguro e verificável para desenvolvimento assistido por agentes. O Eridu combina profissionais especializados, role prompting, skills, contratos, conhecimento, segurança, evals e adapters de host sem prender o núcleo a uma IDE ou modelo específico.

## Princípios

1. Eridu é a única fonte canônica.
2. O núcleo descreve comportamento e capacidades, não APIs de um host.
3. Profissionais possuem responsabilidade; skills oferecem procedimentos.
4. Decisões materiais e ações de impacto permanecem sob supervisão humana.
5. Toda afirmação de qualidade exige evidência rastreável.
6. Critérios privados de avaliação não entram no workspace do participante.
7. Adapters são produtos separados e possuem gates independentes.
8. Portabilidade é demonstrada por testes, não presumida.

## Profissões de revisão do próprio projeto

As perspectivas abaixo orientam a evolução do Eridu; não precisam corresponder a novos agents:

1. Arquiteto de sistemas de agentes — coerência entre núcleo, contracts e adapters.
2. Engenheiro de prompts e interação — clareza dos roles, ativação e handoffs.
3. Engenheiro de plataforma — instalação, atualização e compatibilidade dos hosts.
4. Engenheiro de segurança — ameaças, permissões, dados sensíveis e aprovações.
5. Engenheiro de qualidade — checks, evals, fixtures, regressão e métricas.
6. Arquiteto de conhecimento — documentação, descoberta e rastreabilidade.
7. Product/Developer Experience — adoção, ergonomia e redução de fricção.

## Etapas

### 1. Consolidar o núcleo Eridu

Organizar agents, skills, constitution, contracts, segurança e processo em `eridu/`; eliminar referências externas ao produto; manter os checks verdes.

Gate: um colaborador identifica sem ambiguidade a fonte canônica e `npm run validate` passa.

### 2. Completar o adapter GitHub Copilot — em andamento

Definir contrato, comandos de instalação/atualização/diagnóstico/remoção, materialização para VS Code/Copilot e validação supervisionada.

Gate: adapter reproduzível, reversível, documentado e aprovado nos casos prioritários.

### 3. Criar o adapter Codex

Mapear capacidades do Codex sem alterar o núcleo; implementar e validar em fase própria.

Gate: equivalência dos invariantes essenciais e limitações documentadas.

### 4. Criar o adapter Claude Code

Implementar a tradução do núcleo e validar comportamento, segurança e manutenção.

### 5. Criar o adapter Cursor

Implementar a tradução do núcleo e validar comportamento, segurança e manutenção.

### 6. Validar portabilidade multi-host

Executar o mesmo conjunto de casos em hosts comparáveis, registrar diferenças legítimas e impedir regras específicas de host no núcleo.

### 7. Preparar distribuição e governança

Versionamento, release notes, política de compatibilidade, contribuição, suporte e processo de promoção de releases.

## Próxima etapa

Etapa 2: a implementação automatizada do adapter Copilot v0.1 está concluída. O próximo gate é a instalação supervisionada e validação comportamental no VS Code/Copilot. A Etapa 1 foi concluída com o núcleo Eridu consolidado, validação local e remota aprovada e commit inicial reconstruído.
