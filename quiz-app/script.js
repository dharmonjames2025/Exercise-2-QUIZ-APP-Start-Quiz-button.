const home = document.getElementById("home");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

const startBtn = document.getElementById("startBtn");
const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const scoreText = document.getElementById("scoreText");
const highScoreText = document.getElementById("highScoreText");

let currentQuestion = 0;
let userAnswers = [];

// START QUIZ
startBtn.onclick = () => {
  home.classList.add("hide");
  quiz.classList.remove("hide");
  showQuestion();
};

// SHOW QUESTION
function showQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  choicesEl.innerHTML = "";

  q.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice;

    if (userAnswers[currentQuestion] === choice) {
      btn.style.background = "lightgreen";
    }

    btn.onclick = () => {
      userAnswers[currentQuestion] = choice;
      showQuestion();
    };

    choicesEl.appendChild(btn);
  });
}

// NEXT
nextBtn.onclick = () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    showResult();
  }
};

// PREVIOUS
prevBtn.onclick = () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    showQuestion();
  }
};

// RESULT
function showResult() {
  quiz.classList.add("hide");
  result.classList.remove("hide");

  let score = 0;

  questions.forEach((q, i) => {
    if (userAnswers[i] === q.answer) score++;
  });

  scoreText.textContent = "Your Score: " + score;

  let highScore = localStorage.getItem("highScore") || 0;

  if (score > highScore) {
    localStorage.setItem("highScore", score);
    highScore = score;
  }

  highScoreText.textContent = "Highest Score: " + highScore;
}