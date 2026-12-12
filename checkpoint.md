# Checkpoint — Eridu Harness

Data: 2026-12-12

## Estado atual

- Eridu é o único produto e conjunto de agentes ativo.
- O núcleo canônico foi consolidado em `eridu/`.
- O material anterior e o adapter comparativo temporário foram removidos.
- Evals genéricos agora comparam releases `baseline` e `candidate` do próprio Eridu.
- Copilot permanece a primeira fase de adapter; Codex e demais hosts virão depois.
- O repositório remoto é `https://github.com/xarpy/eridu-harness`.

## Consolidação concluída

1. referências atualizadas após a consolidação física;
2. validação integral concluída: 160/160 checks;
3. varredura textual confirmou ausência do material anterior;
4. commit inicial substituído e `main` atualizada no GitHub;
5. GitHub Actions concluído com sucesso.

## Próximo trabalho

O adapter Copilot v0.1 implementa instalação, atualização, diagnóstico e remoção nos escopos `user` e `workspace`. Testes temporários validam 17 artefatos gerenciados, hashes, colisões, drift, transação e preservação de arquivos de terceiros.

Próximo gate: instalar de forma supervisionada no escopo escolhido, confirmar descoberta no VS Code/Copilot e executar o teste comportamental de Enki, skills, delegação e decisão humana.

Instalação de usuário concluída no diretório nativo do Copilot: 17 arquivos gerenciados e `doctor` healthy. A descoberta visual no VS Code continua pendente conforme `validation/copilot-v010-host-runbook.md`.

## Critério para encerrar esta etapa

Etapa encerrada: árvore exclusivamente Eridu, checks verdes, documentação coerente e branch remota atualizada.
