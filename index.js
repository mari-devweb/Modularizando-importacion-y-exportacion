const questions = require("./questions"); //importa las preguntas del modulo questions
const playTrivia = require("./game"); //importa la funcion playTrivia del modulo game

console.log("Biemvenido a la Trivia de Node.js");
playTrivia(questions); //se llama a playTrivia porque es donde esta el juego
//llama a la funcion con las preguntas
