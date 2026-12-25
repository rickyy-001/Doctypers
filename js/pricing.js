(() => {
  const section = document.getElementById("pricing");
  if (!section) return;

  const buttons = section.querySelectorAll("[data-currency]");
  const prices = section.querySelectorAll("[data-usd]");
  const name = section.querySelector("[data-currency-name]");
  const fxNote = section.querySelector("[data-fx-note]");
  const names = { usd: "US dollars", ghs: "Ghana cedis" };
  const notes = {
    usd: "Dollar prices apply to clients outside Ghana. Clients in Ghana can switch to our local cedi rates.",
    ghs: "Cedi prices are our local rates for clients based in Ghana. Clients elsewhere are quoted in US dollars.",
  };

  const setCurrency = (currency) => {
    prices.forEach((el) => {
      el.textContent = el.dataset[currency];
    });
    buttons.forEach((button) => {
      const active = button.dataset.currency === currency;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (name) name.textContent = names[currency];
    if (fxNote) fxNote.textContent = notes[currency];
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => setCurrency(button.dataset.currency));
  });

  let timeZone = "";
  try {
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch (error) {
    timeZone = "";
  }
  setCurrency(timeZone === "Africa/Accra" ? "ghs" : "usd");
})();
