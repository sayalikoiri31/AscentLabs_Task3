
const questions = [
    {
        question: "Which language is used to structure a web page?",
        options: ["Python", "HTML", "Java", "C++"],
        answer: 1
    },
    {
        question: "Which language is used to style web pages?",
        options: ["CSS", "SQL", "Python", "C"],
        answer: 0
    },
    {
        question: "What does JS stand for?",
        options: ["Java System", "Just Script", "JavaScript", "Java Source"],
        answer: 2
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<p>", "<a>", "<h1>", "<img>"],
        answer: 1
    },
    {
        question: "Which symbol is used for comments in JavaScript (single line)?",
        options: ["##", "<!-- -->", "//", "**"],
        answer: 2
    },
    {
        question: "Which method displays a message in the browser console?",
        options: ["console.log()", "print()", "show()", "display()"],
        answer: 0
    },
    {
        question: "Which CSS property changes text color?",
        options: ["font-size", "background", "color", "margin"],
        answer: 2
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["int", "let", "string", "define"],
        answer: 1
    },
    {
        question: "Which HTML tag is used to insert an image?",
        options: ["<image>", "<pic>", "<src>", "<img>"],
        answer: 3
    },
    {
        question: "Which event occurs when a user clicks a button?",
        options: ["onchange", "onhover", "onclick", "onload"],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 60;
let timerInterval;
let answered = false;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const questionCount = document.getElementById("question-count");
const timerElement = document.getElementById("timer");
const progress = document.getElementById("progress");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");
const resultSection = document.getElementById("result");

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    timeLeft = 60;

    resultSection.hidden = true;
    document.querySelector(".quiz-info").hidden = false;
    document.querySelector(".progress-bar").hidden = false;
    questionElement.hidden = false;
    optionsElement.hidden = false;
    feedback.hidden = false;
    nextButton.hidden = false;

    timerElement.textContent = "⏱ 60s";

    showQuestion();
    startTimer();
}

function showQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;
    questionCount.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    progress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    optionsElement.innerHTML = "";
    feedback.textContent = "";
    nextButton.disabled = true;

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.textContent = option;
        button.classList.add("option-btn");

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        optionsElement.appendChild(button);
    });
}

function selectAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const correctIndex = questions[currentQuestion].answer;
    const buttons = optionsElement.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === correctIndex) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && selectedIndex !== correctIndex) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === correctIndex) {
        score++;
        feedback.textContent = "Correct Answer! 🎉";
        feedback.style.color = "#39c982";
    } else {
        feedback.textContent = "Wrong Answer! Try the next one.";
        feedback.style.color = "#ff8097";
    }

    nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        endQuiz();
    }
});

function startTimer() {
    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        timeLeft--;

        timerElement.textContent = `⏱ ${timeLeft}s`;

        if (timeLeft <= 0) {
            endQuiz();
        }
    }, 1000);
}

function endQuiz() {
    clearInterval(timerInterval);

    document.querySelector(".quiz-info").hidden = true;
    document.querySelector(".progress-bar").hidden = true;
    questionElement.hidden = true;
    optionsElement.hidden = true;
    feedback.hidden = true;
    nextButton.hidden = true;

    resultSection.hidden = false;

    document.getElementById("final-score").textContent =
        `Your Score: ${score} / ${questions.length}`;

    let message = "";

    if (score >= 8) {
        message = "Excellent! You have great knowledge! 🌟";
    } else if (score >= 5) {
        message = "Good job! Keep learning and improving! 👍";
    } else {
        message = "Keep practising! You can do better! 💪";
    }

    if (timeLeft <= 0) {
        message += " Time is up!";
    }

    document.getElementById("final-message").textContent = message;
}

document.getElementById("restart-btn").addEventListener("click", () => {
    startQuiz();
});

startQuiz();
