// const buttons = document.querySelectorAll(".btn");
// const result = document.getElementById("result");

// buttons.forEach((button) => {
//   button.addEventListener("click", () => {
//     const value = button.value;

//     if (button.id === "clear") {
//       result.value = "";
//     } else if (button.id === "del") {
//       result.value = result.value.slice(0, -1);
//     } else if (button.id === "equal") {
//       try {
//         result.value = eval(result.value.replace("÷", "/").replace("×", "*"));
//       } catch {
//         result.value = "Error";
//       }
//     } else {
//       result.value += value;
//     }
//   });
// });

// // Keyboard support
// document.addEventListener("keydown", (e) => {
//   if ((e.key >= 0 && e.key <= 9) || "+-*/().".includes(e.key)) {
//     result.value += e.key;
//   } else if (e.key === "Backspace") {
//     result.value = result.value.slice(0, -1);
//   } else if (e.key === "Enter") {
//     try {
//       result.value = eval(result.value);
//     } catch {
//       result.value = "Error";
//     }
//   } else if (e.key === "Escape") {
//     result.value = "";
//   }
// });





// const buttons = document.querySelectorAll(".btn");
// const result = document.getElementById("result");
// const historyList = document.getElementById("history-list");

// let memory = 0;

// // Button click logic
// buttons.forEach((button) => {
//   button.addEventListener("click", () => {
//     const value = button.value;

//     if (button.id === "clear") {
//       result.value = "";
//     } else if (button.id === "del") {
//       result.value = result.value.slice(0, -1);
//     } else if (button.id === "equal") {
//       try {
//         const expression = result.value.replace(/÷/g, "/").replace(/×/g, "*");
//         const evalResult = eval(expression);
//         addToHistory(result.value + " = " + evalResult);
//         result.value = evalResult;
//       } catch {
//         result.value = "Error";
//       }
//     } else {
//       result.value += value;
//     }
//   });
// });

// // Keyboard input
// document.addEventListener("keydown", (e) => {
//   if ((e.key >= 0 && e.key <= 9) || "+-*/().%".includes(e.key)) {
//     result.value += e.key;
//   } else if (e.key === "Backspace") {
//     result.value = result.value.slice(0, -1);
//   } else if (e.key === "Enter") {
//     try {
//       const evalResult = eval(result.value);
//       addToHistory(result.value + " = " + evalResult);
//       result.value = evalResult;
//     } catch {
//       result.value = "Error";
//     }
//   } else if (e.key === "Escape") {
//     result.value = "";
//   }
// });

// // Memory functions
// document.getElementById("mc").addEventListener("click", () => (memory = 0));
// document.getElementById("mr").addEventListener("click", () => (result.value += memory));
// document.getElementById("mplus").addEventListener("click", () => (memory += Number(result.value || 0)));
// document.getElementById("mminus").addEventListener("click", () => (memory -= Number(result.value || 0)));

// // History
// function addToHistory(entry) {
//   const li = document.createElement("li");
//   li.textContent = entry;
//   historyList.prepend(li);
//   if (historyList.children.length > 10) {
//     historyList.removeChild(historyList.lastChild);
//   }
// }

// // Theme toggle
// document.getElementById("theme-toggle").addEventListener("click", () => {
//   document.body.classList.toggle("dark");
//   const icon = document.getElementById("theme-toggle");
//   icon.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
// });


// // HISTORY PANEL TOGGLE
// const historyToggle = document.getElementById("history-toggle");
// const historyPanel = document.querySelector(".history");

// historyToggle.addEventListener("click", () => {
//   historyPanel.classList.toggle("active");
// });





// const display = document.getElementById("display");
// const buttons = document.querySelectorAll(".btn");
// const clearBtn = document.getElementById("clear");
// const delBtn = document.getElementById("del");
// const equalBtn = document.querySelector(".equal");
// const historyList = document.getElementById("history-list");
// const themeToggle = document.getElementById("theme-toggle");
// const historyToggle = document.getElementById("history-toggle");
// const historyPanel = document.querySelector(".history");

// // Memory operations
// let memory = 0;

// // Basic input handling
// buttons.forEach(btn => {
//   btn.addEventListener("click", () => {
//     if (btn.innerText === "=") return;
//     display.value += btn.innerText;
//   });
// });

// // Clear and delete buttons
// clearBtn.addEventListener("click", () => (display.value = ""));
// delBtn.addEventListener("click", () => (display.value = display.value.slice(0, -1)));

// // Evaluate expression
// equalBtn.addEventListener("click", () => {
//   try {
//     const result = eval(display.value);
//     if (result !== undefined) {
//       addToHistory(`${display.value} = ${result}`);
//       display.value = result;
//     }
//   } catch {
//     display.value = "Error";
//   }
// });

// // Memory functions
// document.getElementById("mc").onclick = () => (memory = 0);
// document.getElementById("mr").onclick = () => (display.value += memory);
// document.getElementById("mplus").onclick = () => (memory += parseFloat(display.value) || 0);
// document.getElementById("mminus").onclick = () => (memory -= parseFloat(display.value) || 0);

// // Add to history
// function addToHistory(entry) {
//   const li = document.createElement("li");
//   li.textContent = entry;
//   historyList.prepend(li);
// }

// // Theme toggle
// themeToggle.addEventListener("click", () => {
//   document.body.classList.toggle("dark");
//   themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
// });

// // History toggle
// historyToggle.addEventListener("click", () => {
//   historyPanel.classList.toggle("active");
// });




let display = document.getElementById("display");
let historyPanel = document.getElementById("historyPanel");
let historyList = document.getElementById("historyList");
let themeBtn = document.getElementById("toggleTheme");

function appendChar(char) {
  display.value += char;
}

function clearDisplay() {
  display.value = "";
}

function deleteChar() {
  display.value = display.value.slice(0, -1);
}

function calculateResult() {
  try {
    let result = eval(display.value);
    addToHistory(`${display.value} = ${result}`);
    display.value = result;
  } catch (error) {
    display.value = "Error";
  }
}

function addToHistory(entry) {
  let li = document.createElement("li");
  li.textContent = entry;
  historyList.prepend(li);
}

document.getElementById("toggleHistory").addEventListener("click", () => {
  historyPanel.classList.toggle("active");
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  if (document.body.classList.contains("light")) {
    themeBtn.textContent = "🌞";
  } else {
    themeBtn.textContent = "🌙";
  }
});
