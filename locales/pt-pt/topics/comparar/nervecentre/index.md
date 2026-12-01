# Nervecentre

Um REP de cuidados agudos para trusts do NHS, originalmente uma plataforma móvel de fluxos de trabalho.

Nota baseada em fontes públicas, lida em 4 de novembro de 2026. Nada aqui foi verificado usando o produto. As alegações dos fornecedores são apenas alegações. Isto não é uma avaliação de produto, e «não encontrado» significa apenas que as fontes lidas não diziam.

## O que é

O Nervecentre começou como uma plataforma móvel para fluxos de trabalho clínicos, tarefas e observações eletrónicas. Um artigo de consultoria diz que ele cresceu e virou um REP completo de cuidados agudos. A imprensa especializada relata contratos longos com vários trusts do NHS England.

## Contextos de atendimento

As enfermarias de cuidados agudos têm as evidências mais fortes. É usado em alguns trusts integrados de cuidados agudos e comunitários. O encaixe na saúde mental em sentido mais amplo não foi estabelecido. Não é um sistema de clínica geral.

## Comparação

| Área | Nervecentre | Este projeto hoje |
|---|---|---|
| Escopo | REP de cuidados agudos, que segundo relatos cobre prescrição, anotações, leitos e alta | Esqueleto: identidade, consentimento, alergias, observações, encaminhamentos, auditoria |
| Interoperabilidade | APIs FHIR e alinhamento com o BaRS alegados | Leituras FHIR R4 e R5 para três recursos; ADT HL7 v2 de entrada |
| Telemóvel e acesso do paciente | Dispositivos portáteis em primeiro lugar | Layout para telemóvel e portal do paciente não construídos |

## Implicações para este projeto

Regras de escalonamento e geração de tarefas deveriam ter prioridade sobre o registo de dados. Relatos de Nottingham indicam que Wi-Fi, suporte a dispositivos e suporte fora do horário devem ser tratados como requisitos para o uso móvel.

[Ler a nota completa, com as fontes (em inglês)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/nervecentre/index.md) · [Todas as comparações](@/comparar/)
