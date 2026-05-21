"use strict";

const display = document.getElementById("display");
const historyBox = document.getElementById("history");

const MAX_INPUT_LENGTH = 40;

/* =========================
   HISTORY
========================= */
function addToHistory(expression, result) {
  if (!historyBox) return;

  const item = document.createElement("div");
  item.className = "history-item";
  item.textContent = `${expression} = ${result}`;

  historyBox.prepend(item);
}

/* =========================
   INPUT
========================= */
function appendValue(value) {
  if (display.value.length >= MAX_INPUT_LENGTH) return;

  // prevent double operators
  const last = display.value.slice(-1);
  if ("+-*/".includes(last) && "+-*/".includes(value)) return;

  display.value += value;
}

/* =========================
   DELETE / CLEAR
========================= */
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function clearDisplay() {
  display.value = "";
}

/* =========================
   DEG → RAD
========================= */
function degToRad(x) {
  return x * Math.PI / 180;
}

/* =========================
   CALCULATE (FIXED SCIENTIFIC)
========================= */
function calculate() {
  try {
    let expression = display.value;

    if (!expression) return;

    // FIX SCIENTIFIC FUNCTIONS (supports sin(3+6))
    expression = expression.replace(/sin\(([^)]+)\)/g,
      (_, inner) => `Math.sin(degToRad(${inner}))`
    );

    expression = expression.replace(/cos\(([^)]+)\)/g,
      (_, inner) => `Math.cos(degToRad(${inner}))`
    );

    expression = expression.replace(/tan\(([^)]+)\)/g,
      (_, inner) => `Math.tan(degToRad(${inner}))`
    );

    const result = Function(`
      "use strict";
      const degToRad = (x) => x * Math.PI / 180;
      return (${expression});
    `)();

    if (!isFinite(result)) throw new Error("Math error");

    display.value = result;

    addToHistory(expression, result);

  } catch (e) {
    display.value = "Error";
    setTimeout(clearDisplay, 1000);
  }
}

/* =========================
   KEYBOARD
========================= */
document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (/[0-9+\-*/().]/.test(key)) appendValue(key);
  else if (key === "Enter") calculate();
  else if (key === "Backspace") deleteLast();
  else if (key.toLowerCase() === "c") clearDisplay();
});if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}