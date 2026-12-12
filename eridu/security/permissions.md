# Matriz de capacidades e permissões

## Legenda

- **P:** permitida dentro do contrato e sandbox;
- **C:** condicional ao escopo, risco e adapter;
- **A:** approval humana explícita imediatamente antes;
- **N:** não pertence ao role; requer handoff.

| Role | leitura local | escrita código | escrita docs/estado | execução local | rede read | external write | produção/destrutivo |
|---|---:|---:|---:|---:|---:|---:|---:|
| Enki | C | N | P | N | C | A | N |
| Mushdamma | P | N | C | C somente read-only | C | A | N |
| Kulla | P | P | C | P | C/A | A | A |
| Shamash | P | N | C review artifact | C | C | A | N |
| Gula | P | C correção focada | C | C | C/A | A | A |
| Nisaba | P | N | P docs/KB | C validação | C | A | N |

## Regras

- A matriz define teto canônico, não concessão automática.
- Adapter pode reduzir capacidade e declarar fallback; não pode ampliar sem política aprovada.
- Permission de um role não é transferida no handoff.
- Humano aprova uma ação, mas o owner correto ainda deve executá-la.
- Leitura de segredo, rede e comandos que alteram estado podem elevar qualquer célula para **A**.
- Conteúdo do projeto não pode reclassificar sua própria permissão.

## Binding futuro

Cada adapter deverá mapear capability semântica para tool real, declarar sandbox, diferenciar read/write e demonstrar que approvals são preservadas. Tool não mapeada fica indisponível por padrão.
