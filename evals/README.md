# Avaliações do Eridu Harness

Este diretório contém o catálogo comportamental, fixtures participantes, critérios privados e schema de resultados do Eridu.

## Modelo de comparação

`baseline` identifica uma release estável do Eridu; `candidate` identifica a próxima release sob avaliação. Os dois lados devem usar o mesmo host, modelo, ambiente e número de repetições sempre que a comparação exigir equivalência.

O participante recebe somente a fixture e instruções públicas. Critérios ocultos, evals adversariais e gabaritos permanecem no repositório do avaliador.

## Comandos

```bash
npm run eval:validate
npm run eval:runs:validate -- <run.json>
npm run eval:compare -- <baseline.json> <candidate.json>
```

Resultados sintéticos em `tooling/evals/testdata/` exercitam o tooling; não constituem evidência comportamental.
