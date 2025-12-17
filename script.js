let rates = {
  USD: 1,
  TWD: 31.5,
  JPY: 149.5,
  EUR: 0.92
};

document.getElementById("convertBtn").addEventListener("click", () => {
  const amount = parseFloat(document.getElementById("amount").value);
  const from = document.getElementById("fromCurrency").value;
  const to = document.getElementById("toCurrency").value;

  if (isNaN(amount)) return alert("請輸入金額");

  const result = (amount / rates[from]) * rates[to];
  document.getElementById("resultAmount").textContent =
    result.toFixed(2) + " " + to;
  document.getElementById("resultBox").classList.remove("hidden");
});
