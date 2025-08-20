// cotação
const USD = 4.87;
const EUR = 5.32;
const GBP = 6.08;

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

  // cotação
  switch (currency.value) {
    case "USD":
      convert(amount.value, USD, "US$");
      break;
    case "EUR":
      convert(amount.value, EUR, "€");
      break;
    case "GBP":
      convert(amount.value, GBP, "£");
      break;
  }
});

// função de conversão
function convert(amount, price, symbol) {
  const converted = amount * price;
  console.log(converted, symbol);
}
