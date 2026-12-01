# Benefícios

Benefícios pretendidos, por grupo de usuários.

São objetivos de projeto, não resultados medidos. O software não foi usado clinicamente. Veja a [página de estado](@/estado/) para o que existe hoje.

## Pacientes

### Registro de acessos

O projeto inclui um registro que mostra quais papéis e organizações abriram um prontuário.

### Aplicação do consentimento

O serviço verifica o consentimento a cada leitura, em vez de depender da interface do usuário.

### Pedidos de retificação

Um paciente pode pedir uma alteração. A entrada original é mantida junto dela.

## Clínicos

### Registro baseado em linhas de cuidado

O registro é organizado por linha de cuidado, de modo que a alta de uma equipe não encerra o cuidado do paciente.

### Acesso de emergência

O «quebra-vidro» dá a um clínico que atende o paciente quatro horas de acesso de leitura. Exige-se um motivo, e o acesso é revisado depois.

### Visibilidade de dados ausentes

Dados ausentes são mostrados como desconhecidos, com um motivo, e não como «nenhum» ou «normal».

## Organizações

### Licenciamento e portabilidade

Há cinco licenças abertas disponíveis. O FHIR R4 é usado como modelo de dados e como API.

### Registro de perigos publicado

O registro de perigos é público. Somente um responsável pela segurança clínica pode encerrar um perigo.

### Histórico de alterações publicado

Cada entrada do registro público de alterações informa o que não foi feito ou verificado.

## Desenvolvedores

### Desenvolvimento guiado pela especificação

Uma alteração de comportamento é um único commit, contendo uma edição da especificação, uma do código e uma dos testes.

### Testes de censo

Testes automatizados falham quando uma rota, uma coluna ou uma permissão é adicionada sem ser contabilizada.

### Pilha tecnológica

Rust e loco.rs, PostgreSQL 18, SvelteKit e Svelte 5, Lily Design System.

## Uso internacional

As regras nacionais ficam em pacotes, não no núcleo. A interface para clínicos tem 10 localidades, escritas por máquina até serem revisadas por falantes.
