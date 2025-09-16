const prompt = require("prompt-sync")();
let valor: number = Number(prompt("Informe o valor que quer converter: "));
let cotacao: number = Number(prompt("Informe o valor atual do Dólar: "));

console.log("O valor que você possui em Dolares vale R$", valor*cotacao);