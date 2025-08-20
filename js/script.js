// entrada
const form = document.querySelector("form");
const amount = document.querySelector("#amount");
const currency = document.querySelector("#currency");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  console.log(amount.value, currency.value);
});
