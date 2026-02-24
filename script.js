const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 400;
canvas.height = 600;

// =====================
// GAME STATE
// =====================
let gameStarted = false;
let countdown = 3;

// =====================
// BIRD (SLOWED DOWN)
// =====================
let bird = {
    x: 80,
    y: 250,
    width: 30,
    height: 30,
    gravity: 0.25,   // slower fall
    lift: -6,        // softer jump
    velocity: 0
};

function drawBird() {
    ctx.fillStyle = "yellow";
    ctx.fillRect(bird.x, bird.y, bird.width, bird.height);
}

// =====================
// PIPES
// =====================
let pipes = [];
let frameCount = 0;

function createPipe() {
    let gap = 170; // slightly bigger gap (easier)
    let topHeight = Math.random() * 250 + 50;

    pipes.push({
        x: canvas.width,
        width: 60,
        top: topHeight,
        bottom: canvas.height - topHeight - gap
    });
}

// =====================
// COUNTDOWN
// =====================
function startCountdown() {
    let timer = setInterval(() => {
        countdown--;

        if (countdown === 0) {
            clearInterval(timer);
            gameStarted = true;
            createPipe();
        }
    }, 1000);
}

startCountdown();

// =====================
// CONTROLS
// =====================
document.addEventListener("keydown", function (event) {
    if (event.code === "Space" && gameStarted) {
        bird.velocity = bird.lift;
    }
});

// =====================
// GAME LOOP
// =====================
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // =====================
    // COUNTDOWN SCREEN
    // =====================
    if (!gameStarted) {
        ctx.fillStyle = "black";
        ctx.font = "bold 100px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";  // important for perfect vertical center

        ctx.fillText(
            countdown,
            canvas.width / 2,
            canvas.height / 2
        );

        drawBird();
        return;
    }

    frameCount++;

    if (frameCount % 100 === 0) { // slower pipe spawn
        createPipe();
    }

    // Bird physics
    bird.velocity += bird.gravity;
    bird.y += bird.velocity;

    // Move & draw pipes
    for (let i = 0; i < pipes.length; i++) {
        let pipe = pipes[i];
        pipe.x -= 1.5; // slower pipe speed

        ctx.fillStyle = "green";

        // Top
        ctx.fillRect(pipe.x, 0, pipe.width, pipe.top);

        // Bottom
        ctx.fillRect(
            pipe.x,
            canvas.height - pipe.bottom,
            pipe.width,
            pipe.bottom
        );

        // Collision
        if (
            bird.x < pipe.x + pipe.width &&
            bird.x + bird.width > pipe.x &&
            (bird.y < pipe.top ||
                bird.y + bird.height > canvas.height - pipe.bottom)
        ) {
            alert("Game Over!");
            location.reload();
        }
    }

    // Remove off-screen pipes
    if (pipes.length > 0 && pipes[0].x < -60) {
        pipes.shift();
    }

    // Ground collision
    if (bird.y + bird.height > canvas.height) {
        alert("Game Over!");
        location.reload();
    }

    if (bird.y < 0) {
        bird.y = 0;
    }

    drawBird();
}

setInterval(draw, 1000 / 60);