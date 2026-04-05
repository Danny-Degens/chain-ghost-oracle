const feedPrice = document.getElementById("feedPrice");
const pulseState = document.getElementById("pulseState");
const entropy = document.getElementById("entropy");
const tickerValue = document.getElementById("tickerValue");
const resultText = document.getElementById("resultText");
const pulseBtn = document.getElementById("pulseBtn");
const choices = Array.from(document.querySelectorAll(".choice"));

let selectedChoice = "wick";

function formatPrice(value) {
  return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function randomPulse() {
  const states = ["wick", "chop", "trend"];
  const picked = states[Math.floor(Math.random() * states.length)];
  const base = 2438 + (Math.random() * 40 - 20);
  const move = picked === "wick" ? Math.random() * 18 - 9 : picked === "chop" ? Math.random() * 10 - 5 : Math.random() * 30 + 6;
  const price = base + move;

  feedPrice.textContent = formatPrice(price);
  tickerValue.textContent = formatPrice(price + (Math.random() * 6 - 3));
  pulseState.textContent = picked;
  entropy.textContent = `${Math.floor(35 + Math.random() * 55)}%`;

  const outcome = selectedChoice === picked ? "matched the ghost" : "missed the pulse";
  resultText.textContent = `The feed flashed ${picked}. Your read ${outcome}.`;
}

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    selectedChoice = choice.dataset.choice;
    choices.forEach((item) => item.classList.toggle("active", item === choice));
    resultText.textContent = `Position set to ${selectedChoice}. Await the next pulse.`;
  });
});

pulseBtn.addEventListener("click", randomPulse);

randomPulse();
