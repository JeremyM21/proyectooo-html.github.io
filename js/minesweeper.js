// Buscaminas simple 10x10 con 15 minas y primer clic seguro
(function () {
  const BOARD_SIZE = 10;
  const MINES_COUNT = 15;

  const tableroEl = document.getElementById("ms-tablero");
  const minasEl = document.getElementById("ms-minas");
  const tiempoEl = document.getElementById("ms-tiempo");
  const estadoEl = document.getElementById("ms-estado");
  const btnReiniciar = document.getElementById("ms-reiniciar");

  let board = [];
  let firstClick = true;
  let minasRestantes = MINES_COUNT;
  let reveladas = 0;
  let timerId = null;
  let startTime = null;
  let gameOver = false;

  function crearTableroVacio() {
    board = Array.from({ length: BOARD_SIZE }, () =>
      Array.from({ length: BOARD_SIZE }, () => ({
        mine: false,
        revealed: false,
        flagged: false,
        adjacent: 0
      }))
    );
  }

  function colocarMinas(safeRow, safeCol) {
    let colocadas = 0;
    while (colocadas < MINES_COUNT) {
      const r = Math.floor(Math.random() * BOARD_SIZE);
      const c = Math.floor(Math.random() * BOARD_SIZE);
      if ((r === safeRow && c === safeCol) || board[r][c].mine) continue;
      board[r][c].mine = true;
      colocadas++;
    }
  }

  function contarMinas() {
    const dirs = [
      [-1, -1],
      [-1, 0],
      [-1, 1],
      [0, -1],
      [0, 1],
      [1, -1],
      [1, 0],
      [1, 1]
    ];
    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE; c++) {
        let count = 0;
        dirs.forEach(([dr, dc]) => {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < BOARD_SIZE && nc >= 0 && nc < BOARD_SIZE && board[nr][nc].mine) {
            count++;
          }
        });
        board[r][c].adjacent = count;
      }
    }
  }

  function renderTablero() {
    tableroEl.innerHTML = "";
    tableroEl.style.gridTemplateColumns = `repeat(${BOARD_SIZE}, 32px)`;
    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE; c++) {
        const cellBtn = document.createElement("button");
        cellBtn.className = "ms-cell";
        cellBtn.setAttribute("data-row", r);
        cellBtn.setAttribute("data-col", c);
        cellBtn.addEventListener("click", onCellClick);
        cellBtn.addEventListener("contextmenu", onCellRightClick);
        tableroEl.appendChild(cellBtn);
      }
    }
  }

  function onCellClick(e) {
    if (gameOver) return;
    const r = Number(e.currentTarget.getAttribute("data-row"));
    const c = Number(e.currentTarget.getAttribute("data-col"));
    if (firstClick) {
      generarTableroSeguro(r, c);
      iniciarTimer();
      firstClick = false;
    }
    revelarCelda(r, c);
  }

  function onCellRightClick(e) {
    e.preventDefault();
    if (gameOver || firstClick) return;
    const r = Number(e.currentTarget.getAttribute("data-row"));
    const c = Number(e.currentTarget.getAttribute("data-col"));
    const cell = board[r][c];
    if (cell.revealed) return;
    cell.flagged = !cell.flagged;
    minasRestantes += cell.flagged ? -1 : 1;
    actualizarContadores();
    dibujarCelda(r, c);
  }

  function generarTableroSeguro(safeRow, safeCol) {
    crearTableroVacio();
    colocarMinas(safeRow, safeCol);
    contarMinas();
    renderTablero();
  }

  function revelarCelda(r, c) {
    const cell = board[r][c];
    if (cell.revealed || cell.flagged) return;
    cell.revealed = true;
    reveladas++;
    dibujarCelda(r, c);
    if (cell.mine) {
      terminarJuego(false);
      return;
    }
    if (cell.adjacent === 0) {
      expandirCeros(r, c);
    }
    if (reveladas === BOARD_SIZE * BOARD_SIZE - MINES_COUNT) {
      terminarJuego(true);
    }
  }

  function expandirCeros(r, c) {
    const queue = [[r, c]];
    const dirs = [
      [-1, -1],
      [-1, 0],
      [-1, 1],
      [0, -1],
      [0, 1],
      [1, -1],
      [1, 0],
      [1, 1]
    ];
    while (queue.length) {
      const [cr, cc] = queue.pop();
      dirs.forEach(([dr, dc]) => {
        const nr = cr + dr;
        const nc = cc + dc;
        if (nr < 0 || nr >= BOARD_SIZE || nc < 0 || nc >= BOARD_SIZE) return;
        const nCell = board[nr][nc];
        if (nCell.revealed || nCell.flagged) return;
        nCell.revealed = true;
        reveladas++;
        dibujarCelda(nr, nc);
        if (nCell.adjacent === 0) queue.push([nr, nc]);
      });
    }
  }

  function dibujarCelda(r, c) {
    const idx = r * BOARD_SIZE + c;
    const btn = tableroEl.children[idx];
    const cell = board[r][c];
    btn.textContent = "";
    btn.classList.remove("revealed", "mine");
    if (cell.revealed) {
      btn.classList.add("revealed");
      if (cell.mine) {
        btn.textContent = "💣";
        btn.classList.add("mine");
      } else if (cell.adjacent > 0) {
        btn.textContent = cell.adjacent;
      }
    } else if (cell.flagged) {
      btn.textContent = "🚩";
    }
  }

  function terminarJuego(gano) {
    gameOver = true;
    detenerTimer();
    estadoEl.textContent = gano ? "Estado: Ganaste" : "Estado: Game Over";
    if (!gano) {
      // Revelar minas
      for (let r = 0; r < BOARD_SIZE; r++) {
        for (let c = 0; c < BOARD_SIZE; c++) {
          if (board[r][c].mine) {
            board[r][c].revealed = true;
            dibujarCelda(r, c);
          }
        }
      }
    }
  }

  function actualizarContadores() {
    minasEl.textContent = `Minas restantes: ${minasRestantes}`;
  }

  function iniciarTimer() {
    startTime = Date.now();
    timerId = setInterval(() => {
      const seconds = Math.floor((Date.now() - startTime) / 1000);
      tiempoEl.textContent = `Tiempo: ${seconds}s`;
    }, 1000);
  }

  function detenerTimer() {
    if (timerId) clearInterval(timerId);
    timerId = null;
  }

  function reiniciar() {
    detenerTimer();
    firstClick = true;
    minasRestantes = MINES_COUNT;
    reveladas = 0;
    gameOver = false;
    tiempoEl.textContent = "Tiempo: 0s";
    estadoEl.textContent = "Estado: En juego";
    actualizarContadores();
    crearTableroVacio();
    renderTablero();
  }

  document.addEventListener("DOMContentLoaded", () => {
    reiniciar();
    btnReiniciar?.addEventListener("click", reiniciar);
  });
})();
