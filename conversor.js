var prompt = require("prompt-sync")();
var valor = Number(prompt("Informe o valor que quer converter: "));
var cotacao = Number(prompt("Informe o valor atual do Dólar: "));
console.log("O valor que você possui em Dolares vale R$", valor * cotacao);
