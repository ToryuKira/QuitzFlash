const selectedQuizTitle = document.getElementById("selected-quiz-title");
const pinDisplay = document.getElementById("pin-display");
const copyPinBtn = document.getElementById("copy-pin-btn");
const newPinBtn = document.getElementById("new-pin-btn");
const copyFeedback = document.getElementById("copy-feedback");
const timeSelect = document.getElementById("time-select");
const addPlayerForm = document.getElementById("add-player-form");
const playerNameInput = document.getElementById("player-name-input");
const playersList = document.getElementById("players-list");
const playerCount = document.getElementById("player-count");
const startGameBtn = document.getElementById("start-game-btn");

const quiz = getSelectedQuiz();
const session = getOrCreateSession();

function renderLobby() {
  selectedQuizTitle.textContent = `${quiz.title} (${quiz.questions.length} preguntas)`;
  pinDisplay.textContent = session.pin;
  timeSelect.value = String(session.timePerQuestion || 15);

  playerCount.textContent = `${session.players.length} ${session.players.length === 1 ? "jugador" : "jugadores"
    }`;

  playersList.innerHTML = session.players
    .map(
      (name, index) => `
      <li class="player-item">
        <span>${name}</span>
        <button type="button" class="remove-player-btn" data-index="${index}" aria-label="Quitar a ${name}">
          ✕
        </button>
      </li>
    `
    )
    .join("");
}

copyPinBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(session.pin);
    copyFeedback.textContent = `PIN ${session.pin} copiado al portapapeles.`;
  } catch {
    copyFeedback.textContent = `Tu PIN actual es ${session.pin}.`;
  }
});

newPinBtn.addEventListener("click", () => {
  session.pin = String(Math.floor(100000 + Math.random() * 900000));
  saveSession(session);
  copyFeedback.textContent = "Se generó un nuevo PIN de sala.";
  renderLobby();
});

timeSelect.addEventListener("change", (event) => {
  session.timePerQuestion = Number(event.target.value);
  saveSession(session);
});

addPlayerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const cleanName = playerNameInput.value.trim();
  if (!cleanName) return;

  session.players.push(cleanName);
  saveSession(session);
  playerNameInput.value = "";
  renderLobby();
});

playersList.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-index]");
  if (!btn) return;

  const idx = Number(btn.dataset.index);
  if (session.players.length <= 1) {
    copyFeedback.textContent = "Debe quedar al menos 1 jugador en la sala.";
    return;
  }

  session.players.splice(idx, 1);
  saveSession(session);
  renderLobby();
});

startGameBtn.addEventListener("click", () => {
  saveSession(session);
});

renderLobby();