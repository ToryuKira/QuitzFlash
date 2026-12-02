const QUIZZES = [
  {
    id: "web-dev",
    title: "Fundamentos de Desarrollo Web",
    category: "Tecnología",
    difficulty: "Fácil",
    description: "Pon a prueba tus bases de HTML semántico, CSS moderno y JavaScript en el navegador.",
    questions: [
      {
        prompt: "¿Qué etiqueta HTML5 representa el contenido principal único de un documento?",
        options: ["<section>", "<main>", "<article>", "<header>"],
        correctIndex: 1
      },
      {
        prompt: "¿Qué propiedad CSS permite crear una cuadrícula bidimensional de filas y columnas?",
        options: ["display: flex", "display: block", "display: grid", "position: sticky"],
        correctIndex: 2
      },
      {
        prompt: "¿Qué método convierte un objeto JavaScript en una cadena JSON?",
        options: ["JSON.parse()", "JSON.stringify()", "Object.toJSON()", "JSON.encode()"],
        correctIndex: 1
      }
    ]
  },
  {
    id: "ciencia-express",
    title: "Ciencia y Espacio en 60 Segundos",
    category: "Ciencia",
    difficulty: "Media",
    description: "Preguntas rápidas sobre astronomía, física cotidiana y curiosidades del sistema solar.",
    questions: [
      {
        prompt: "¿Cuál es el planeta más grande del sistema solar?",
        options: ["Saturno", "Neptuno", "Júpiter", "Urano"],
        correctIndex: 2
      },
      {
        prompt: "¿Qué partícula subatómica tiene carga eléctrica negativa?",
        options: ["Protón", "Neutrón", "Electrón", "Positrón"],
        correctIndex: 2
      },
      {
        prompt: "¿A qué velocidad aproximada viaja la luz en el vacío?",
        options: ["300.000 km/s", "150.000 km/s", "30.000 km/s", "3.000 km/s"],
        correctIndex: 0
      }
    ]
  },
  {
    id: "cultura-general",
    title: "Reto Relámpago de Cultura General",
    category: "Cultura",
    difficulty: "Fácil",
    description: "Geografía, historia y arte para calentar motores en cualquier reunión o clase.",
    questions: [
      {
        prompt: "¿En qué continente se encuentra la cordillera de los Andes?",
        options: ["Europa", "América del Sur", "Asia", "Oceanía"],
        correctIndex: 1
      },
      {
        prompt: "¿Quién pintó 'La noche estrellada' en 1889?",
        options: ["Claude Monet", "Pablo Picasso", "Vincent van Gogh", "Salvador Dalí"],
        correctIndex: 2
      },
      {
        prompt: "¿Cuál es el océano más extenso de la Tierra?",
        options: ["Océano Atlántico", "Océano Índico", "Océano Ártico", "Océano Pacífico"],
        correctIndex: 3
      }
    ]
  },
  {
    id: "logica-mate",
    title: "Lógica y Cálculo Mental",
    category: "Lógica",
    difficulty: "Reto",
    description: "Secuencias numéricas y acertijos rápidos para entrenar la agilidad mental.",
    questions: [
      {
        prompt: "¿Qué número sigue en la secuencia: 2, 6, 12, 20, ...?",
        options: ["28", "30", "32", "24"],
        correctIndex: 1
      },
      {
        prompt: "Si un reto tiene 4 preguntas de 250 puntos cada una, ¿cuál es el puntaje máximo?",
        options: ["800", "1.000", "1.200", "750"],
        correctIndex: 1
      },
      {
        prompt: "¿Cuánto es el 15% de 200?",
        options: ["25", "35", "30", "20"],
        correctIndex: 2
      }
    ]
  }
];

function saveSelectedQuiz(quizId) {
  localStorage.setItem("quitzflash_selected_quiz", quizId);
}

function getSelectedQuiz() {
  const savedId = localStorage.getItem("quitzflash_selected_quiz");
  return QUIZZES.find((q) => q.id === savedId) || QUIZZES[0];
}

//Leer el estado de Lobby

function getOrCreateSession() {
  const saved = localStorage.getItem("quitzflash_session");
  if (saved) {
    return JSON.parse(saved);
  }

  const newSession = {
    pin: String(Math.floor(100000 + Math.random() * 900000)),
    timePerQuestion: 15,
    players: ["Sofía ⚡", "Mateo", "Valentina"]
  };
  localStorage.setItem("quitzflash_session", JSON.stringify(newSession));
  return newSession;
}

function saveSession(session) {
  localStorage.setItem("quitzflash_session", JSON.stringify(session));
}