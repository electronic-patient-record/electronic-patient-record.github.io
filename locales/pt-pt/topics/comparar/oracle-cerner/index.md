# Oracle Health (Cerner)

A antiga Cerner, agora parte da Oracle.

Nota baseada em fontes públicas, lida em 4 de novembro de 2026. Nada aqui foi verificado usando o produto. As alegações dos fornecedores são apenas alegações. Isto não é uma avaliação de produto, e «não encontrado» significa apenas que as fontes lidas não diziam.

## O que é

A Oracle comprou a Cerner, fundada em 1979, em um negócio concluído em junho de 2022, e a renomeou Oracle Health. Seu produto principal é o Millennium. Em 2024 a Oracle anunciou um prontuário de nova geração. Os mercados incluem hospitais dos Estados Unidos, o governo dos Estados Unidos, o NHS, o Canadá, a Austrália e a Suécia.

## Contextos de atendimento

O cuidado hospitalar agudo é seu mercado principal. O encaixe em emergência, atenção comunitária, saúde mental e atenção primária não foi estabelecido a partir das fontes lidas.

## Comparação

| Área | Oracle Health (Cerner) | Este projeto hoje |
|---|---|---|
| Escopo | Prontuário hospitalar (Millennium) | Esqueleto: identidade, consentimento, alergias, observações, encaminhamentos, auditoria |
| Interoperabilidade | FHIR R4, com ativação sujeita a aprovação | Leituras FHIR R4 e R5 para três recursos; ADT HL7 v2 de entrada |
| Telemóvel e acesso do paciente | Não encontrado nas fontes lidas | Layout para telemóvel e portal do paciente não construídos |

## Implicações para este projeto

Um inspetor-geral dos Estados Unidos relatou em 2022 que uma falha de roteamento deixava pedidos em uma fila não monitorada. Este projeto deveria, portanto, testar pedidos enviados a destinos sem responsável e definir cedo o comportamento durante indisponibilidades.

[Ler a nota completa, com as fontes (em inglês)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/oracle-cerner/index.md) · [Todas as comparações](@/comparar/)
