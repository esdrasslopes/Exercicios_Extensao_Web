const input = prompt("Digite o número de linhas");
const lines = parseInt(input);

if (lines <= 1) {
  console.log("Número inválido");
}
let line = "";

for (let i = 1; i <= lines; i++) {
  line += "*";

  console.log(line);
}
