/* ========================================================
   CpE 327 — Emerging Technologies Quiz  |  App Logic
   ======================================================== */

// ---- State ----
let shuffledQuestions = [];
let currentIndex = 0;
let score = 0;
let answered = false;
let userAnswers = []; // track { questionIndex, selectedIndex, correct }

// ---- Topic colour map ----
const TOPIC_COLORS = {
    "Emerging Technologies": "#81ecec",
    "Cognitive Science":     "#e17055",
    "Robotics":              "#fdcb6e",
    "Artificial Intelligence":"#a29bfe",
    "Quantum Computing":     "#74b9ff",
    "Internet of Things":    "#00cec9",
    "Edge Computing":        "#fd79a8"
};

// ---- Elements ----
const $ = id => document.getElementById(id);

// ---- Shuffle (Fisher-Yates) ----
function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// ---- Init particles ----
function initParticles() {
    const container = $("bgParticles");
    const colors = ["#6c5ce7","#a29bfe","#74b9ff","#00cec9","#fdcb6e","#fd79a8","#55efc4"];
    for (let i = 0; i < 35; i++) {
        const p = document.createElement("div");
        p.classList.add("particle");
        const size = Math.random() * 4 + 2;
        p.style.width = size + "px";
        p.style.height = size + "px";
        p.style.left = Math.random() * 100 + "%";
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        p.style.animationDuration = (Math.random() * 15 + 10) + "s";
        p.style.animationDelay = (Math.random() * 10) + "s";
        container.appendChild(p);
    }
}

// ---- Screen transitions ----
function showScreen(id) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    const target = $(id);
    target.classList.add("active");
    // Re-trigger animation
    target.style.animation = "none";
    target.offsetHeight; // reflow
    target.style.animation = "";
}

// ---- Start Quiz ----
function startQuiz() {
    shuffledQuestions = shuffle(QUESTIONS);
    currentIndex = 0;
    score = 0;
    userAnswers = [];
    $("currentScore").textContent = "0";
    showScreen("quizScreen");
    renderQuestion();
}

// ---- Render Question ----
function renderQuestion() {
    answered = false;
    $("nextBtn").disabled = true;
    
    const q = shuffledQuestions[currentIndex];
    const total = shuffledQuestions.length;

    // Topic badge
    const badge = $("topicBadge");
    badge.textContent = q.topic;
    badge.style.color = TOPIC_COLORS[q.topic] || "#a29bfe";
    badge.style.background = hexToRgba(TOPIC_COLORS[q.topic] || "#a29bfe", 0.15);

    // Counter & progress
    $("questionCounter").textContent = `${currentIndex + 1} / ${total}`;
    $("questionLabel").textContent = `Question ${currentIndex + 1}`;
    $("progressBar").style.width = ((currentIndex + 1) / total * 100) + "%";

    // Question text
    $("questionText").textContent = q.question;

    // Shuffle options but track original correct answer
    const optionIndices = [0, 1, 2, 3];
    const shuffledOptionIndices = shuffle(optionIndices);

    // Build options
    const container = $("optionsContainer");
    container.innerHTML = "";
    const letters = ["A", "B", "C", "D"];

    shuffledOptionIndices.forEach((origIdx, displayIdx) => {
        const btn = document.createElement("button");
        btn.classList.add("option-btn");
        btn.dataset.origIndex = origIdx;
        btn.innerHTML = `
            <span class="option-letter">${letters[displayIdx]}</span>
            <span class="option-text">${q.options[origIdx]}</span>
        `;
        btn.addEventListener("click", () => selectOption(btn, origIdx));
        container.appendChild(btn);
    });
}

// ---- Select Option ----
function selectOption(btn, origIdx) {
    if (answered) return;
    answered = true;

    const q = shuffledQuestions[currentIndex];
    const correctIdx = q.answer;
    const isCorrect = origIdx === correctIdx;

    if (isCorrect) {
        score++;
        $("currentScore").textContent = score;
        btn.classList.add("correct");
        btn.innerHTML += checkIcon();
    } else {
        btn.classList.add("wrong");
        btn.innerHTML += crossIcon();
        // Highlight correct
        document.querySelectorAll(".option-btn").forEach(b => {
            if (parseInt(b.dataset.origIndex) === correctIdx) {
                b.classList.add("correct");
                b.innerHTML += checkIcon();
            }
        });
    }

    // Disable all options
    document.querySelectorAll(".option-btn").forEach(b => {
        if (!b.classList.contains("correct") && !b.classList.contains("wrong")) {
            b.classList.add("disabled");
        }
    });

    // Save user answer
    userAnswers.push({
        questionIndex: currentIndex,
        selectedIndex: origIdx,
        correct: isCorrect
    });

    $("nextBtn").disabled = false;
}

// ---- Next Question ----
function nextQuestion() {
    if (!answered) return;
    currentIndex++;
    if (currentIndex < shuffledQuestions.length) {
        renderQuestion();
    } else {
        showResults();
    }
}

// ---- Show Results ----
function showResults() {
    const total = shuffledQuestions.length;
    const wrong = total - score;
    const percent = Math.round((score / total) * 100);

    // Title & icon
    let icon, title, subtitle;
    if (percent >= 90) {
        icon = "🏆"; title = "Outstanding!"; subtitle = "You've truly mastered the material.";
    } else if (percent >= 70) {
        icon = "🎉"; title = "Great Job!"; subtitle = "You have a strong grasp of the topics.";
    } else if (percent >= 50) {
        icon = "💪"; title = "Good Effort!"; subtitle = "Review a few topics to level up.";
    } else {
        icon = "📚"; title = "Keep Studying!"; subtitle = "Revisit the lessons and try again.";
    }

    $("resultIcon").textContent = icon;
    $("resultTitle").textContent = title;
    $("resultSubtitle").textContent = subtitle;

    // Stats
    $("statCorrect").textContent = score;
    $("statWrong").textContent = wrong;
    $("statTotal").textContent = total;

    // Percentage
    $("scorePercent").textContent = percent + "%";

    // Add SVG gradient def for ring if not already there
    let svg = document.querySelector(".score-ring-svg");
    if (!svg.querySelector("defs")) {
        const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
        const grad = document.createElementNS("http://www.w3.org/2000/svg", "linearGradient");
        grad.setAttribute("id", "ringGradient");
        grad.setAttribute("x1", "0%"); grad.setAttribute("y1", "0%");
        grad.setAttribute("x2", "100%"); grad.setAttribute("y2", "0%");
        const s1 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
        s1.setAttribute("offset", "0%"); s1.setAttribute("stop-color", "#6c5ce7");
        const s2 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
        s2.setAttribute("offset", "50%"); s2.setAttribute("stop-color", "#a29bfe");
        const s3 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
        s3.setAttribute("offset", "100%"); s3.setAttribute("stop-color", "#74b9ff");
        grad.appendChild(s1); grad.appendChild(s2); grad.appendChild(s3);
        defs.appendChild(grad);
        svg.insertBefore(defs, svg.firstChild);
    }

    // Animate ring
    const ring = $("scoreRing");
    const circumference = 2 * Math.PI * 52; // 326.73
    ring.style.strokeDashoffset = circumference;
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            ring.style.strokeDashoffset = circumference - (circumference * percent / 100);
        });
    });

    // Build review list
    buildReview();

    // Reset review toggle
    $("reviewList").classList.remove("open");
    $("reviewToggleText").textContent = "Show Review";

    showScreen("resultScreen");
}

// ---- Build Review ----
function buildReview() {
    const list = $("reviewList");
    list.innerHTML = "";

    userAnswers.forEach((ua, i) => {
        const q = shuffledQuestions[ua.questionIndex];
        const div = document.createElement("div");
        div.classList.add("review-item", ua.correct ? "review-correct" : "review-wrong");

        let answerHTML;
        if (ua.correct) {
            answerHTML = `<span class="ans-correct">✓ ${q.options[ua.selectedIndex]}</span>`;
        } else {
            answerHTML = `<span class="ans-wrong">✗ ${q.options[ua.selectedIndex]}</span><br><span class="ans-correct">✓ ${q.options[q.answer]}</span>`;
        }

        div.innerHTML = `
            <p class="review-q">${i + 1}. ${q.question}</p>
            <p class="review-answer">${answerHTML}</p>
        `;
        list.appendChild(div);
    });
}

// ---- Toggle Review ----
function toggleReview() {
    const list = $("reviewList");
    const isOpen = list.classList.toggle("open");
    $("reviewToggleText").textContent = isOpen ? "Hide Review" : "Show Review";
}

// ---- Restart Quiz ----
function restartQuiz() {
    startQuiz();
}

// ---- Helpers ----
function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
}

function checkIcon() {
    return `<span class="option-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#55efc4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>`;
}

function crossIcon() {
    return `<span class="option-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff7675" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></span>`;
}

// ---- Keyboard shortcuts ----
document.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        const startScreen = $("startScreen");
        const resultScreen = $("resultScreen");
        if (startScreen.classList.contains("active")) { startQuiz(); return; }
        if (resultScreen.classList.contains("active")) { restartQuiz(); return; }
        if (!$("nextBtn").disabled) nextQuestion();
    }
    // 1-4 or A-D to select options
    const quizScreen = $("quizScreen");
    if (!quizScreen.classList.contains("active") || answered) return;
    const keys = { "1": 0, "2": 1, "3": 2, "4": 3, "a": 0, "b": 1, "c": 2, "d": 3 };
    const idx = keys[e.key.toLowerCase()];
    if (idx !== undefined) {
        const btns = document.querySelectorAll(".option-btn");
        if (btns[idx]) btns[idx].click();
    }
});

// ---- Update total count on start screen ----
$("totalQuestionsInfo").textContent = QUESTIONS.length;

// ---- Init ----
initParticles();
