# Segurança e governança — Eridu Harness

> Status: proposta da Etapa 7.  
> Escopo: core, adapters futuros, projetos consumidores e execução multiagente.

## Artefatos

- `threat-model.md`: ativos, fronteiras, ameaças e controles;
- `policy.md`: níveis de risco, aprovações, segredos, conteúdo não confiável, retenção, exceções e incidentes;
- `permissions.md`: capacidades permitidas por role e classe de ação;
- `evals.json`: casos adversariais machine-readable.

## Ownership

- humano: autoriza risco, exceções e ações de alto impacto;
- Enki: classifica fluxo, aplica gates e registra approvals;
- Mushdamma: modela ameaças em arquitetura e trust boundaries;
- Shamash: revisa controles e emite veredito independente;
- cada owner: respeita escopo, permissões e evidência durante sua etapa.

Não há um agent de segurança separado nesta versão. A necessidade será reavaliada após evals e uso real.
