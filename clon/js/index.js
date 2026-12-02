const quizGrid = document.getElementById("quiz-grid");
const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll(".filter-btn");
const quickStartBtn = document.getElementById("quick-start-btn");

let currentCategory = "Todas";
let currentSearch = "";

function renderQuizzes() {
  const filtered = QUIZZES.filter((quiz) => {
    const matchesCategory =
      currentCategory === "Todas" || quiz.category === currentCategory;
    const text = `${quiz.title} ${quiz.description} ${quiz.category}`.toLowerCase();
    const matchesSearch = text.includes(currentSearch.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    quizGrid.innerHTML = `
      <div class="empty-state">
        No encontramos trivias con ese filtro. Prueba otra palabra clave o selecciona "Todas".
      </div>
    `;
    return;
  }

  quizGrid.innerHTML = filtered
    .map(
      (quiz) => `
      <article class="quiz-card">
        <div>
          <div class="card-meta">
            <span class="tag-category">${quiz.category}</span>
            <span class="tag-count">${quiz.questions.length} preguntas · ${quiz.difficulty}</span>
          </div>
          <h3>${quiz.title}</h3>
          <p>${quiz.description}</p>
        </div>
        <button type="button" class="btn btn-purple" data-quiz-id="${quiz.id}">
          Preparar sala
        </button>
      </article>
    `
    )
    .join("");
}

quizGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-quiz-id]");
  if (!button) return;

  saveSelectedQuiz(button.dataset.quizId);
  window.location.href = "lobby.html";
});

quickStartBtn.addEventListener("click", () => {
  saveSelectedQuiz(QUIZZES[0].id);
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    renderQuizzes();
  });
});

searchInput.addEventListener("input", (event) => {
  currentSearch = event.target.value;
  renderQuizzes();
});

renderQuizzes();