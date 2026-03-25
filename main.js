const prompt = require("prompt-sync")();
///////////////////exempro :////////////////////////////

// const pessoa = {
//     nome: "João",
//     idade: 16,
//     falar: function () {
//         console.log("Ola, meu nome é " + this.nome + "e minha idade ?  tenho " + this.idade + " anos");
//     }
// }
// pessoa.falar()

////////////////exercicio 1 : Crie um objeto pessoa com nome e idade e mostre os valores no console.

// const pessoa = {
//     nome: "João",
//     idade: 16,
//     falar: function () {
//         console.log("Ola, meu nome é " + this.nome + "e minha idade ?  tenho " + this.idade + " anos");
//     }
// }
// let Nome2 = prompt("\nentre com o seu nome :")
// let IdadeOf = prompt("\nentre com a sua idade :")
// pessoa.nome = Nome2;
// pessoa.idade = IdadeOf;
// pessoa.falar()

////////////////exercicio 2: Crie um objeto carro com marca, modelo e ano e mostre a frase "Carro: Ford Ka - 2015".
// const carro = {
//     marca: "Ford",
//     modelo: "Ka",
//     anoDf: 2015,
//     Carro: function () {
//         console.log("\nCarro : " + this.marca + " " + this.modelo + " - "+this.anoDf );
//     }
// }

// let marcaC = prompt("Entre com a marca do carro :")
// let modeloC = prompt("Entre com o modelo do carro:")
// let anoDF = prompt("Entre com o ano de fabricação :")
// carro.marca = marcaC;
// carro.modelo = modeloC;
// carro.anoDf = anoDF;

// carro.Carro()
////////////////exercicio 3:  Altere o valor da propriedade preço no objeto produto de 50 para 80.

// const preco = {
//     precoProduto: 50,
//     nomeProduto: "assasin´s creed IV black flag",
//     Resultado: function () {
//         console.log("\nO preço da propriedade é de " + this.precoProduto + ", e o nome é " + this.nomeProduto);
//     }
// }
// preco.precoPropriedade = 80;
// preco.Resultado()
////////////////exercicio 4:  Adicione a propriedade nota no objeto aluno que possui apenas o nome.

// const nota = {
//     nomeAluno: "josé",
//     notaAluno: 0,
//     Resultado: function () {
//         console.log("\no nome do aluno é  " + this.nomeAluno + ", e a nota é " + this.notaAluno);
//     }
// }
// nota.precoPropriedade = 10;
// nota.Resultado()

////////////////exercicio 5:  Acesse as propriedades de um objeto usando notação ponto e colchetes.

// const nota = {
//     nomeAluno: "josé",
//     notaAluno: 0,
//     Resultado: function () {
//         console.log("\nO preço da propriedade é de " + this.nomeAluno + ", e o nome é " + this.notaAluno);
//     }
// }
// console.log(nota["notaAluno"])