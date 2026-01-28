// Juego Breakout simple en canvas
(function () {
  const canvas = document.getElementById("breakout-canvas");
  const ctx = canvas.getContext("2d");
  const scoreEl = document.getElementById("bo-score");
  const vidasEl = document.getElementById("bo-vidas");
  const estadoEl = document.getElementById("bo-estado");
  const dimEl = document.getElementById("bo-dimensiones");
  const btnReiniciar = document.getElementById("bo-reiniciar");

  const paddleHeight = 12;
  const paddleWidth = 80;
  const ballRadius = 8;
  const brickRowCount = 5;
  const brickColumnCount = 7;
  const brickWidth = 60;
  const brickHeight = 18;
  const brickPadding = 10;
  const brickOffsetTop = 30;
  const brickOffsetLeft = 35;

  let paddleX = (canvas.width - paddleWidth) / 2;
  let ballX = canvas.width / 2;
  let ballY = canvas.height - 30;
  let dx = 3;
  let dy = -3;
  let rightPressed = false;
  let leftPressed = false;
  let bricks = [];
  let score = 0;
  let lives = 3;
  let paused = false;
  let running = true;

  function initBricks() {
    bricks = [];
    for (let c = 0; c < brickColumnCount; c++) {
      bricks[c] = [];
      for (let r = 0; r < brickRowCount; r++) {
        bricks[c][r] = { x: 0, y: 0, status: 1 };
      }
    }
  }

  function drawBall() {
    ctx.beginPath();
    ctx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
    ctx.fillStyle = "#6ab7ff";
    ctx.fill();
    ctx.closePath();
  }

  function drawPaddle() {
    ctx.beginPath();
    ctx.rect(paddleX, canvas.height - paddleHeight - 5, paddleWidth, paddleHeight);
    ctx.fillStyle = "#1e88e5";
    ctx.fill();
    ctx.closePath();
  }

  function drawBricks() {
    for (let c = 0; c < brickColumnCount; c++) {
      for (let r = 0; r < brickRowCount; r++) {
        if (bricks[c][r].status === 1) {
          const brickX = c * (brickWidth + brickPadding) + brickOffsetLeft;
          const brickY = r * (brickHeight + brickPadding) + brickOffsetTop;
          bricks[c][r].x = brickX;
          bricks[c][r].y = brickY;
          ctx.beginPath();
          ctx.rect(brickX, brickY, brickWidth, brickHeight);
          ctx.fillStyle = "#e0f4e5";
          ctx.fill();
          ctx.strokeStyle = "#2e7d32";
          ctx.stroke();
          ctx.closePath();
        }
      }
    }
  }

  function drawScore() {
    scoreEl.textContent = `Puntos: ${score}`;
  }

  function drawLives() {
    vidasEl.textContent = `Vidas: ${lives}`;
  }

  function drawDims() {
    if (dimEl) dimEl.textContent = `Tamaño: ${canvas.width}x${canvas.height}`;
  }

  function collisionDetection() {
    for (let c = 0; c < brickColumnCount; c++) {
      for (let r = 0; r < brickRowCount; r++) {
        const b = bricks[c][r];
        if (b.status === 1) {
          if (
            ballX > b.x &&
            ballX < b.x + brickWidth &&
            ballY > b.y &&
            ballY < b.y + brickHeight
          ) {
            dy = -dy;
            b.status = 0;
            score += 10;
            if (score === brickRowCount * brickColumnCount * 10) {
              estadoEl.textContent = "Estado: Ganaste";
              running = false;
            }
          }
        }
      }
    }
  }

  function draw() {
    if (!running || paused) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBricks();
    drawBall();
    drawPaddle();
    drawScore();
    drawLives();
    collisionDetection();

    if (ballX + dx > canvas.width - ballRadius || ballX + dx < ballRadius) {
      dx = -dx;
    }
    if (ballY + dy < ballRadius) {
      dy = -dy;
    } else if (ballY + dy > canvas.height - ballRadius - paddleHeight) {
      if (ballX > paddleX && ballX < paddleX + paddleWidth) {
        const offset = ballX - (paddleX + paddleWidth / 2);
        dx = offset * 0.1 + dx;
        dy = -dy;
      } else if (ballY + dy > canvas.height - ballRadius) {
        lives--;
        if (!lives) {
          estadoEl.textContent = "Estado: Game Over";
          running = false;
        } else {
          resetBall();
        }
      }
    }

    if (rightPressed && paddleX < canvas.width - paddleWidth) {
      paddleX += 6;
    } else if (leftPressed && paddleX > 0) {
      paddleX -= 6;
    }

    ballX += dx;
    ballY += dy;
    requestAnimationFrame(draw);
  }

  function resetBall() {
    ballX = canvas.width / 2;
    ballY = canvas.height - 30;
    dx = 3;
    dy = -3;
    paddleX = (canvas.width - paddleWidth) / 2;
  }

  function keyDownHandler(e) {
    if (e.key === "Right" || e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
      rightPressed = true;
    } else if (e.key === "Left" || e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
      leftPressed = true;
    } else if (e.key === "p" || e.key === "P") {
      togglePause();
    }
  }

  function keyUpHandler(e) {
    if (e.key === "Right" || e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
      rightPressed = false;
    } else if (e.key === "Left" || e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
      leftPressed = false;
    }
  }

  function mouseMoveHandler(e) {
    const rect = canvas.getBoundingClientRect();
    const relativeX = e.clientX - rect.left;
    if (relativeX > 0 && relativeX < canvas.width) {
      paddleX = relativeX - paddleWidth / 2;
    }
  }

  function togglePause() {
    if (!running) return;
    paused = !paused;
    estadoEl.textContent = paused ? "Estado: Pausa" : "Estado: En juego";
    if (!paused) requestAnimationFrame(draw);
  }

  function reiniciar() {
    score = 0;
    lives = 3;
    running = true;
    paused = false;
    estadoEl.textContent = "Estado: En juego";
    initBricks();
    resetBall();
    drawScore();
    drawLives();
    drawDims();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    requestAnimationFrame(draw);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initBricks();
    draw();
    document.addEventListener("keydown", keyDownHandler);
    document.addEventListener("keyup", keyUpHandler);
    canvas.addEventListener("mousemove", mouseMoveHandler);
    btnReiniciar?.addEventListener("click", reiniciar);
    drawDims();
  });
})();
