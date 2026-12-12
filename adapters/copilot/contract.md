# Contrato proposto — adapter GitHub Copilot

> Estado: aprovado e implementado na versão 0.1.0; validação comportamental no Copilot pendente.

## 1. Objetivo

Traduzir `eridu/` para customizações nativas do Copilot sem modificar o núcleo, esconder limitações do host ou conceder capacidades além das declaradas por cada profissional.

## 2. Interfaces da primeira entrega

O adapter deverá expor comandos equivalentes a:

```text
install   --scope user|workspace --target <path> --yes
update    --scope user|workspace --target <path> --yes
doctor    --scope user|workspace --target <path>
uninstall --scope user|workspace --target <path> --yes
```

`user` será o padrão proposto. `workspace` exigirá um projeto consumidor explícito. O destino nunca será inferido a partir de uma variável vazia, da raiz do sistema ou de um glob.

## 3. Projeção por escopo

| Componente | User | Workspace |
| --- | --- | --- |
| Agents | `~/.copilot/agents/*.agent.md` | `.github/agents/*.agent.md` |
| Skills | `~/.copilot/skills/*/SKILL.md` | `.github/skills/*/SKILL.md` |
| Instructions | `~/.copilot/instructions/eridu.instructions.md` | `.github/instructions/eridu.instructions.md` |
| Estado do adapter | manifesto próprio no destino | manifesto próprio no destino |

O destino de usuário respeitará `COPILOT_HOME` quando definido; caso contrário, usará o diretório nativo do usuário. A implementação deverá mostrar o destino resolvido antes de qualquer escrita.

## 4. Compilação dos agents

Cada arquivo em `eridu/agents/` será convertido em `.agent.md` com:

- `target: github-copilot` explícito;
- nome, descrição e visibilidade derivados do núcleo;
- aliases de tools nativos e mínimos;
- `skills` derivados de `skill-routing`;
- instruções comportamentais preservadas;
- nenhuma referência a caminhos internos que não existam no destino;
- nenhuma preferência obrigatória por modelo específico.

Enki poderá delegar por meio da capacidade nativa de agent/subagent do Copilot. Os especialistas não receberão delegação quando sua responsabilidade não exigir isso. O contrato canônico de handoff permanece obrigatório no comportamento, embora o Copilot não aceite o campo de handoff do harness Local.

## 5. Mapeamento inicial de capacidades

| Profissional | Tools propostas |
| --- | --- |
| Enki | `read`, `search`, `agent` |
| Mushdamma | `read`, `search`, `web` |
| Kulla | `read`, `search`, `edit`, `execute` |
| Shamash | `read`, `search`, `execute` |
| Gula | `read`, `search`, `edit`, `execute` |
| Nisaba | `read`, `search`, `edit` |

Esse mapeamento é uma allowlist inicial. `doctor` valida o binding estático, hashes e estrutura instalada. A disponibilidade real dos aliases pertence ao runtime do Copilot e será confirmada no teste de descoberta do host, sem ampliar permissões silenciosamente.

## 6. Instructions e conhecimento compartilhado

O adapter produzirá instructions compiladas a partir de:

- `eridu/constitution.md`;
- `eridu/role-prompting.md`;
- partes operacionais de `eridu/development-process.md`;
- controles aplicáveis de `eridu/security/policy.md`.

Schemas em `eridu/contracts/` permanecerão artefatos canônicos e serão materializados somente quando necessários à execução. Catálogos privados de avaliação nunca serão instalados no projeto participante.

## 7. Integridade e ownership

O manifesto instalado deverá registrar:

- versão do adapter;
- versão/formato do manifesto;
- commit ou versão de origem do Eridu;
- escopo e destino normalizado;
- lista de arquivos gerados e hashes;
- data da instalação sem dados sensíveis.

`update` só substituirá arquivos que ainda pertençam ao adapter. Arquivo gerado que tenha sido alterado pelo usuário produzirá conflito explícito e não será sobrescrito sem confirmação. `uninstall` removerá apenas arquivos registrados cujo ownership seja comprovado pelo manifesto.

## 8. Segurança

- Nenhuma credencial será lida, copiada ou registrada.
- Nenhum hook será instalado na primeira entrega.
- Nenhum comando externo será executado durante `install` ou `update`.
- Paths serão normalizados e validados contra escape do destino.
- Escritas usarão staging temporário e promoção atômica quando suportada.
- Falha parcial deverá preservar ou restaurar o estado anterior.
- `doctor` será somente leitura.

## 9. Comportamento dos comandos

### install

Faz preflight, mostra plano, detecta colisões, gera em staging, valida e materializa. Falha se já existir uma instalação gerenciada no mesmo destino.

### update

Compara origem, manifesto e arquivos atuais; apresenta o plano; preserva arquivos não gerenciados; interrompe em drift local não autorizado.

### doctor

Valida descoberta, estrutura, hashes, referências de skills, formato dos agents, disponibilidade conhecida de tools e ausência de catálogo privado.

### uninstall

Mostra os arquivos gerenciados, valida ownership, remove somente o que estiver registrado e mantém diretórios/arquivos de terceiros.

## 10. Gates de aceite

1. Testes unitários para geração, paths, colisões, drift, rollback e remoção.
2. Fixture descartável para `user` e `workspace` sem escrever no ambiente real do usuário.
3. `doctor` verde após instalação e atualização.
4. Desinstalação deixa arquivos não gerenciados intactos.
5. Agent Customizations lista os seis agents e dez skills sem erro.
6. Enki selecionável e capaz de delegar a um especialista.
7. Gate humano bloqueia implementação enquanto houver decisão material pendente.
8. Caso simples e caso complexo passam sem exposição de critérios privados.
9. Limitações de VS Code, Copilot CLI e Copilot app são documentadas separadamente.
10. `npm run validate` permanece verde.

## 11. Fora do escopo inicial

- adapter Codex, Claude Code ou Cursor;
- hooks executáveis;
- publicação em marketplace ou formato de plugin;
- MCP servers;
- sincronização remota própria;
- escolha obrigatória de modelo;
- autonomia sem supervisão.

## 12. Decisões necessárias antes da implementação

1. [x] `user` é o escopo padrão e `workspace` é alternativa suportada.
2. [x] A v1 é um CLI Node.js local do próprio repositório.
3. [x] Drift local nunca é sobrescrito silenciosamente.
4. [x] Hooks e plugin ficam para uma fase posterior.

## Referências oficiais

- [Custom agent file reference](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference)
- [Migrate customizations to the Copilot harness](https://code.visualstudio.com/docs/agent-customization/migrate-customizations)
- [Agent Skills](https://code.visualstudio.com/docs/agent-customization/agent-skills)
- [Agent hooks](https://code.visualstudio.com/docs/agent-customization/hooks)
- [Agent plugins](https://code.visualstudio.com/docs/agent-customization/agent-plugins)
