/* ========================================================
   CpE 327 — Identification Quiz  |  App Logic
   (Type-the-answer format)
   ======================================================== */

// ---- State ----
let shuffledQuestions = [];
let currentIndex = 0;
let score = 0;
let answered = false;
let userAnswers = []; // { questionIndex, userText, correct }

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
    if (!container) return;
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
    target.style.animation = "none";
    target.offsetHeight;
    target.style.animation = "";
}

// ---- Normalize text for comparison ----
function normalize(str) {
    return str
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s]/g, '')  // strip punctuation
        .replace(/\s+/g, ' ');         // collapse whitespace
}

// ---- Check if user answer is correct ----
function isAnswerCorrect(userText, correctAnswer) {
    const userNorm = normalize(userText);
    if (!userNorm) return false;

    // Direct match
    const correctNorm = normalize(correctAnswer);
    if (userNorm === correctNorm) return true;

    // Handle answers with "/" or "()" — accept any part
    // e.g. "Controller / Microcontroller" → accept "controller" or "microcontroller"
    // e.g. "Industrial IoT (IIoT)" → accept "industrial iot" or "iiot"
    const parts = correctAnswer
        .split(/[\/\(\)]/)
        .map(s => normalize(s))
        .filter(s => s.length > 0);

    for (const part of parts) {
        if (userNorm === part) return true;
    }

    // Also check if the user typed the full correct answer without spaces matching
    // (e.g. "edgecomputing" for "Edge Computing")
    const userNoSpace = userNorm.replace(/\s/g, '');
    const correctNoSpace = correctNorm.replace(/\s/g, '');
    if (userNoSpace === correctNoSpace) return true;

    for (const part of parts) {
        if (userNoSpace === part.replace(/\s/g, '')) return true;
    }

    return false;
}

// ---- Start Quiz ----
function startQuiz() {
    shuffledQuestions = shuffle(IDENTIFICATION_QUESTIONS).slice(0, IDENTIFICATION_QUESTIONS.length);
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

    // Build text input UI
    const container = $("optionsContainer");
    container.innerHTML = `
        <div class="id-input-wrapper">
            <input type="text" class="id-input" id="answerInput" placeholder="Type your answer..." autocomplete="off" spellcheck="false" />
            <button class="btn btn-primary id-submit-btn" id="submitBtn" onclick="submitAnswer()">
                <span>Submit</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
        </div>
        <div class="id-feedback" id="answerFeedback"></div>
    `;

    // Focus the input
    setTimeout(() => {
        const input = $("answerInput");
        if (input) input.focus();
    }, 100);
}

// ---- Submit Answer ----
function submitAnswer() {
    if (answered) return;

    const input = $("answerInput");
    const userText = input.value.trim();

    if (!userText) {
        input.classList.add("shake");
        setTimeout(() => input.classList.remove("shake"), 500);
        return;
    }

    answered = true;

    const q = shuffledQuestions[currentIndex];
    const correctAnswer = q.options[q.answer];
    const isCorrect = isAnswerCorrect(userText, correctAnswer);

    // Disable input and submit button
    input.disabled = true;
    $("submitBtn").disabled = true;
    $("submitBtn").style.opacity = "0.4";

    // Show feedback
    const feedback = $("answerFeedback");

    if (isCorrect) {
        score++;
        $("currentScore").textContent = score;
        input.classList.add("id-input-correct");
        feedback.innerHTML = `
            <div class="id-result id-result-correct">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#55efc4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                <span>Correct! The answer is <strong>${correctAnswer}</strong></span>
            </div>
        `;
    } else {
        input.classList.add("id-input-wrong");
        feedback.innerHTML = `
            <div class="id-result id-result-wrong">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff7675" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                <div>
                    <span>Your answer: <strong class="text-wrong">${userText}</strong></span><br>
                    <span>Correct answer: <strong class="text-correct">${correctAnswer}</strong></span>
                </div>
            </div>
        `;
    }

    // Save user answer
    userAnswers.push({
        questionIndex: currentIndex,
        userText: userText,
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

    $("statCorrect").textContent = score;
    $("statWrong").textContent = wrong;
    $("statTotal").textContent = total;

    $("scorePercent").textContent = percent + "%";

    // SVG gradient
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
    const circumference = 2 * Math.PI * 52;
    ring.style.strokeDashoffset = circumference;
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            ring.style.strokeDashoffset = circumference - (circumference * percent / 100);
        });
    });

    buildReview();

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
        const correctAnswer = q.options[q.answer];
        const div = document.createElement("div");
        div.classList.add("review-item", ua.correct ? "review-correct" : "review-wrong");

        let answerHTML;
        if (ua.correct) {
            answerHTML = `<span class="ans-correct">✓ ${correctAnswer}</span>`;
        } else {
            answerHTML = `<span class="ans-wrong">✗ Your answer: ${ua.userText}</span><br><span class="ans-correct">✓ Correct: ${correctAnswer}</span>`;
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

// ---- Keyboard shortcuts ----
document.addEventListener("keydown", e => {
    // Enter to submit or go next
    if (e.key === "Enter") {
        const resultScreen = $("resultScreen");
        if (resultScreen && resultScreen.classList.contains("active")) { restartQuiz(); return; }

        if (!answered) {
            submitAnswer();
        } else if ($("nextBtn") && !$("nextBtn").disabled) {
            nextQuestion();
        }
    }
});

// ---- Init ----
initParticles();
startQuiz();
