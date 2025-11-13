/**
 * Função para calcular o saldo de vitórias e determinar o nível de um jogador.
 *
 * @param {number} vitorias O número total de vitórias do jogador.
 * @param {number} derrotas O número total de derrotas do jogador.
 * @returns {object} Um objeto contendo o saldo (vitórias - derrotas) e o nível do jogador.
 */
function calcularNivelRankeado(vitorias, derrotas) {
  // 1. Variáveis e Operadores: Calcular o saldo de Rankeadas
  let saldoVitorias = vitorias - derrotas;
  let nivel = "";

  // 2. Estruturas de Decisões: Determinar o nível com base nas vitórias
  if (vitorias < 10) {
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
    // vitorias >= 101
    nivel = "Imortal";
  }

  // Retorna o resultado
  return {
    saldoVitorias: saldoVitorias,
    nivel: nivel,
  };
}

// Exemplo de uso da função:

// 3. Variáveis e Chamada de Função
const vitoriasDoHeroi = 85;
const derrotasDoHeroi = 12;

const resultado = calcularNivelRankeado(vitoriasDoHeroi, derrotasDoHeroi);

// 4. Saída e Laço de Repetição (Exemplo de Laço - não estritamente necessário para o objetivo, mas incluído para demonstrar o conceito)

console.log(`--- Calculadora Rankeada ---`);

// Loop de repetição (Simulando uma análise rápida para as 3 primeiras partidas do saldo)
for (let i = 1; i <= 3; i++) {
  if (resultado.saldoVitorias > 0) {
    console.log(`Partida ${i}: Vitórias superando derrotas.`);
  } else if (resultado.saldoVitorias < 0) {
    console.log(`Partida ${i}: Derrotas superando vitórias.`);
  } else {
    console.log(`Partida ${i}: Vitórias e derrotas estão empatadas.`);
  }
}

// Saída Final Requerida
console.log(
  `O Herói tem de saldo de **${resultado.saldoVitorias}** está no nível de **${resultado.nivel}**`
);

/*
// Outros exemplos de teste:

const testeFerro = calcularNivelRankeado(5, 3);
console.log(`\nTeste Ferro: O Herói tem de saldo de **${testeFerro.saldoVitorias}** está no nível de **${testeFerro.nivel}**`);
// Saída esperada: Ferro

const testeLendario = calcularNivelRankeado(95, 10);
console.log(`Teste Lendário: O Herói tem de saldo de **${testeLendario.saldoVitorias}** está no nível de **${testeLendario.nivel}**`);
// Saída esperada: Lendário
*/
