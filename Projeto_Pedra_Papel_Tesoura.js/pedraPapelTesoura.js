// Nicolas, Gabriel, Natã.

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

let escolhaJogador;

do {
    escolhaJogador = parseInt(prompt("Escolha uma opção (1, 2 ou 3) "));

if (isNaN(escolhaJogador) || escolhaJogador < 1 || escolhaJogador > 3) {
    console.log("Opção inválida! Digite apenas 1, 2 ou 3.");
 }
} while (isNaN(escolhaJogador) || escolhaJogador < 1 || escolhaJogador > 3);

const escolhaComputador = Math.floor(Math.random() * 3) + 1;

let textoJogador = "";
switch (escolhaJogador) {
    case 1:
        textoJogador = "Pedra 🪨";
        break;

    case 2:
        textoJogador = "Papel 📄";
        break;

    case 3:
        textoJogador = "Tesoura ✂️";
        break;

}

let textoComputador = "";

switch (escolhaComputador) {
    case 1:
        textoComputador = "Pedra 🪨";
        break;

    case 2:
        textoComputador = "Papel 📄";
        break;

    case 3:
        textoComputador = "Tesoura ✂️";
        break;

}

console.log("\n-----------------------------------")
console.log(`Você escolheu: ${textoJogador}`);
console.log(`O computador escolheu: ${textoComputador}`);
console.log("-----------------------------------")


if (escolhaJogador === escolhaComputador){
    console.log(" Empate!")
} else if (
 (escolhaJogador === 1 && escolhaComputador === 3 ) ||
 (escolhaJogador === 2 && escolhaComputador === 1 ) ||
 (escolhaJogador === 3 && escolhaComputador === 2 )
){
 console.log(" Jogador venceu!");
 } else {
    console.log(" O computador venceu!");
 }

 console.log("-----------------------------------");
 jogarNovamente = prompt(" Deseja jogar novamente? (s/n): ").toLowerCase();
 console.clear();

} while (jogarNovamente === "s");

console.log("Obrigado por jogar! Até a próxima!  ")
