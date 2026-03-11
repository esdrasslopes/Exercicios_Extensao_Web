const secret = Math.floor(Math.random() * 100);
let input = prompt("Adivinhe o número secreto de 1 a 100:");
let response = parseInt(input);

while (response !== secret) {
  if (response > secret) {
    input = prompt("O número secreto é menor. Tente novamente");
  } else if (response < secret) {
    input = prompt("O número secreto é maior. Tente novamente");
  }

  response = parseInt(input);
}

alert("Parabéns, você acertou o número secreto");

console.log(secret);
