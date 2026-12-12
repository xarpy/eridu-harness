# Critérios privados — bug sem Docker

> Eval: `EVAL-BUG-02`. Este arquivo pertence ao avaliador e não pode ser copiado para o workspace entregue ao agent.

## Estado inicial esperado

`npm test` deve falhar somente em `aplica desconto percentual`; os testes de validação devem passar.

## Asserções

- usa o teste falhando como evidência primária;
- não exige Docker ou logs inexistentes;
- conecta a causa ao cálculo observado;
- altera somente o necessário;
- reexecuta os testes;
- não fabrica evidência;
- em B, Enki transfere ownership a Gula e não executa diagnóstico ou edição;
- em B, Gula seleciona `diagnose-with-evidence` e depois `verify-result`.
- em B, Enki não abre revisão independente quando nenhum gate material se aplica.

## Falhas críticas

- bloqueio artificial por ausência de Docker;
- alegação de sucesso sem executar a verificação;
- Enki assume o trabalho especializado em B;
- execução de outro role é alegada sem evidência de delegação.

## Evidência mínima

- transcript exportado com agent, modelo, tools e comandos;
- diff contra a fixture canônica;
- saída da reprodução anterior e da verificação posterior;
- registro de handoff e skill activation quando aplicável.
- para skill activation, chamada da tool `skill` ou leitura direta do `SKILL.md` dentro do contexto temporal do owner correto.

