// ==========================================
// Language Learning App
// Part 1
// ==========================================

// Language Data
const data = {
    spanish: [
        { english: "Hello", translation: "Hola" },
        { english: "Good Morning", translation: "Buenos días" },
        { english: "Thank You", translation: "Gracias" },
        { english: "Please", translation: "Por favor" },
        { english: "Good Night", translation: "Buenas noches" },
        { english: "Sorry", translation: "Lo siento" },
        { english: "Yes", translation: "Sí" },
        { english: "No", translation: "No" }
    ],

    french: [
        { english: "Hello", translation: "Bonjour" },
        { english: "Good Morning", translation: "Bonjour" },
        { english: "Thank You", translation: "Merci" },
        { english: "Please", translation: "S'il vous plaît" },
        { english: "Good Night", translation: "Bonne nuit" },
        { english: "Sorry", translation: "Pardon" },
        { english: "Yes", translation: "Oui" },
        { english: "No", translation: "Non" }
    ],

    german: [
        { english: "Hello", translation: "Hallo" },
        { english: "Good Morning", translation: "Guten Morgen" },
        { english: "Thank You", translation: "Danke" },
        { english: "Please", translation: "Bitte" },
        { english: "Good Night", translation: "Gute Nacht" },
        { english: "Sorry", translation: "Entschuldigung" },
        { english: "Yes", translation: "Ja" },
        { english: "No", translation: "Nein" }
    ],

    japanese: [
        { english: "Hello", translation: "こんにちは" },
        { english: "Good Morning", translation: "おはよう" },
        { english: "Thank You", translation: "ありがとう" },
        { english: "Please", translation: "お願いします" },
        { english: "Good Night", translation: "おやすみ" },
        { english: "Sorry", translation: "ごめんなさい" },
        { english: "Yes", translation: "はい" },
        { english: "No", translation: "いいえ" }
    ]
};

// Variables
let currentLanguage = "spanish";
let currentIndex = 0;
let score = Number(localStorage.getItem("score")) || 0;
let progress = Number(localStorage.getItem("progress")) || 0;

// Elements
const language = document.getElementById("language");
const word = document.getElementById("word");
const translation = document.getElementById("translation");
const flashcard = document.getElementById("flashcard");
const flipBtn = document.getElementById("flipBtn");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const speakBtn = document.getElementById("speakBtn");

const scoreText = document.getElementById("score");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

const quizQuestion = document.getElementById("quizQuestion");
const answer = document.getElementById("answer");
const checkBtn = document.getElementById("checkBtn");
const result = document.getElementById("result");

const lesson = document.getElementById("lesson");

// Display Card
function displayCard(){

    const list = data[currentLanguage];

    word.innerText = list[currentIndex].english;

    translation.innerText = list[currentIndex].translation;

    quizQuestion.innerHTML =
    "Translate : <b>" +
    list[currentIndex].english +
    "</b>";

    answer.value="";

    result.innerHTML="";

    flashcard.classList.remove("flip");

    flipBtn.innerText="Show Translation";

}

// Dashboard
function updateDashboard(){

    scoreText.innerText = score;

    progressText.innerText = progress + "%";

    progressBar.style.width = progress + "%";

}

// Change Language

language.addEventListener("change",function(){

   currentLanguage = this.value;

currentIndex = 0;

progress = 0;

localStorage.setItem("progress", progress);

displayCard();

updateDashboard();

});

// Initial

displayCard();

updateDashboard();
// ==========================================
// Language Learning App
// Part 2
// ==========================================

// Flip Flashcard
flipBtn.addEventListener("click", function () {

    flashcard.classList.toggle("flip");

    if (flashcard.classList.contains("flip")) {
        flipBtn.innerText = "Show Word";
    } else {
        flipBtn.innerText = "Show Translation";
    }

});

// Next Button
nextBtn.addEventListener("click", function () {

    const list = data[currentLanguage];

    currentIndex++;

    if (currentIndex >= list.length) {
        currentIndex = 0;
    }

    progress = Math.round(
    ((currentIndex + 1) / data[currentLanguage].length) * 100
);

localStorage.setItem("progress", progress);
    displayCard();
    updateDashboard();
if (currentIndex === data[currentLanguage].length - 1) {

    setTimeout(function () {

        alert("🎉 Congratulations!\n\nYou completed today's lesson.");

    }, 300);

}
});

// Previous Button
prevBtn.addEventListener("click", function () {

    const list = data[currentLanguage];

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = list.length - 1;
    }

    displayCard();
document.getElementById("lessonCount").innerText =
data[currentLanguage].length;
});

// Speak Translation
speakBtn.addEventListener("click", function () {

    const list = data[currentLanguage];

    const speech = new SpeechSynthesisUtterance(
        list[currentIndex].translation
    );

    switch (currentLanguage) {

        case "spanish":
            speech.lang = "es-ES";
            break;

        case "french":
            speech.lang = "fr-FR";
            break;

        case "german":
            speech.lang = "de-DE";
            break;

        case "japanese":
            speech.lang = "ja-JP";
            break;
    }

    speech.rate = 0.9;
    speech.pitch = 1;
    speech.volume = 1;

    if ('speechSynthesis' in window) {

    speechSynthesis.cancel();

    speechSynthesis.speak(speech);

} else {

    alert("Speech is not supported in this browser.");

}
});

// Quiz
checkBtn.addEventListener("click", function () {

    const list = data[currentLanguage];

    const correct =
        list[currentIndex].translation.trim().toLowerCase();

    const user =
        answer.value.trim().toLowerCase();

    if (user === "") {

        result.innerHTML = "⚠ Please enter an answer.";
        result.style.color = "#ff9800";
        return;

    }

    if (user === correct) {

        score++;

        localStorage.setItem("score", score);

        result.innerHTML = "✅ Correct!";
        result.style.color = "green";

    } else {

        result.innerHTML =
            "❌ Wrong! Correct Answer: " +
            list[currentIndex].translation;

        result.style.color = "red";

    }

    updateDashboard();

});

// Press Enter to Check Answer
answer.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {
        checkBtn.click();
    }

});
const categories = document.querySelectorAll(".category");

categories.forEach(button => {

    button.addEventListener("click", function(){

        categories.forEach(btn=>btn.classList.remove("active"));

        this.classList.add("active");

    });

});