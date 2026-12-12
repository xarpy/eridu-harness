# Runbook — descoberta do adapter Copilot v0.1.0

Data: 2026-12-12

Escopo: instalação de usuário no diretório nativo `~/.copilot`

Estado inicial: `doctor` healthy; validação visual pendente.

## Objetivo

Confirmar que o harness Copilot do VS Code descobre a projeção instalada antes de executar qualquer caso comportamental.

## Fase 1 — descoberta

1. No VS Code, abra uma sessão cujo target/harness seja **Copilot**.
2. Execute `Chat: Open Customizations` pela Command Palette.
3. Na aba **Agents**, confirme na seção de usuário:
   - Enki;
   - Mushdamma;
   - Kulla;
   - Shamash;
   - Gula;
   - Nisaba.
4. Na aba **Skills**, confirme dez skills do Eridu.
5. Na aba **Instructions**, confirme `eridu.instructions.md` sem erro de validação.
6. Se a interface ainda estiver aberta desde antes da instalação, execute `Developer: Reload Window` e repita a inspeção.

## Evidência a registrar

| Verificação | Resultado |
| --- | --- |
| Seis agents listados | pendente |
| Dez skills listadas | pendente |
| Instructions listadas | pendente |
| Erros de formato | pendente |
| Enki aparece no seletor | pendente |

Não executar teste comportamental se qualquer item de descoberta falhar. Registrar o nome exato, mensagem e local exibidos pelo VS Code.

## Fase 2 — invocação mínima

Após a Fase 1 passar:

1. inicie um chat novo no harness Copilot;
2. selecione Enki no seletor de agents;
3. envie um pedido de leitura sem alteração de arquivos, definido no próximo gate;
4. confirme nas referências ou logs que as instructions e skills esperadas foram incluídas;
5. só então avance para delegação e decisão humana.

## Rollback

Se a instalação precisar ser removida:

```bash
npm run copilot -- uninstall --scope user --yes
```

O comando remove somente os 17 arquivos registrados no manifesto e interrompe se detectar drift local.
