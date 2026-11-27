// Desafio DIO - Calculadora de partidas Rankeadas
// Formação Lógica de Programação - Trabalhando com Funções
// Conceitos usados: variáveis, operadores, laços de repetição, estruturas de decisão e funções

// Função que recebe vitórias e derrotas e devolve o saldo e o nível
function calcularRankeadas(vitorias, derrotas) {
  let saldoVitorias = vitorias - derrotas;
  let nivel;

  if (vitorias <= 10) {
    nivel = "Ferro";
  } else if (vitorias >= 11 && vitorias <= 20) {
    nivel = "Bronze";
  } else if (vitorias >= 21 && vitorias <= 50) {
    nivel = "Prata";
  } else if (vitorias >= 51 && vitorias <= 80) {
    nivel = "Ouro";
  } else if (vitorias >= 81 && vitorias <= 90) {
    nivel = "Diamante";
  } else if (vitorias >= 91 && vitorias <= 100) {
    nivel = "Lendário";
  } else {
    nivel = "Imortal"; // vitórias >= 101
  }

  return { saldoVitorias, nivel };
}

// Lista de jogadores com suas vitórias e derrotas
let jogadores = [
  { vitorias: 8, derrotas: 3 },
  { vitorias: 15, derrotas: 6 },
  { vitorias: 40, derrotas: 22 },
  { vitorias: 70, derrotas: 35 },
  { vitorias: 85, derrotas: 40 },
  { vitorias: 95, derrotas: 50 },
  { vitorias: 120, derrotas: 60 },
];

// Laço de repetição: calcula e exibe o resultado de cada jogador
for (let i = 0; i < jogadores.length; i++) {
  let resultado = calcularRankeadas(jogadores[i].vitorias, jogadores[i].derrotas);

  console.log(
    `O Herói tem de saldo de ${resultado.saldoVitorias} está no nível de ${resultado.nivel}`
  );
}
