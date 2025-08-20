// entrada
const form = document.querySelector("form");
const amount = document.querySelector("#amount");
const currency = document.querySelector("#currency");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // validando input
  const regex = /\D/g;

  if (regex.test(amount.value)) {
    alert("Digite apenas números no campo de valor!");
  }
});
