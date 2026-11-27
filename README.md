# Calculadora de partidas Rankeadas

Desafio de projeto da **DIO**, Formação Lógica de Programação, módulo *Trabalhando com Funções*.

## Objetivo

Criar uma função que recebe a quantidade de vitórias e derrotas de um jogador, calcula o saldo de rankeadas (`vitórias - derrotas`) e devolve o resultado para uma variável. O nível é definido pela quantidade de vitórias:

| Vitórias        | Nível    |
|-----------------|----------|
| até 10          | Ferro    |
| 11 a 20         | Bronze   |
| 21 a 50         | Prata    |
| 51 a 80         | Ouro     |
| 81 a 90         | Diamante |
| 91 a 100        | Lendário |
| 101 ou mais     | Imortal  |

> O enunciado diz "menor do que 10" para Ferro e "entre 11 e 20" para Bronze, o que deixaria o valor 10 sem nível. Aqui, 10 vitórias foi tratado como **Ferro**.

## Saída

```
O Herói tem de saldo de {saldoVitorias} está no nível de {nivel}
```

## Conceitos usados

- **Funções**: `calcularRankeadas(vitorias, derrotas)` recebe os parâmetros e retorna o saldo e o nível
- **Variáveis**: `saldoVitorias`, `nivel`, `resultado` e a lista `jogadores`
- **Operadores**: aritmético (`-`), de comparação (`<=`, `>=`) e lógico (`&&`)
- **Laço de repetição**: `for` que percorre a lista de jogadores
- **Estrutura de decisão**: `if / else if / else` para definir o nível

## Como executar

Com o [Node.js](https://nodejs.org) instalado:

```bash
node calculadoraRankeadas.js
```

Resultado:

```
O Herói tem de saldo de 5 está no nível de Ferro
O Herói tem de saldo de 9 está no nível de Bronze
O Herói tem de saldo de 18 está no nível de Prata
O Herói tem de saldo de 35 está no nível de Ouro
O Herói tem de saldo de 45 está no nível de Diamante
O Herói tem de saldo de 45 está no nível de Lendário
O Herói tem de saldo de 60 está no nível de Imortal
```
