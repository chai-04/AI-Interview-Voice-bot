let availableVoices = [];

function loadVoices() {
  availableVoices = speechSynthesis.getVoices();
}

// Load voices when they become available
speechSynthesis.onvoiceschanged = loadVoices;

// Initial attempt (for Firefox / some browsers)
loadVoices();

const micBtn = document.getElementById("micBtn");
const stopBtn = document.getElementById("stopBtn");
const userTextEl = document.getElementById("userText");
const botTextEl = document.getElementById("botText");
const historyContainer = document.getElementById("historyContainer");

let currentQuestion = "";
let currentAnswer = "";



// Speech recognition
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();
recognition.lang = "en-US";
recognition.interimResults = false;

// Speech synthesis
const synth = window.speechSynthesis;

micBtn.addEventListener("click", () => {
  userTextEl.innerText = "";
  botTextEl.innerText = "";
  synth.cancel(); // stop any previous speech
  recognition.start();
});
stopBtn.addEventListener("click", () => {
  synth.cancel(); // stops speech immediately
});


async function askQuestion(questionText) {
  // Move previous Q&A to history
  if (currentQuestion && currentAnswer) {
    addToHistory(currentQuestion, currentAnswer);
  }

  currentQuestion = questionText;
  currentAnswer = "";

  userTextEl.innerText = questionText;
  botTextEl.innerText = "Thinking...";
  synth.cancel();

  const response = await fetch("/ask", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ question: questionText })
  });

  const data = await response.json();

  currentAnswer = data.answer;
  botTextEl.innerText = data.answer;
  speak(data.answer);
}

recognition.onresult = (event) => {
  const transcript = event.results[0][0].transcript;
  askQuestion(transcript);
};


// Function to speak text
function speak(text) {
  if (!text) return;

  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);

  // Let browser choose best available voice
  utterance.rate = 0.95;   // natural
  utterance.pitch = 1;     // neutral
  utterance.volume = 1;

  speechSynthesis.speak(utterance);
}


function addToHistory(question, answer) {
  if (!question || !answer) return;

  const item = document.createElement("div");
  item.className = "history-item";

  item.innerHTML = `
    <div class="history-question">Q: ${question}</div>
    <div class="history-answer">A: ${answer}</div>
  `;

  // Add to TOP of history
  historyContainer.prepend(item);
}








