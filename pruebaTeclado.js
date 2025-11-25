const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("¿Cómo estás? ", (answer) => {
  console.log(`Me dijiste: ${answer}`);
  rl.close();
});
