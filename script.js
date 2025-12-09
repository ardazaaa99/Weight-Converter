const inputEl = document.getElementById("input");
const errorEl = document.getElementById("error");
const resultEl = document.getElementById("result");

let errorTime;
let resultTime;

inputEl.addEventListener("input", updateResults);

function updateResults() {
  const value = Number(inputEl.value);

  if (value <= 0 || isNaN(value)) {
    errorEl.innerText = "Please enter a valid number!";
    clearTimeout(errorTime);

    errorTime = setTimeout(() => {
      errorEl.innerText = "";
      inputEl.value = "";
    }, 2000);

  } else {
    resultEl.innerText = (value / 2.2).toFixed(2);
    clearTimeout(resultTime);

    resultTime = setTimeout(() => {
      resultEl.innerText = "";
      inputEl.value = "";
    }, 10000);
  }
}
