const button = document.getElementById("surprise-btn");
const message = document.getElementById("surprise-message");
const scoreSpan = document.getElementById("score");
const balloonContainer = document.getElementById("balloon-container");

let score = 0;

const surpriseMessages = [
    "Wishing you a year full of laughter and success, Dumeesha! 🥳",
    "Hope your day is as amazing as your coding skills! 💻✨",
    "May all your dreams come true this year! 🎈🎂",
    "Have a fantastic birthday filled with joy and fun! 🎉",
    "Cheers to another year of awesomeness, Dumeesha! 🥂"
];

// Surprise Button
button.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * surpriseMessages.length);
    message.textContent = surpriseMessages[randomIndex];

    createConfetti();
});

// Confetti Function
function createConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");
        confetti.style.left = Math.random() * 100 + "%";
        confetti.style.backgroundColor = `hsl(${Math.random()*360}, 80%, 60%)`;
        confetti.style.width = confetti.style.height = `${Math.random()*10+5}px`;
        confetti.style.animationDelay = Math.random() * 2 + "s";
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// Balloon Game
function createBalloon() {
    const balloon = document.createElement("div");
    balloon.classList.add("balloon-game");
    balloon.textContent = "🎈";
    balloon.style.left = Math.random() * 90 + "%";
    balloon.style.fontSize = (Math.random()*1.5 + 1) + "rem";
    
    balloonContainer.appendChild(balloon);

    // Remove balloon after 5s
    setTimeout(() => {
        balloon.remove();
    }, 5000);

    // Click to pop
    balloon.addEventListener("click", () => {
        score++;
        scoreSpan.textContent = score;
        createConfetti();
        balloon.remove();
    });
}

// Create a balloon every 800ms
setInterval(createBalloon, 800);
