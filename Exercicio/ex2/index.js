const input = prompt("Escolha uma opção:\n1 - Pedra\n2 - Tesoura\n3 - Papel");
const response = parseInt(input) - 1;

const options = {
  0: "Pedra",
  1: "Tesoura",
  2: "Papel",
};

const option = Math.floor(Math.random() * 3);

const defineWinner = (response, option) => {
  if (options[response] === "Pedra" && options[option] === "Tesoura") {
    console.log(`Você venceu! ${options[response]} vence ${options[option]}`);
  } else if (options[response] === "Tesoura" && options[option] === "Papel") {
    console.log(`Você venceu! ${options[response]} vence ${options[option]}`);
  } else if (options[response] === "Papel" && options[option] === "Pedra") {
    console.log(`Você venceu! ${options[response]} vence ${options[option]}`);
  } else if (response === option) {
    console.log("Empate!");
  } else {
    console.log(`Você perdeu! ${options[option]} vence ${options[response]}`);
  }
};

defineWinner(response, option);
console.log(option);
