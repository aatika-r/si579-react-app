// DOM elements
const message = document.querySelector("#message");
const motivateBtn = document.querySelector("#motivateBtn");
const addBtn = document.querySelector("#addBtn");
const userInput = document.querySelector("#userInput");

// "State" (array)
let motivations = [
  "You are doing better than you think.",
  "One assignment at a time.",
  "Progress > perfection.",
  "Future you will be grateful.",
  "You got this, Aatika!"
];

// Generate random message
motivateBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * motivations.length);
  message.textContent = motivations[randomIndex];
});

// Add new message
addBtn.addEventListener("click", () => {
  const newMessage = userInput.value.trim();

  if (newMessage.length > 0) {
    motivations.push(newMessage);
    userInput.value = "";
    message.textContent = "Added! Click motivate to see it 💅";
  } else {
    message.textContent = "Please type something first!";
  }
});