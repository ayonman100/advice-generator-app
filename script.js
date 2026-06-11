const adviceNumber = document.getElementById("advice-number");
const adviceContent = document.getElementById("advice-content");
const diceBtn = document.getElementById("dice-btn");

async function getAdvice() {
  try {
    const response = await fetch("https://api.adviceslip.com/advice");

    const data = await response.json();

    adviceNumber.textContent = data.slip.id;
    adviceContent.textContent = data.slip.advice;
  } catch (error) {
    adviceContent.textContent =
      "Unable to load advice. Please try again.";
  }
}

diceBtn.addEventListener("click", getAdvice);

// Load advice when page opens
getAdvice();