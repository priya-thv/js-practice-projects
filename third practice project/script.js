let max = 100;
let min = 1;
let random = Math.floor(Math.random() * (max - min + 1)) + min;
let attemptsLeft = 10;

let feedback = document.querySelector("#feedback");
let guessBtn = document.querySelector("#guessBtn");
let chances = document.querySelector("#chances");
let restart = document.querySelector("#restart");
let input = document.querySelector("#guessInput");

// Initialize chances display
chances.textContent = `Number of chances left: ${attemptsLeft}`;

guessBtn.addEventListener("click", () => {
    if (attemptsLeft <= 0) return; // no more attempts

    let num = Number(input.value);

    if (isNaN(num) || num === 0) {
        feedback.textContent = "Please enter a valid number!";
        return;
    }

    if (num === random) {
        feedback.textContent = "🎉 Congratulations! Correct guess!";
        attemptsLeft = 0; // end game
    } else if (num < random) {
        feedback.textContent = "Too low!";
        attemptsLeft--;
    } else {
        feedback.textContent = "Too high!";
        attemptsLeft--;
    }

    chances.textContent = `Number of chances left: ${attemptsLeft}`;

    if (attemptsLeft === 0 && num !== random) {
        feedback.textContent = `💔 Game over! The number was ${random}`;
    }
});

// Restart button
restart.addEventListener("click", () => {
    random = Math.floor(Math.random() * (max - min + 1)) + min;
    attemptsLeft = 10;
    feedback.textContent = "";
    chances.textContent = `Number of chances left: ${attemptsLeft}`;
    input.value = "";
});
