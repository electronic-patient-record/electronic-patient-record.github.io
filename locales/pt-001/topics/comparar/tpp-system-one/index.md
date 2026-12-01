# TPP SystmOne

Um sistema clínico inglês hospedado de forma centralizada, forte na clínica geral.

Nota baseada em fontes públicas, lida em 4 de novembro de 2026. Nada aqui foi verificado usando o produto. As alegações dos fornecedores são apenas alegações. Isto não é uma avaliação de produto, e «não encontrado» significa apenas que as fontes lidas não diziam.

## O que é

O SystmOne é feito pela The Phoenix Partnership (TPP), em Leeds. É modular e hospedado de forma centralizada, com módulos para clínica geral, atenção comunitária, saúde infantil, saúde mental, hospital e prisões. As contagens de consultórios de clínica geral variam conforme a fonte.

## Contextos de atendimento

A atenção primária é seu mercado principal. Os módulos comunitário e de saúde mental estão em uso. A escala de adoção em cuidado agudo não foi encontrada.

## Comparação

| Área | TPP SystmOne | Este projeto hoje |
|---|---|---|
| Escopo | Registro modular para vários contextos de atendimento, hospedado de forma centralizada | Esqueleto: identidade, consentimento, alergias, observações, encaminhamentos, auditoria |
| Interoperabilidade | API por aplicativo; compartilhamento por organização, com uma base registrada | Leituras FHIR R4 e R5 para três recursos; ADT HL7 v2 de entrada |
| Celular e acesso do paciente | Mobile otimizado para toque, com e sem conexão (fornecedor, sem data) | Layout para celular e portal do paciente não construídos |

## Implicações para este projeto

Erros documentados em 2018 indicam que uma preferência registrada deveria ser testada de ponta a ponta. O compartilhamento poderia ser modelado como duas direções explícitas, cada uma com uma base registrada, e o status legal em saúde mental como um registro, e não como uma marcação.

[Ler a nota completa, com as fontes (em inglês)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/tpp-system-one/index.md) · [Todas as comparações](@/comparar/)
