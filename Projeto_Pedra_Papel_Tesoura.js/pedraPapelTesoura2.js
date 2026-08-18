const prompt = require("prompt-sync")();

let jogarNovamente;

do {
  console.log("==================================");
  console.log("🪨 PEDRA, PAPEL E TESOURA ✂️");
  console.log("==================================");
  console.log("1 - 🪨 Pedra");
  console.log("2 - 📄 Papel");
  console.log("3 - ✂️ Tesoura");
  console.log("----------------------------------");

  
  let escolhaJ1;
  do {
    escolhaJ1 = parseInt(prompt("Jogador 1, escolha uma opção (1, 2 ou 3): "));
    if (isNaN(escolhaJ1) || escolhaJ1 < 1 || escolhaJ1 > 3) {
      console.log("Opção inválida! Digite apenas 1, 2 ou 3.");
    }
  } while (isNaN(escolhaJ1) || escolhaJ1 < 1 || escolhaJ1 > 3);


  let escolhaJ2;
  do {
    escolhaJ2 = parseInt(prompt("Jogador 2, escolha uma opção (1, 2 ou 3): "));
    if (isNaN(escolhaJ2) || escolhaJ2 < 1 || escolhaJ2 > 3) {
      console.log("Opção inválida! Digite apenas 1, 2 ou 3.");
    }
  } while (isNaN(escolhaJ2) || escolhaJ2 < 1 || escolhaJ2 > 3);

  const opcoes = {
    1: "Pedra 🪨",
    2: "Papel 📄",
    3: "Tesoura ✂️"
  };

  const textoJ1 = opcoes[escolhaJ1];
  const textoJ2 = opcoes[escolhaJ2];

  console.log("\n-----------------------------------");
  console.log(`Jogador 1 escolheu: ${textoJ1}`);
  console.log(`Jogador 2 escolheu: ${textoJ2}`);
  console.log("-----------------------------------");


  if (escolhaJ1 === escolhaJ2) {
    console.log(" 🤝 Empate!");
  } else if (
    (escolhaJ1 === 1 && escolhaJ2 === 3) ||
    (escolhaJ1 === 2 && escolhaJ2 === 1) ||
    (escolhaJ1 === 3 && escolhaJ2 === 2)
  ) {
    console.log(" 🎉 Jogador 1 venceu!");
  } else {
    console.log(" 🎉 Jogador 2 venceu!");
  }

  console.log("-----------------------------------");
  jogarNovamente = prompt("Deseja jogar novamente? (s/n): ").toLowerCase();
  console.clear();

} while (jogarNovamente === "s");

console.log("Obrigado por jogar! Até a próxima! 👋");
