const questions = require("./questions"); //importa las preguntas. mandamos llamar el modulo questions.js, porque requerimos de las preguntas en la function playTrivia
const readline = require("readline"); //mandamos llamar el modulo readline que es algo que ya esta como preescrito para trabahar en programas

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let score = 0; //mantiene la puntuacion
let index = 0; //mantiene el indice de la pregunta actual

function playTrivia(questions) {
  if (index < questions.length) {
    const q = questions[index]; //obtiene la pregunta actual
    console.log(`\nPregunta ${index + 1}: ${q.question}`);
    q.options.forEach((option) => console.log(option));

    rl.question("Tu respuesta (ingresa el número): ", (respuesta) => {
      if (parseInt(respuesta) === q.answer) {
        console.log("\x1b[32m¡Correcto!\x1b[0m");
        score++;
      } else {
        console.log("\x1b[31mIncorrecto.\x1b[0m");
      }
      index++; //incrementa el indice
      playTrivia(questions); // Llamar recursivamente para la siguiente pregunta
    });
  } else {
    console.log(`\nTu puntuación final es: ${score} de ${questions.length}`);
    rl.close(); //cierra la interfaz de readline
  }
}

console.log("¡Bienvenido a la Trivia de Node.js!");
playTrivia(questions); //se vuelve a llamar a questions para que la function sepa de donde sacar las preguntas en cada llamada recursiva

//exports.playTrivia = playTrivia; //exporta la funcion playTrivia
module.exports = playTrivia; //exporta directaente la funcion
