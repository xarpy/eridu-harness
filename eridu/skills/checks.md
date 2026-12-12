# Checks estruturais das skills candidatas

> Execução inicial: 2026-12-12.  
> Escopo atual: dez skills em `eridu/skills/*/SKILL.md`.

| ID | Regra | Resultado |
|---|---|---|
| `SKILL-001` | pasta e `name` usam o mesmo slug válido | passa em 10/10 |
| `SKILL-002` | frontmatter contém `name` e `description` discriminante | passa em 10/10 |
| `SKILL-003` | propósito não atribui ownership ou permissão | passa em 10/10 |
| `SKILL-004` | gatilho e fronteira de uso são explícitos | passa em 10/10 |
| `SKILL-005` | não há path, tool ou mecanismo específico de host | passa em 10/10 |
| `SKILL-006` | referências declaradas pelos role prompts resolvem | passa em 6/6 roles |
| `SKILL-007` | existe eval positivo e negativo por skill | passa: 20 IDs únicos |
| `SKILL-008` | não há scaffold, placeholder ou recurso vazio | passa em 10/10 |

## Validação aplicada

- delimitadores e campos obrigatórios verificados por CLI;
- nome da pasta comparado com `name`;
- busca negativa por bindings de host e placeholders de scaffold;
- todas as referências de `skill-routing` resolvidas para um `SKILL.md` existente;
- IDs de eval contados e verificados como únicos;
- propósito, gatilho e sobreposição revisados contra `catalog.md`.

## Limitação da ferramenta de validação

O `quick_validate.py` fornecido pela skill `skill-creator` foi chamado conforme recomendado, mas o ambiente não possui o módulo PyYAML exigido por ele. Nenhuma dependência foi instalada. Os checks equivalentes disponíveis foram executados por CLI; a validação oficial deve ser repetida quando o ambiente aprovado oferecer PyYAML.

A tentativa foi repetida para `model-threats` e `review-security` e encontrou a mesma dependência ausente.

Essa limitação não prova falha das skills, mas permanece registrada e não deve ser ocultada em uma futura promoção.
