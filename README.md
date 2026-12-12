# Eridu Harness

Eridu Harness é um harness portátil e supervisionado para desenvolvimento assistido por agentes. O projeto reúne profissionais especializados, skills procedurais, contratos, governança de segurança e avaliações comportamentais em um núcleo independente de host.

O Eridu é o único produto e a única arquitetura ativa deste repositório.

## Estrutura

```text
eridu/
├── agents/               profissionais e role prompts canônicos
├── skills/               procedimentos reutilizáveis
├── contracts/            contratos estruturados de tarefa, handoff e resultado
├── security/             política, permissões, threat model e evals adversariais
├── constitution.md       regras compartilhadas
├── development-process.md
└── role-prompting.md
evals/                    catálogo e fixtures de avaliação host-neutral
tooling/                  checks e validadores locais
adapters/copilot/         projeção nativa para o GitHub Copilot
validation/               estado de validação do produto e dos adapters
```

## Profissionais

- Enki: orquestração, ciclo da tarefa e handoffs.
- Mushdamma: arquitetura, especificação e decisões técnicas.
- Kulla: implementação focada e testes.
- Shamash: revisão independente e veredito.
- Gula: diagnóstico baseado em evidência e recuperação.
- Nisaba: documentação, conhecimento e rastreabilidade.

Skills não substituem profissionais: o profissional detém a responsabilidade; a skill fornece um procedimento condicionado ao contexto. O humano conserva autoridade sobre decisões materiais e ações de impacto.

## Validação local

Requer Node.js 20 ou superior.

```bash
npm run validate
```

O comando valida identidade, agents, skills, contratos, segurança, gates de decisão, catálogo de evals e ferramentas de comparação entre releases do próprio Eridu.

## Roadmap de adapters

Cada integração de host é uma fase independente e só é promovida após validação supervisionada:

1. GitHub Copilot;
2. Codex;
3. Claude Code;
4. Cursor;
5. portabilidade multi-host.

O adapter Copilot v0.1.0 já possui `install`, `update`, `doctor` e `uninstall`, com proteção de ownership e drift. Sua validação automatizada está concluída; descoberta e comportamento no VS Code/Copilot ainda precisam do teste supervisionado no host real. O adapter do Codex permanece fora do escopo desta fase.
