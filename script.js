// 1. Get the parts of the page we need
const messages = document.getElementById("messages");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

// 2. Keywords and the reply for each one
const replies = [
  { words: ["hello", "hi", "hey"], answer: "Hello! Ask me about study tips, exams, or coding." },
  { words: ["study", "learn"], answer: "Study in 25 minute sessions, then take a 5 minute break." },
  { words: ["exam", "exams", "test"], answer: "Revise a little every day and practice old question papers." },
  { words: ["html"], answer: "HTML builds the structure of a web page." },
  { words: ["css"], answer: "CSS makes the page look good: colors, spacing, and layout." },
  { words: ["javascript", "js"], answer: "JavaScript makes the page interactive." },
  { words: ["bye", "thanks"], answer: "You're welcome! Keep learning." }
];

// 3. Show a message on the screen
function addMessage(text, who) {
  const div = document.createElement("div");
  div.className = "msg " + who;
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

// 4. Find the right reply
function getReply(text) {
  const cleaned = text.toLowerCase().replace(/[^a-z ]/g, "");
  const typedWords = cleaned.split(" ");

  for (let i = 0; i < replies.length; i++) {
    for (let j = 0; j < replies[i].words.length; j++) {
      if (typedWords.includes(replies[i].words[j])) {
        return replies[i].answer;
      }
    }
  }
  return "Sorry, I don't understand yet. Try asking about study, exam, HTML, CSS or JavaScript.";
}

// 5. What happens when the user sends a message
function sendMessage() {
  const text = userInput.value.trim();
  if (text === "") return;
  addMessage(text, "user");
  addMessage(getReply(text), "bot");
  userInput.value = "";
}

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") sendMessage();
});

// 6. First message from the bot
addMessage("Hi! I'm Study Helper Bot. Ask me something.", "bot");