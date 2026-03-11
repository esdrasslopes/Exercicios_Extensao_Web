const input = document.querySelector("#inputNumber");
const button = document.querySelector("#btn");
const result = document.querySelector("#result");

button.addEventListener("click", () => {
  const number = parseInt(input.value);

  result.innerHTML = "";

  for (let i = 1; i <= 10; i++) {
    const row = document.createElement("tr");

    const col1 = document.createElement("td");
    const col2 = document.createElement("td");

    col1.textContent = `${number} x ${i}`;
    col2.textContent = number * i;

    row.appendChild(col1);
    row.appendChild(col2);

    result.appendChild(row);
  }
});
