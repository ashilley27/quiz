const quizData = [
  {
    question: "Qual é o maior planeta do sistema solar?",
    options: ["Terra", "Júpiter", "Marte", "Saturno"],
    answer: 1
  },
  {
    question: "Quem pintou a Mona Lisa?",
    options: ["Van Gogh", "Leonardo da Vinci", "Picasso", "Michelangelo"],
    answer: 1
  },
  {
    question: "Qual é o elemento químico representado por 'O'?",
    options: ["Ouro", "Oxigênio", "Prata", "Cobre"],
    answer: 1
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");

function loadQuestion() {
  const q = quizData[currentQuestion];
  questionEl.textContent = `👨‍🏫 Professor Curioso pergunta: ${q.question}`;
  optionsEl.innerHTML = "";
  q.options.forEach((option, index) => {
    const li = document.createElement("li");
    li.textContent = option;
    li.onclick = () => checkAnswer(index);
    optionsEl.appendChild(li);
  });
}

function checkAnswer(selected) {
  const correct = quizData[currentQuestion].answer;
  if (selected === correct) {
    score++;
    alert("🎉 Acertou! Professor Curioso está impressionado!");
  } else {
    alert("😅 Errou! Mas o Professor Curioso acredita em você!");
  }
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  questionEl.style.display = "none";
  optionsEl.style.display = "none";
  nextBtn.style.display = "none";
  resultEl.textContent = `Você acertou ${score} de ${quizData.length} perguntas! 👏`;
}

nextBtn.onclick = loadQuestion;
loadQuestion();
