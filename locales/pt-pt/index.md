# Registo eletrónico do paciente de código aberto

Software para registos longitudinais de pacientes, desenvolvido em público sob licenças abertas.

O projeto desenvolve um registo eletrónico do paciente (REP) com uma especificação publicada, código-fonte e um registo de perigos clínicos. Os requisitos de projeto incluem um registo clínico somente de acréscimo, auditoria de todos os acessos e uma correspondência de pacientes que registra os motivos de cada decisão. A maior parte da funcionalidade planejada ainda não foi construída, e o software não é adequado para uso clínico.

## Princípios de projeto

### Registo clínico somente de acréscimo

Uma correção cria uma nova versão. O original continua disponível para leitores autorizados.

### Correspondência de pacientes explicável

O módulo de correspondência informa seus motivos campo a campo. Dados ausentes são registrados como ausentes e não são tratados como concordância.

### Auditoria de todos os acessos

Leituras e escritas são ambas auditadas, com utilizador, registo e finalidade. A trilha de auditoria é encadeada por hash, de modo que qualquer alteração possa ser detectada.

### Documentação pública do projeto

O código, a especificação, a pesquisa e o registo de perigos são públicos. Cada entrada do registo de alterações informa o que não foi feito ou verificado.

## Para onde ir em seguida

### Visão geral

Veja os [benefícios](@/benefícios/) e a [comparação](@/comparar/) com outros sistemas.

### Avaliação

O [tutorial](@/tutorial/) executa uma correspondência de pacientes com dados de exemplo.

### Contribuição

O projeto precisa de clínicos e de um responsável pela segurança clínica. Veja [sobre](@/sobre/).

## Estado atual

O projeto é um esqueleto em pré-lançamento. Alguns componentes funcionam e têm testes, mas não existe um registo clínico operacional, e o software não deve ser usado no cuidado de pacientes. A [página de estado](@/estado/) lista o que está e o que não está construído.
