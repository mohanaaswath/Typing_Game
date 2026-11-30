const main = document.querySelector(".main");
const typeArea = document.querySelector(".typingArea");
const btn = document.querySelector(".btn");
const timerValue = document.querySelector(".timerValue");

const CHALLENGE_SECONDS = 90;
let countdownId = null;
let timeLeft = CHALLENGE_SECONDS;

const sentenceTemplates = [
  ["A", "day", "in", "the", "life", "of", "a", "programmer"],
  ["What", "makes", "JavaScript", "interesting", "to", "learn?"],
  ["React", "helps", "developers", "build", "interactive", "interfaces."],
  ["Which", "programming", "language", "do", "you", "like", "the", "most?"],
  ["Why", "do", "you", "want", "to", "become", "a", "programmer?"],
  ["What", "is", "Golang", "and", "why", "do", "you", "want", "to", "learn", "it?"],
];

const subjects = [
  "A patient programmer",
  "A curious developer",
  "A creative designer",
  "A dedicated learner",
];

const actions = [
  "builds useful applications",
  "practices coding every day",
  "learns new technologies",
  "creates elegant solutions",
];

const endings = [
  "with focus and imagination.",
  "while solving interesting problems.",
  "to improve every small skill.",
  "and shares knowledge with others.",
];

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function generateSentence() {
  if (Math.random() > 0.55) {
    return randomItem(sentenceTemplates).join(" ");
  }

  return `${randomItem(subjects)} ${randomItem(actions)} ${randomItem(endings)}`;
}

const game = {
  start: 0,
  end: 0,
  user: "",
  arrText: "",
};

btn.addEventListener("click", () => {
  if (btn.textContent === "Start") {
    play();
    typeArea.value = "";
    typeArea.disabled = false;
    typeArea.focus();
  } else if (btn.textContent === "Done") {
    typeArea.disabled = true;
    clearCountdown();
    main.style.borderColor = "white";
    end();
  }
});

function play() {
  clearCountdown();
  const generatedText = generateSentence();
  main.textContent = generatedText;
  game.arrText = generatedText;
  main.style.borderColor = "#c8c8c8";
  btn.textContent = "Done";
  const duration = new Date();
  game.start = duration.getTime(); // unix timestamp
  startCountdown();
}

function startCountdown() {
  timeLeft = CHALLENGE_SECONDS;
  timerValue.textContent = timeLeft;

  countdownId = window.setInterval(() => {
    timeLeft -= 1;
    timerValue.textContent = timeLeft;

    if (timeLeft <= 0) {
      play();
      typeArea.value = "";
      typeArea.disabled = false;
      typeArea.focus();
    }
  }, 1000);
}

function clearCountdown() {
  if (countdownId !== null) {
    window.clearInterval(countdownId);
    countdownId = null;
  }
}

function end() {
  timerValue.textContent = CHALLENGE_SECONDS;
  const duration = new Date();
  game.end = duration.getTime();
  const totalTime = (game.end - game.start) / 1000;
  game.user = typeArea.value;
  const correct = results();
  main.style.borderColor = "white";
  main.innerHTML = `Time: ${totalTime} Score: ${correct.score} out of ${correct.total}`;
  btn.textContent = "Start";
}

function results() {
  let valueOne = game.arrText.split(" ");
  let valueTwo = game.user.split(" ");
  let score = 0;
  valueOne.forEach((word, idx) => {
    if (word === valueTwo[idx]) {
      score++;
    }
  });

  return { score, total: valueOne.length };
}