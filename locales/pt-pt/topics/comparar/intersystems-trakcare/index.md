# InterSystems TrakCare

Um sistema de informação hospitalar usado em muitos países.

Nota baseada em fontes públicas, lida em 4 de novembro de 2026. Nada aqui foi verificado usando o produto. As alegações dos fornecedores são apenas alegações. Isto não é uma avaliação de produto, e «não encontrado» significa apenas que as fontes lidas não diziam.

## O que é

O TrakCare é feito pela InterSystems, uma empresa privada sediada em Boston, e é construído sobre sua plataforma IRIS for Health. O fornecedor diz que é usado em mais de 600 hospitais em 29 países, o que não foi contado de forma independente. As evidências públicas cobrem Escócia, Inglaterra, Irlanda, Austrália e Ásia.

## Contextos de atendimento

O cuidado agudo e ambulatorial é seu núcleo. Uso em saúde mental é relatado na Escócia e na Irlanda. Atenção comunitária e primária não foram encontradas.

## Comparação

| Área | InterSystems TrakCare | Este projeto hoje |
|---|---|---|
| Escopo | Sistema hospitalar, com agendamento, pedidos e administração de saúde mental | Esqueleto: identidade, consentimento, alergias, observações, encaminhamentos, auditoria |
| Interoperabilidade | FHIR, SMART on FHIR e perfis do NHS (fornecedor) | Leituras FHIR R4 e R5 para três recursos; ADT HL7 v2 de entrada |
| Telemóvel e acesso do paciente | Alegação de «mobile first» (fornecedor) | Layout para telemóvel e portal do paciente não construídos |

## Implicações para este projeto

As dificuldades relatadas na entrada em produção se concentraram na qualidade dos dados e nos relatórios de tempo de espera, então os dados de migração deveriam ser testados cedo. A implantação conselho a conselho na Escócia é um modelo para implantar por etapas segundo o contexto.

[Ler a nota completa, com as fontes (em inglês)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/intersystems-trakcare/index.md) · [Todas as comparações](@/comparar/)
