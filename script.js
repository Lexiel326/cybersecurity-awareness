function showPage(pageId) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.style.display = 'none');

  document.getElementById(pageId).style.display = 'block';
}

// Show Home by default
showPage('home');


/* ================= QUIZ LOGIC ================= */

const quizData = [
  {
    question: "What is phishing?",
    answers: [
      "A fake email designed to steal information",
      "A firewall configuration",
      "An antivirus program"
    ],
    correct: 0
  },
  {
    question: "What makes a password strong?",
    answers: [
      "Your birthday",
      "123456",
      "12+ characters with symbols and numbers"
    ],
    correct: 2
  },
  {
    question: "Before clicking a link you should:",
    answers: [
      "Hover to preview the URL",
      "Click immediately",
      "Forward it to friends"
    ],
    correct: 0
  }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const questionEl = document.getElementById("question");
  const answerButtons = document.querySelectorAll(".answers button");

  questionEl.textContent = quizData[currentQuestion].question;

  answerButtons.forEach((btn, index) => {
    btn.textContent = quizData[currentQuestion].answers[index];
    btn.disabled = false;
  });

  document.getElementById("feedback").textContent = "";
  document.getElementById("nextBtn").style.display = "none";
}

function selectAnswer(index) {
  const correctIndex = quizData[currentQuestion].correct;
  const feedback = document.getElementById("feedback");
  const answerButtons = document.querySelectorAll(".answers button");

  answerButtons.forEach(btn => btn.disabled = true);

  if (index === correctIndex) {
    feedback.textContent = "✅ Correct!";
    score++;
  } else {
    feedback.textContent = "❌ Incorrect.";
  }

  document.getElementById("nextBtn").style.display = "block";
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    document.querySelector(".quiz-box").innerHTML =
      `<h3>Quiz Complete!</h3>
       <p>Your Score: ${score} / ${quizData.length}</p>`;
  }
}

loadQuestion();
document.querySelectorAll("nav button").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});
document.addEventListener("DOMContentLoaded", () => {
  // Navigation buttons
  document.querySelectorAll("nav button").forEach(button => {
    button.addEventListener("click", () => {
      showPage(button.dataset.page);
    });
  });

  // Default page
  showPage('home');

  // Load quiz
  loadQuestion();
});