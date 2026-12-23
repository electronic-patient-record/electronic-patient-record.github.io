# Funcionalidades

Funcionalidades construídas até agora e funcionalidades projetadas, mas não construídas.

Tudo o que está em «Construído» tem código e testes no repositório. Nada disso foi revisado clinicamente nem validado para o cuidado.

## Construído

### Identidade do paciente

Cadastro e busca, com verificação de duplicatas. A fusão e a separação são ambas suportadas.

### Correspondência explicável

Um módulo de correspondência em Rust puro, com motivos para cada campo. Nunca liga gêmeos automaticamente e se recusa quando faltam evidências.

### Controle de acesso

Papéis, relações de cuidado, consentimento, finalidade de uso e quebra-vidro, decididos no serviço.

### Auditoria encadeada por hash

Toda leitura e escrita, numa trilha protegida por gatilhos do banco de dados e verificável por uma rota.

### Dados clínicos iniciais

Alergias, observações, fotos de pacientes e pedidos de retificação. Os sinais vitais mostram quando cada um foi medido e quando foi registrado. Também uma lista de problemas, implantes, resultados de exames com assinatura do clínico e rótulos de segurança que mascaram algumas entradas.

### Comunicações de óbito

Um óbito é armazenado como uma comunicação com uma fonte e um motivo, e somente uma pessoa pode confirmá-la ou retirá-la. Enquanto uma comunicação está vigente, ela retém os eventos de saída, e um óbito confirmado interrompe o acesso por procuração e o login do próprio paciente. Nenhum clínico nem pessoa enlutada revisou isto.

### Necessidades e adaptações razoáveis

O que uma pessoa precisa para usar o cuidado, como um intérprete, impressão em letras grandes ou acesso sem degraus, a partir de uma lista fixa e com uma data para conferir de novo. Aparece no banner, a equipe registra, os pacientes veem e corrigem as suas, e está disponível como FHIR Flag. Informa a equipe e não muda nada por si só. Nenhum clínico nem pessoa com deficiência revisou isto.

### Encaminhamentos de ciclo fechado

Encaminhamentos com listas de trabalho. Um encaminhamento sem resposta é sinalizado.

### Interoperabilidade

Leituras FHIR R4 e R5 para Patient, AllergyIntolerance e Observation. Um fluxo ADT HL7 v2 de entrada, com uma fila de revisão para mensagens recusadas.

### Interface para clínicos

SvelteKit com um backend para o frontend: o navegador não guarda nenhum token. 52 localidades escritas por máquina.

## Projetado, não construído

Cada um destes itens tem uma especificação ou uma página de pesquisa, e ainda nenhum código.

- A maior parte do registro clínico: atendimentos, pedidos, notas e prescrição
- Linhas de cuidado projetadas e reprojetadas por clínicos
- Perfis de ambiente para cuidado agudo, comunitário e de saúde mental, e visões por especialidade
- Layouts para celular do registro
- Um ambiente de treinamento e uma [camada de treinamento](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/training-overlay/index.md)
- Importação em massa e exportação em massa FHIR
- Backup e restauração

Veja a [pesquisa](@/pesquisa/) por trás deles.
