(() => {
  "use strict";

  const GRID_SIZE = 24;
  const BOARD_SIZE = 600;
  const CELL_SIZE = BOARD_SIZE / GRID_SIZE;
  const TICK_MS = 115;

  const DIRECTIONS = {
    ArrowUp: { x: 0, y: -1 },
    KeyW: { x: 0, y: -1 },
    ArrowDown: { x: 0, y: 1 },
    KeyS: { x: 0, y: 1 },
    ArrowLeft: { x: -1, y: 0 },
    KeyA: { x: -1, y: 0 },
    ArrowRight: { x: 1, y: 0 },
    KeyD: { x: 1, y: 0 },
  };

  const COLORS = {
    board: "#e9eee9",
    grid: "#d8e0da",
    snake: "#1c8b5a",
    head: "#0e593a",
    eye: "#f8fbf9",
    food: "#c94343",
    foodHighlight: "#f1b0a8",
    leaf: "#52705c",
  };

  const game = document.querySelector(".game");
  const canvas = document.querySelector("#game-canvas");
  const context = canvas.getContext("2d");
  const overlay = document.querySelector("#game-overlay");
  const status = document.querySelector("#game-status");
  const stateLabel = document.querySelector("#state-label");
  const scoreElement = document.querySelector("#score");
  const startButton = document.querySelector("#start-button");
  const startLabel = document.querySelector("#start-label");

  let snake = [];
  let food = null;
  let direction = { x: 1, y: 0 };
  let pendingDirection = direction;
  let acceptedTurn = false;
  let score = 0;
  let timerId = null;
  let state = "idle";
  let pointerStart = null;

  function configureCanvas() {
    const ratio = Math.max(1, window.devicePixelRatio || 1);
    canvas.width = BOARD_SIZE * ratio;
    canvas.height = BOARD_SIZE * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function resetGame() {
    const center = Math.floor(GRID_SIZE / 2);
    snake = [
      { x: center + 1, y: center },
      { x: center, y: center },
      { x: center - 1, y: center },
      { x: center - 2, y: center },
    ];
    direction = { x: 1, y: 0 };
    pendingDirection = direction;
    acceptedTurn = false;
    score = 0;
    scoreElement.textContent = String(score);
    food = createFood();
  }

  function createFood() {
    const occupied = new Set(snake.map(({ x, y }) => `${x},${y}`));
    const availableCells = [];

    for (let y = 0; y < GRID_SIZE; y += 1) {
      for (let x = 0; x < GRID_SIZE; x += 1) {
        if (!occupied.has(`${x},${y}`)) {
          availableCells.push({ x, y });
        }
      }
    }

    if (availableCells.length === 0) {
      return null;
    }

    return availableCells[Math.floor(Math.random() * availableCells.length)];
  }

  function startGame() {
    stopTimer();
    resetGame();
    setState("running");
    draw();
    canvas.focus();
    timerId = window.setInterval(step, TICK_MS);
  }

  function stopTimer() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function setState(nextState, message = "") {
    state = nextState;
    game.dataset.state = nextState;

    if (nextState === "running") {
      overlay.hidden = true;
      stateLabel.textContent = "游戏进行中";
      return;
    }

    overlay.hidden = false;
    if (nextState === "game-over") {
      status.textContent = message || `游戏结束 · ${score} 分`;
      stateLabel.textContent = "游戏结束";
      startLabel.textContent = "重新开始";
    } else {
      status.textContent = "准备好了吗？";
      stateLabel.textContent = "等待开始";
      startLabel.textContent = "开始游戏";
    }
  }

  function step() {
    direction = pendingDirection;
    acceptedTurn = false;

    const head = snake[0];
    const nextHead = {
      x: head.x + direction.x,
      y: head.y + direction.y,
    };
    const ateFood = food !== null && sameCell(nextHead, food);
    const bodyToCheck = ateFood ? snake : snake.slice(0, -1);

    if (hitsWall(nextHead) || bodyToCheck.some((part) => sameCell(part, nextHead))) {
      endGame();
      return;
    }

    snake.unshift(nextHead);

    if (ateFood) {
      score += 10;
      scoreElement.textContent = String(score);
      food = createFood();

      if (food === null) {
        endGame("完美通关！");
        return;
      }
    } else {
      snake.pop();
    }

    draw();
  }

  function endGame(message = "") {
    stopTimer();
    setState("game-over", message);
    draw();
  }

  function hitsWall(cell) {
    return cell.x < 0 || cell.x >= GRID_SIZE || cell.y < 0 || cell.y >= GRID_SIZE;
  }

  function sameCell(first, second) {
    return first.x === second.x && first.y === second.y;
  }

  function requestDirection(nextDirection) {
    if (state !== "running" || acceptedTurn) {
      return;
    }

    const isSameDirection =
      direction.x === nextDirection.x && direction.y === nextDirection.y;
    const isOpposite =
      direction.x + nextDirection.x === 0 && direction.y + nextDirection.y === 0;

    if (!isSameDirection && !isOpposite) {
      pendingDirection = nextDirection;
      acceptedTurn = true;
    }
  }

  function draw() {
    drawBoard();
    drawFood();
    snake.forEach((part, index) => drawSnakePart(part, index === 0));
  }

  function drawBoard() {
    context.fillStyle = COLORS.board;
    context.fillRect(0, 0, BOARD_SIZE, BOARD_SIZE);
    context.strokeStyle = COLORS.grid;
    context.lineWidth = 1;
    context.beginPath();

    for (let index = 1; index < GRID_SIZE; index += 1) {
      const position = index * CELL_SIZE + 0.5;
      context.moveTo(position, 0);
      context.lineTo(position, BOARD_SIZE);
      context.moveTo(0, position);
      context.lineTo(BOARD_SIZE, position);
    }

    context.stroke();
  }

  function drawSnakePart(part, isHead) {
    const inset = 2.5;
    const x = part.x * CELL_SIZE + inset;
    const y = part.y * CELL_SIZE + inset;
    const size = CELL_SIZE - inset * 2;

    context.fillStyle = isHead ? COLORS.head : COLORS.snake;
    context.beginPath();
    context.roundRect(x, y, size, size, isHead ? 6 : 4);
    context.fill();

    if (isHead) {
      drawEyes(part);
    }
  }

  function drawEyes(head) {
    const centerX = head.x * CELL_SIZE + CELL_SIZE / 2;
    const centerY = head.y * CELL_SIZE + CELL_SIZE / 2;
    const perpendicular = { x: -direction.y, y: direction.x };
    const forward = { x: direction.x * 5, y: direction.y * 5 };

    context.fillStyle = COLORS.eye;
    [-1, 1].forEach((side) => {
      context.beginPath();
      context.arc(
        centerX + forward.x + perpendicular.x * side * 5,
        centerY + forward.y + perpendicular.y * side * 5,
        2.2,
        0,
        Math.PI * 2,
      );
      context.fill();
    });
  }

  function drawFood() {
    if (food === null) {
      return;
    }

    const centerX = food.x * CELL_SIZE + CELL_SIZE / 2;
    const centerY = food.y * CELL_SIZE + CELL_SIZE / 2 + 1;

    context.fillStyle = COLORS.food;
    context.beginPath();
    context.arc(centerX, centerY, CELL_SIZE * 0.3, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = COLORS.foodHighlight;
    context.beginPath();
    context.arc(centerX - 3, centerY - 3, 2, 0, Math.PI * 2);
    context.fill();

    context.strokeStyle = COLORS.leaf;
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(centerX, centerY - 7);
    context.quadraticCurveTo(centerX + 3, centerY - 12, centerX + 7, centerY - 11);
    context.stroke();
  }

  function handleKeydown(event) {
    const nextDirection = DIRECTIONS[event.code];
    if (!nextDirection) {
      return;
    }

    event.preventDefault();
    requestDirection(nextDirection);
  }

  function handlePointerDown(event) {
    pointerStart = { x: event.clientX, y: event.clientY };
  }

  function handlePointerUp(event) {
    if (pointerStart === null) {
      return;
    }

    const deltaX = event.clientX - pointerStart.x;
    const deltaY = event.clientY - pointerStart.y;
    pointerStart = null;

    if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < 24) {
      return;
    }

    requestDirection(
      Math.abs(deltaX) > Math.abs(deltaY)
        ? { x: Math.sign(deltaX), y: 0 }
        : { x: 0, y: Math.sign(deltaY) },
    );
  }

  startButton.addEventListener("click", startGame);
  document.addEventListener("keydown", handleKeydown, { passive: false });
  canvas.addEventListener("pointerdown", handlePointerDown);
  canvas.addEventListener("pointerup", handlePointerUp);
  canvas.addEventListener("pointercancel", () => {
    pointerStart = null;
  });

  configureCanvas();
  resetGame();
  setState("idle");
  draw();
})();
