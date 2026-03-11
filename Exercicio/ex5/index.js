const input = prompt("Digite o número de termos");
const terms = parseInt(input);

let sum = 0;
let expression = "";
let term = "";

for (let i = 1; i <= terms; i++) {
  term += "1";
  sum += Number(term);

  expression += term;

  if (i < terms) {
    expression += " + ";
  }
}

console.log(`A expressão ${expression} tem como resultado ${sum}`);
