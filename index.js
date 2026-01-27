let questionEl = document.getElementById("question");
let optionsEl = document.getElementById("options");
let nextBtn = document.getElementById("nextBtn");
let timerEl = document.getElementById("timer");
let progress = document.getElementById("progress");

let index = 0;// index
let result = 0;
let timeLeft = 20;
let timer;
let questions = [];

fetch(
  "https://raw.githubusercontent.com/oggunagavardhan/quizjapi/main/questions.json"
)
  .then((res) => res.json())
  .then((data) => {
    questions = data;
    showQuestion();
  });

function showQuestion() {
  clearInterval(timer);
  timeLeft = 20;
  timerEl.innerText = timeLeft;
  nextBtn.disabled = true;
  optionsEl.innerHTML = "";

  let q = questions[index];
  let answered = false;

  questionEl.innerText = q.question;
  progress.innerHTML = `${index + 1}/30`;

  q.options.forEach((opt) => {
    let label = document.createElement("label");
    let input = document.createElement("input");
    let span = document.createElement("span");

    input.type = "radio";
    input.name = "q";
    input.value = opt;
    span.innerText = opt;

    input.addEventListener("change", () => {
      if (!answered) {
        if (input.value === q.crtans) result++;
        answered = true;
        nextBtn.disabled = false;
      }
    });

    label.append(input, span);
    optionsEl.append(label);
  });

  startTimer();
}

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timerEl.innerText = timeLeft;

    if (timeLeft === 0) {
      index++;
      if (index < questions.length) {
        showQuestion();
        startTimer();
      } 
      clearInterval(timer);
      nextBtn.disabled = false;
    }
  }, 1000);
}

nextBtn.addEventListener("click", () => {
  index++;
  if (index < questions.length) {
    showQuestion();
    if(index == questions.length-1){
    nextBtn.innerHTML="Complete";
  }
  } else {
    document.querySelector(
      ".app"
    ).innerHTML = `<h2>Final Score</h2><h1>${result} / ${questions.length}</h1>`;
  }
});
