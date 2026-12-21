const $ = id => document.getElementById(id);
const LABELS = ["전혀 그렇지 않다", "그렇지 않은 편이다", "보통이다", "그런 편이다", "매우 그렇다"];

let current = 0;
let answers = Array(QUESTIONS.length).fill(null);
let chart = null;

function show(page) {
  document.querySelectorAll(".page").forEach(el => el.classList.toggle("active", el.id === page));
  window.scrollTo(0, 0);
}

function reset() {
  current = 0;
  answers = Array(QUESTIONS.length).fill(null);
}

function renderQuestion() {
  const total = QUESTIONS.length;
  const done = answers.filter(a => a !== null).length;
  $("number").textContent = `Q ${current + 1} / ${total}`;
  $("percent").textContent = `${Math.round(done / total * 100)}%`;
  $("bar").style.width = `${done / total * 100}%`;
  $("question").textContent = QUESTIONS[current].text;

  $("choices").replaceChildren(...LABELS.map((label, i) => {
    const button = document.createElement("button");
    button.className = "choice";
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", answers[current] === i + 1);
    button.textContent = `${i + 1}. ${label}`;
    button.onclick = () => { answers[current] = i + 1; renderQuestion(); };
    return button;
  }));

  $("prev").disabled = current === 0;
  $("next").disabled = answers[current] === null;
  $("next").textContent = current === total - 1 ? "결과 보기" : "다음";
}

function animateCard() {
  const card = $("card");
  card.style.animation = "none";
  void card.offsetWidth; // 애니메이션 다시 시작
  card.style.animation = "";
}

function renderResult() {
  const scores = calculateScores(answers, QUESTIONS);
  const key = classify(scores);
  const type = TYPES[key];
  const portrait = PORTRAITS[key];
  $("portrait").src = portrait.src;
  $("portrait").alt = `${type.ko} ${CHARACTERS[key][0]} 그림`;
  $("portrait-title").textContent = `${type.ko} | ${CHARACTERS[key][0]}`;
  $("portrait-line").textContent = portrait.lines.join("\n");
  $("type-en").textContent = type.en;
  $("type-ko").textContent = type.ko;
  $("type-desc").textContent = type.desc;
  $("type-rule").textContent = `분류 기준: ${type.rule}`;
  [$("char-name").textContent, $("char-desc").textContent] = CHARACTERS[key];
  $("people").textContent = PEOPLE[key].join(" · ");
  $("reflect").textContent = type.question;

  $("traits").innerHTML = Object.entries(TRAITS).map(([key, t]) => {
    const score = scores[key];
    const level = score >= 65 ? "high" : score <= 35 ? "low" : "mid";
    return `<div class="trait">
      <header><strong>${t.name} <small>${t.en}</small></strong><span>${score}</span></header>
      <div class="meter"><div style="width:${score}%"></div></div>
      <p>${t[level]}</p>
    </div>`;
  }).join("");

  show("result");
  drawChart(scores);
}

function drawChart(scores) {
  const box = document.querySelector(".chart-box");
  // 그래프 라이브러리를 못 불러와도 점수 막대는 그대로 보입니다.
  box.hidden = typeof Chart === "undefined";
  if (box.hidden) return;
  if (chart) chart.destroy();
  chart = new Chart($("radar"), {
    type: "radar",
    data: {
      labels: Object.values(TRAITS).map(t => t.name),
      datasets: [{ data: Object.keys(TRAITS).map(k => scores[k]), borderColor: "#B49A70",
        backgroundColor: "rgba(180,154,112,.28)", pointBackgroundColor: "#E5D9C5" }]
    },
    options: {
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { r: { min: 0, max: 100, ticks: { display: false, stepSize: 20 },
        grid: { color: "#5a4e40" }, angleLines: { color: "#5a4e40" },
        pointLabels: { color: "#E5D9C5", font: { size: 13 } } } }
    }
  });
}

$("start").onclick = () => { reset(); renderQuestion(); show("test"); };
$("prev").onclick = () => { if (current > 0) { current--; renderQuestion(); animateCard(); } };
$("next").onclick = () => {
  if (answers[current] === null) return;
  if (current < QUESTIONS.length - 1) { current++; renderQuestion(); animateCard(); }
  else renderResult();
};
$("restart").onclick = () => { reset(); show("intro"); };

// 로고, ABOUT, 처음으로 버튼
let lastPage = "intro";
document.querySelectorAll("[data-go]").forEach(button => {
  button.onclick = () => {
    const active = document.querySelector(".page.active").id;
    if (button.dataset.go === "about") {
      if (active !== "about") lastPage = active;
      show("about");
    } else if (button.id === "back") {
      show(lastPage); // ABOUT을 보기 전 화면으로
    } else {
      reset();
      show("intro");
    }
  };
});
$("back").textContent = "돌아가기";

$("cover").src = COVER;
