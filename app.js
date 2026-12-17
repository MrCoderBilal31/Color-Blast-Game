
let colors = [
    { name: "Red", code: "#ef4444" },
    { name: "Blue", code: "#3b82f6" },
    { name: "Green", code: "#22c55e" },
    { name: "Orange", code: "#f59e0b" },
    { name: "Purple", code: "#a855f7" },
    { name: "Pink", code: "#ec4899" },
    { name: "Cyan", code: "#06b6d4" },
    { name: "Brown", code: "#854d0e" }
];

let score = 0;
let time = 30;
let target;
let timer;
let playing = false;

let scoreBox = document.getElementById("score");
let timeBox = document.getElementById("time");
let targetName = document.getElementById("targetName");
let targetColor = document.getElementById("targetColor");
let colorBox = document.getElementById("colors");
let message = document.getElementById("message");
let startBtn = document.getElementById("startBtn");

// New round
function newRound() {

    target = colors[Math.floor(Math.random() * colors.length)];

    targetName.innerText = target.name;
    targetColor.style.backgroundColor = target.code;

    colorBox.innerHTML = "";

    let shuffled = [...colors].sort(() => Math.random() - 0.5);

    shuffled.forEach(function(color) {

        let button = document.createElement("button");

        button.className = "color-btn";
        button.style.backgroundColor = color.code;

        button.onclick = function() {
            checkAnswer(color);
        };

        colorBox.appendChild(button);

    });
}

// Check answer
function checkAnswer(selectedColor) {

    if (!playing) return;

    if (selectedColor.name === target.name) {

        score++;
        scoreBox.innerText = score;

        message.innerText = "Correct! Amazing! 🎉";

        newRound();

    } else {

        message.innerText = "Wrong Color! Try Again 😅";

    }
}

// Start game
function startGame() {

    clearInterval(timer);

    score = 0;
    time = 30;
    playing = true;

    scoreBox.innerText = score;
    timeBox.innerText = time;

    startBtn.disabled = true;
    startBtn.innerText = "Playing...";

    message.innerText = "Find the correct color!";

    newRound();

    timer = setInterval(function() {

        time--;

        timeBox.innerText = time;

        if (time <= 0) {

            clearInterval(timer);
            playing = false;

            colorBox.innerHTML = "";

            message.innerText =
                "Game Over! Your Score: " + score + " 🏆";

            targetName.innerText = "Finished!";

            startBtn.disabled = false;
            startBtn.innerText = "Play Again";

        }

    }, 1000);
}

startBtn.addEventListener("click", startGame);
