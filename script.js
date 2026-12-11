let cards = JSON.parse(localStorage.getItem("flashcards")) || [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS is used to style web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript makes web pages interactive."
    }
];

let currentIndex = 0;
let isEditing = false;

const question = document.getElementById("question");
const answer = document.getElementById("answer");
const cardNumber = document.getElementById("cardNumber");

const showBtn = document.getElementById("showBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const cardForm = document.getElementById("cardForm");
const questionInput = document.getElementById("questionInput");
const answerInput = document.getElementById("answerInput");

const saveBtn = document.getElementById("saveBtn");
const editBtn = document.getElementById("editBtn");
const deleteBtn = document.getElementById("deleteBtn");
const cancelBtn = document.getElementById("cancelBtn");

function saveCards() {
    localStorage.setItem("flashcards", JSON.stringify(cards));
}

function displayCard() {
    if (cards.length === 0) {
        question.textContent = "No flashcards available";
        answer.textContent = "";
        cardNumber.textContent = "No cards";
        answer.classList.add("hidden");
        showBtn.classList.add("hidden");
        return;
    }

    question.textContent = cards[currentIndex].question;
    answer.textContent = cards[currentIndex].answer;

    cardNumber.textContent =
        `Card ${currentIndex + 1} of ${cards.length}`;

    answer.classList.add("hidden");
    showBtn.classList.remove("hidden");
    showBtn.textContent = "Show Answer";
}

showBtn.addEventListener("click", function () {
    answer.classList.toggle("hidden");

    if (answer.classList.contains("hidden")) {
        showBtn.textContent = "Show Answer";
    } else {
        showBtn.textContent = "Hide Answer";
    }
});

nextBtn.addEventListener("click", function () {
    if (cards.length === 0) return;

    currentIndex = (currentIndex + 1) % cards.length;
    displayCard();
});

prevBtn.addEventListener("click", function () {
    if (cards.length === 0) return;

    currentIndex =
        (currentIndex - 1 + cards.length) % cards.length;

    displayCard();
});

cardForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const newQuestion = questionInput.value.trim();
    const newAnswer = answerInput.value.trim();

    if (!newQuestion || !newAnswer) return;

    if (isEditing) {
        cards[currentIndex] = {
            question: newQuestion,
            answer: newAnswer
        };
    } else {
        cards.push({
            question: newQuestion,
            answer: newAnswer
        });

        currentIndex = cards.length - 1;
    }

    saveCards();
    resetForm();
    displayCard();
});

editBtn.addEventListener("click", function () {
    if (cards.length === 0) return;

    questionInput.value = cards[currentIndex].question;
    answerInput.value = cards[currentIndex].answer;

    isEditing = true;
    saveBtn.textContent = "Update Flashcard";
    cancelBtn.classList.remove("hidden");
});

deleteBtn.addEventListener("click", function () {
    if (cards.length === 0) return;

    const confirmed = confirm("Delete this flashcard?");

    if (!confirmed) return;

    cards.splice(currentIndex, 1);

    if (currentIndex >= cards.length) {
        currentIndex = Math.max(0, cards.length - 1);
    }

    saveCards();
    resetForm();
    displayCard();
});

cancelBtn.addEventListener("click", resetForm);

function resetForm() {
    cardForm.reset();
    isEditing = false;
    saveBtn.textContent = "Add Flashcard";
    cancelBtn.classList.add("hidden");
}

displayCard();