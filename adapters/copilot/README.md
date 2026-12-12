# Adapter GitHub Copilot

> Status: adapter v0.1.0 implementado e validado localmente; validação comportamental no host pendente.

Este adapter materializa o núcleo host-neutral em formatos nativos do GitHub Copilot. Ele não altera os arquivos canônicos em `eridu/`.

## Escopos previstos

- `user` (padrão): instala customizações em `~/.copilot/` para reutilização entre projetos.
- `workspace`: instala customizações em `.github/` no projeto consumidor para compartilhamento pela equipe.

O repositório Eridu continua sendo a fonte. O adapter gera uma projeção verificável e removível para o escopo escolhido.

## Estado das capacidades

- Custom agents: parte da primeira entrega.
- Skills: parte da primeira entrega.
- Instructions compartilhadas: parte da primeira entrega.
- Diagnóstico e remoção segura: parte da primeira entrega.
- Hooks: fase posterior, porque o recurso ainda está em preview e executa código.
- Plugin/marketplace: opção de distribuição posterior; não é requisito da primeira entrega.
- MCP: somente quando uma capacidade real exigir integração externa.

Veja [contract.md](./contract.md) para o comportamento proposto e os gates.

## Uso

Inspecione primeiro a ajuda:

```bash
npm run copilot -- --help
```

Instalação pessoal, reutilizável entre projetos:

```bash
npm run copilot -- install --scope user --yes
npm run copilot -- doctor --scope user
```

Instalação em um projeto consumidor:

```bash
npm run copilot -- install --scope workspace --target /caminho/do/projeto --yes
npm run copilot -- doctor --scope workspace --target /caminho/do/projeto
```

`--yes` confirma o alvo informado. Sem ele, operações mutáveis recusam a escrita e mostram o destino resolvido.

Para testes automatizados, use `npm run copilot:test`. Eles operam somente em diretórios temporários.
