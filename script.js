const questions = [
    {
        question: "Quel langage permet de structurer une page web ?",
        answers: ["CSS", "HTML", "JavaScript", "Python"],
        correct: 1
    },
    {
        question: "Quel langage permet de styliser une page web ?",
        answers: ["HTML", "PHP", "CSS", "Java"],
        correct: 2
    },
    {
        question: "Quel langage permet de rendre une page interactive ?",
        answers: ["JavaScript", "HTML", "CSS", "SQL"],
        correct: 0
    },
    {
        question: "Quelle balise permet d'ajouter un titre HTML ?",
        answers: ["<p>", "<h1>", "<img>", "<div>"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let selected = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const numberElement = document.getElementById("question-number");
const scoreElement = document.getElementById("score");
const nextButton = document.getElementById("next-btn");
const feedback = document.getElementById("feedback");
const progressBar = document.getElementById("progress-bar");
const result = document.getElementById("result");

function showQuestion() {
    selected = false;

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;

    numberElement.textContent =
        `Question ${currentQuestion + 1} sur ${questions.length}`;

    scoreElement.textContent = `Score : ${score}`;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    answersElement.innerHTML = "";
    feedback.textContent = "";
    nextButton.disabled = true;

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.textContent = answer;
        button.className = "answer";

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answersElement.appendChild(button);
    });
}

function checkAnswer(index, button) {
    if (selected) return;

    selected = true;

    const correct = questions[currentQuestion].correct;

    const allButtons = document.querySelectorAll(".answer");
    allButtons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === correct) {
            btn.classList.add("correct");
        }
    });

    if (index === correct) {
        score++;
        feedback.textContent = "Bonne réponse ! 🎉";
        feedback.style.color = "green";
    } else {
        button.classList.add("wrong");
        feedback.textContent = "Mauvaise réponse ❌";
        feedback.style.color = "red";
    }

    scoreElement.textContent = `Score : ${score}`;
    nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    document.querySelector(".quiz-box").style.display = "none";

    result.innerHTML = `
        <h2>Quiz terminé 🎉</h2>
        <p>Votre score : ${score} / ${questions.length}</p>
        <button onclick="restartQuiz()">Recommencer</button>
    `;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    result.innerHTML = "";
    document.querySelector(".quiz-box").style.display = "block";

    showQuestion();
}

showQuestion();