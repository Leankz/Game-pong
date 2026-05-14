const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Jugadores
const paddleWidth = 15;
const paddleHeight = 120;

const player1 = {
    x: 20,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight
};

const player2 = {
    x: canvas.width - 35,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight
};

// Pelota
const ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    size: 15,
    speedX: 6,
    speedY: 6
};

// Dibujar rectángulo
function drawRect(x, y, w, h, color = "white") {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
}

// Dibujar pelota
function drawBall() {
    ctx.fillStyle = "white";

    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.size, 0, Math.PI * 2);
    ctx.fill();
}

// Línea central
function drawCenterLine() {
    for (let i = 0; i < canvas.height; i += 30) {
        drawRect(canvas.width / 2 - 2, i, 4, 20);
    }
}

// Movimiento pelota
function moveBall() {

    ball.x += ball.speedX;
    ball.y += ball.speedY;

    // Rebote arriba y abajo
    if (ball.y - ball.size <= 0 || ball.y + ball.size >= canvas.height) {
        ball.speedY *= -1;
    }

    // Colisión jugador 1
    if (
        ball.x - ball.size <= player1.x + player1.width &&
        ball.y >= player1.y &&
        ball.y <= player1.y + player1.height
    ) {
        ball.speedX *= -1;
    }

    // Colisión jugador 2
    if (
        ball.x + ball.size >= player2.x &&
        ball.y >= player2.y &&
        ball.y <= player2.y + player2.height
    ) {
        ball.speedX *= -1;
    }

    // Reinicio
    if (ball.x < 0 || ball.x > canvas.width) {

        ball.x = canvas.width / 2;
        ball.y = canvas.height / 2;

        ball.speedX *= -1;
    }
}

// Touch móvil
canvas.addEventListener("touchmove", (e) => {

    e.preventDefault();

    for (let touch of e.touches) {

        const touchX = touch.clientX;
        const touchY = touch.clientY;

        // Mitad izquierda controla player1
        if (touchX < canvas.width / 2) {

            player1.y = touchY - player1.height / 2;
        }

        // Mitad derecha controla player2
        else {

            player2.y = touchY - player2.height / 2;
        }
    }

}, { passive: false });

// Limitar barras
function clampPlayers() {

    if (player1.y < 0) player1.y = 0;
    if (player1.y + player1.height > canvas.height) {
        player1.y = canvas.height - player1.height;
    }

    if (player2.y < 0) player2.y = 0;
    if (player2.y + player2.height > canvas.height) {
        player2.y = canvas.height - player2.height;
    }
}

// Game Loop
function game() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawCenterLine();

    moveBall();

    clampPlayers();

    drawRect(
        player1.x,
        player1.y,
        player1.width,
        player1.height
    );

    drawRect(
        player2.x,
        player2.y,
        player2.width,
        player2.height
    );

    drawBall();

    requestAnimationFrame(game);
}

game();