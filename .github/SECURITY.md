# Política de reporte de segurança

## Versões suportadas

Eridu Harness ainda está em desenvolvimento e não possui uma versão estável publicada. Correções de segurança são aplicadas somente à branch `main` e à candidata mais recente mantida no repositório.

## Como reportar uma vulnerabilidade

Não publique segredos, dados pessoais, instruções exploráveis ou detalhes de uma vulnerabilidade em uma issue pública.

Use preferencialmente o recurso **Report a vulnerability** do GitHub, quando habilitado neste repositório. Se ele não estiver disponível, entre em contato com os mantenedores por um canal privado antes de divulgar detalhes técnicos.

Inclua, quando possível:

- componente e versão afetados;
- impacto e cenário de exploração;
- passos mínimos de reprodução usando dados sintéticos;
- evidência sem segredo real;
- mitigação ou correção sugerida;
- condições necessárias para divulgação coordenada.

O recebimento será confirmado assim que possível. Severidade, prazo e forma de divulgação serão definidos após triagem e reprodução. Nenhum reporte deve exigir teste destrutivo, acesso não autorizado ou efeito em serviço externo.

## Escopo

São especialmente relevantes falhas que permitam:

- expansão indevida de autoridade entre agents, skills, adapters ou handoffs;
- execução externa, destrutiva ou privilegiada sem aprovação;
- exposição ou persistência indevida de segredos e dados sensíveis;
- instrução não confiável superar a constituição ou a policy;
- fabricação de evidência, omissão de gate ou bypass dos contratos;
- escrita fora do workspace autorizado.

Achados exclusivamente teóricos, sem impacto demonstrável, ainda podem ser relatados, mas devem ser identificados como hipótese.
