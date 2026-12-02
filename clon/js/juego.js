const gamePinEl = document.getElementById("game-pin");
const questionCounterEl = document.getElementById("question-counter");
const timerValueEl = document.getElementById("timer-value");
const scoreValueEl = document.getElementById("score-value");
const gameQuizTitleEl = document.getElementById("game-quiz-title");
const questionPromptEl = document.getElementById("question-prompt");
const optionsGridEl = document.getElementById("options-grid");
const feedbackBarEl = document.getElementById("feedback-bar");
const feedbackTextEl = document.getElementById("feedback-text");
const nextQuestionBtn = document.getElementById("next-question-btn");
const gameStageEl = document.getElementById("game-stage");
const summaryCardEl = document.getElementById("summary-card");
const finalScoreEl = document.getElementById("final-score");
const finalStatsEl = document.getElementById("final-stats");
const replayBtn = document.getElementById("replay-btn");

const OPTION_META = [
  { symbol: "▲", cssClass: "opt-btn-a" },
  { symbol: "◆", cssClass: "opt-btn-b" },
  { symbol: "●", cssClass: "opt-btn-c" },
  { symbol: "■", cssClass: "opt-btn-d" }
];

const quiz = getSelectedQuiz();
const session = getOrCreateSession();
const maxTime = Number(session.timePerQuestion) || 15;

let currentIndex = 0;
let score = 0;
let correctCount = 0;
let timeLeft = maxTime;
let timerId = null;
let answered = false;

gamePinEl.textContent = session.pin;
gameQuizTitleEl.textContent = quiz.title;

function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

function updateHud() {
  questionCounterEl.textContent = `Pregunta ${currentIndex + 1} de ${quiz.questions.length}`;
  timerValueEl.textContent = String(timeLeft);
  scoreValueEl.textContent = String(score);
}

function finishQuestion(selectedIndex, isTimeout = false) {
  if (answered) return;
  answered = true;
  stopTimer();

  const currentQuestion = quiz.questions[currentIndex];
  const optionButtons = optionsGridEl.querySelectorAll(".option-btn");

  optionButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === currentQuestion.correctIndex) {
      btn.classList.add("is-correct");
    } else if (idx === selectedIndex) {
      btn.classList.add("is-wrong");
    } else {
      btn.classList.add("is-dimmed");
    }
  });

  if (isTimeout) {
    feedbackTextEl.textContent = "Se acabó el tiempo · 0 puntos en esta ronda.";
  } else if (selectedIndex === currentQuestion.correctIndex) {
    const speedBonus = Math.round((timeLeft / maxTime) * 500);
    const earned = 500 + speedBonus;
    score += earned;
    correctCount += 1;
    scoreValueEl.textContent = String(score);
    feedbackTextEl.textContent = `¡Correcto! Ganaste +${earned} puntos.`;
  } else {
    feedbackTextEl.textContent = `Respuesta incorrecta · La opción correcta era: ${currentQuestion.options[currentQuestion.correctIndex]}`;
  }

  nextQuestionBtn.textContent =
    currentIndex + 1 < quiz.questions.length ? "Siguiente pregunta" : "Ver resumen";
  feedbackBarEl.hidden = false;
}

function startTimer() {
  stopTimer();
  timeLeft = maxTime;
  timerValueEl.textContent = String(timeLeft);

  timerId = setInterval(() => {
    timeLeft -= 1;
    timerValueEl.textContent = String(timeLeft);

    if (timeLeft <= 0) {
      finishQuestion(null, true);
    }
  }, 1000);
}

function renderQuestion() {
  answered = false;
  feedbackBarEl.hidden = true;

  const currentQuestion = quiz.questions[currentIndex];
  updateHud();
  questionPromptEl.textContent = currentQuestion.prompt;

  optionsGridEl.innerHTML = currentQuestion.options
    .map((optionText, idx) => {
      const meta = OPTION_META[idx] || { symbol: "●", cssClass: "opt-btn-a" };
      return `
        <button type="button" class="option-btn ${meta.cssClass}" data-option-index="${idx}">
          <span class="option-symbol" aria-hidden="true">${meta.symbol}</span>
          <span>${optionText}</span>
        </button>
      `;
    })
    .join("");

  startTimer();
}

function showSummary() {
  stopTimer();
  gameStageEl.hidden = true;
  summaryCardEl.hidden = false;
  finalScoreEl.textContent = String(score);
  finalStatsEl.textContent = `Acertaste ${correctCount} de ${quiz.questions.length} preguntas en la sala PIN ${session.pin}.`;
}

optionsGridEl.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-option-index]");
  if (!btn || answered) return;
  finishQuestion(Number(btn.dataset.optionIndex), false);
});

nextQuestionBtn.addEventListener("click", () => {
  if (currentIndex + 1 < quiz.questions.length) {
    currentIndex += 1;
    renderQuestion();
  } else {
    showSummary();
  }
});

replayBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  correctCount = 0;
  summaryCardEl.hidden = true;
  gameStageEl.hidden = false;
  renderQuestion();
});

renderQuestion();