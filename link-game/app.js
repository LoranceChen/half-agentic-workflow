(function () {
  "use strict";

  const { createBoard, ensurePlayableBoard, findPath, findAvailableMove, reshuffleToPlayableBoard } = window.LinkGameCore;
  const SYMBOLS = ["🍊", "🍋", "🍎", "🍐", "🍇", "🍓", "🥝", "🍑", "🍒", "🍉", "🥭", "🫐", "🥥", "🍍", "🍈"];
  const LEVELS = {
    easy: { label: "悠闲", rows: 6, cols: 6, seconds: 100 },
    normal: { label: "经典", rows: 8, cols: 8, seconds: 130 },
    hard: { label: "挑战", rows: 8, cols: 10, seconds: 150 },
  };

  const elements = {
    board: document.querySelector("#board"),
    boardFrame: document.querySelector("#boardFrame"),
    linkLayer: document.querySelector("#linkLayer"),
    overlay: document.querySelector("#gameOverlay"),
    overlayTitle: document.querySelector("#overlayTitle"),
    overlayScore: document.querySelector("#overlayScore"),
    difficultyPicker: document.querySelector("#difficultyPicker"),
    startButton: document.querySelector("#startButton"),
    timeValue: document.querySelector("#timeValue"),
    timeBar: document.querySelector("#timeBar"),
    scoreValue: document.querySelector("#scoreValue"),
    remainingValue: document.querySelector("#remainingValue"),
    hintButton: document.querySelector("#hintButton"),
    hintCount: document.querySelector("#hintCount"),
    shuffleButton: document.querySelector("#shuffleButton"),
    shuffleCount: document.querySelector("#shuffleCount"),
    restartButton: document.querySelector("#restartButton"),
    soundButton: document.querySelector("#soundButton"),
    statusLine: document.querySelector("#statusLine"),
    levelLabel: document.querySelector("#levelLabel"),
    progressDots: document.querySelector("#progressDots"),
  };

  let selectedLevel = "easy";
  let board = [];
  let selected = null;
  let score = 0;
  let remainingPairs = 0;
  let timeLeft = 0;
  let timer = null;
  let playing = false;
  let hints = 3;
  let shuffles = 3;
  let soundEnabled = true;
  let audioContext = null;

  function setStatus(message) {
    elements.statusLine.textContent = message;
  }

  function playTone(frequency, duration = 0.08) {
    if (!soundEnabled) return;
    try {
      if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.frequency.value = frequency;
      oscillator.type = "sine";
      gain.gain.setValueAtTime(0.08, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start();
      oscillator.stop(audioContext.currentTime + duration);
    } catch (_) {
      soundEnabled = false;
    }
  }

  function formatTime(seconds) {
    return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  }

  function updateStats() {
    const level = LEVELS[selectedLevel];
    elements.timeValue.textContent = formatTime(timeLeft);
    elements.scoreValue.textContent = score.toLocaleString("zh-CN");
    elements.remainingValue.textContent = remainingPairs;
    elements.hintCount.textContent = hints;
    elements.shuffleCount.textContent = shuffles;
    elements.levelLabel.textContent = level.label;
    elements.hintButton.disabled = !playing || hints === 0;
    elements.shuffleButton.disabled = !playing || shuffles === 0;
    const ratio = level.seconds ? timeLeft / level.seconds : 1;
    elements.timeBar.style.transform = `scaleX(${Math.max(0, ratio)})`;
    elements.timeBar.classList.toggle("is-low", ratio < 0.25);
  }

  function updateProgress() {
    const totalPairs = LEVELS[selectedLevel].rows * LEVELS[selectedLevel].cols / 2;
    const completed = totalPairs - remainingPairs;
    elements.progressDots.innerHTML = "";
    for (let index = 0; index < 5; index += 1) {
      const dot = document.createElement("i");
      dot.classList.toggle("is-active", completed / totalPairs > index / 5);
      elements.progressDots.append(dot);
    }
  }

  function tileAt(position) {
    return elements.board.querySelector(`[data-row="${position.row}"][data-col="${position.col}"]`);
  }

  function renderBoard() {
    const level = LEVELS[selectedLevel];
    elements.board.style.setProperty("--rows", level.rows);
    elements.board.style.setProperty("--cols", level.cols);
    elements.board.innerHTML = "";
    board.forEach((row, rowIndex) => {
      row.forEach((symbol, colIndex) => {
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = `tile${symbol == null ? " is-cleared" : ""}`;
        tile.dataset.row = rowIndex;
        tile.dataset.col = colIndex;
        tile.setAttribute("role", "gridcell");
        tile.setAttribute("aria-label", symbol == null ? "已消除" : `水果 ${symbol}`);
        tile.textContent = symbol || "";
        elements.board.append(tile);
      });
    });
    requestAnimationFrame(positionLinkLayer);
  }

  function positionLinkLayer() {
    const boardRect = elements.board.getBoundingClientRect();
    const frameRect = elements.boardFrame.getBoundingClientRect();
    elements.linkLayer.style.left = `${boardRect.left - frameRect.left}px`;
    elements.linkLayer.style.top = `${boardRect.top - frameRect.top}px`;
    elements.linkLayer.setAttribute("width", boardRect.width);
    elements.linkLayer.setAttribute("height", boardRect.height);
    elements.linkLayer.setAttribute("viewBox", `0 0 ${boardRect.width} ${boardRect.height}`);
  }

  function showPath(path) {
    positionLinkLayer();
    const level = LEVELS[selectedLevel];
    const rect = elements.board.getBoundingClientRect();
    const gap = parseFloat(getComputedStyle(elements.board).gap) || 0;
    const cellWidth = (rect.width + gap) / level.cols;
    const cellHeight = (rect.height + gap) / level.rows;
    const points = path.map((point) => {
      const x = (point.col - 0.5) * cellWidth - gap / 2;
      const y = (point.row - 0.5) * cellHeight - gap / 2;
      return `${x},${y}`;
    }).join(" ");
    elements.linkLayer.innerHTML = `<polyline class="link-path" points="${points}"></polyline>`;
    window.setTimeout(() => { elements.linkLayer.innerHTML = ""; }, 280);
  }

  function ensureMoveAvailable() {
    if (remainingPairs === 0 || findAvailableMove(board)) return;
    board = reshuffleToPlayableBoard(board);
    renderBoard();
    setStatus("棋盘已整理出可连接图案");
  }

  function clearSelection() {
    if (selected) {
      const tile = tileAt(selected);
      if (tile) tile.classList.remove("is-selected");
    }
    selected = null;
  }

  function handleTileClick(event) {
    const tile = event.target.closest(".tile");
    if (!tile || !playing || tile.classList.contains("is-cleared")) return;
    const position = { row: Number(tile.dataset.row), col: Number(tile.dataset.col) };

    if (!selected) {
      selected = position;
      tile.classList.add("is-selected");
      playTone(440, 0.05);
      return;
    }

    if (selected.row === position.row && selected.col === position.col) {
      clearSelection();
      return;
    }

    const firstTile = tileAt(selected);
    const path = findPath(board, selected, position);
    if (!path) {
      if (firstTile) firstTile.classList.add("is-error");
      tile.classList.add("is-error");
      window.setTimeout(() => {
        if (firstTile) firstTile.classList.remove("is-error", "is-selected");
        tile.classList.remove("is-error");
      }, 280);
      selected = position;
      tile.classList.add("is-selected");
      playTone(180, 0.09);
      setStatus("这两个图案暂时无法连接");
      return;
    }

    showPath(path);
    if (firstTile) {
      firstTile.classList.remove("is-selected");
      firstTile.classList.add("is-match");
    }
    tile.classList.add("is-match");
    board[selected.row][selected.col] = null;
    board[position.row][position.col] = null;
    selected = null;
    remainingPairs -= 1;
    score += 100 + Math.max(0, timeLeft) * 2;
    playTone(720, 0.12);
    updateStats();
    updateProgress();
    setStatus("漂亮的一对！");

    window.setTimeout(() => {
      if (firstTile) firstTile.classList.add("is-cleared");
      tile.classList.add("is-cleared");
      if (firstTile) firstTile.classList.remove("is-match");
      tile.classList.remove("is-match");
      if (remainingPairs === 0) finishGame(true);
      else ensureMoveAvailable();
    }, 270);
  }

  function startTimer() {
    window.clearInterval(timer);
    timer = window.setInterval(() => {
      timeLeft -= 1;
      updateStats();
      if (timeLeft <= 0) finishGame(false);
    }, 1000);
  }

  function createPlayableBoard() {
    const level = LEVELS[selectedLevel];
    return ensurePlayableBoard(createBoard(level.rows, level.cols, SYMBOLS));
  }

  function startGame() {
    const level = LEVELS[selectedLevel];
    board = createPlayableBoard();
    selected = null;
    score = 0;
    remainingPairs = level.rows * level.cols / 2;
    timeLeft = level.seconds;
    hints = 3;
    shuffles = 3;
    playing = true;
    elements.overlay.classList.remove("is-visible");
    renderBoard();
    updateStats();
    updateProgress();
    startTimer();
    setStatus(`${level.label}关卡进行中`);
  }

  function finishGame(won) {
    playing = false;
    window.clearInterval(timer);
    clearSelection();
    elements.overlayTitle.textContent = won ? "丰收完成" : "今日打烊";
    elements.overlayScore.textContent = `本局得分 ${score.toLocaleString("zh-CN")}`;
    elements.startButton.innerHTML = `${won ? "再来一局" : "重新挑战"} <span aria-hidden="true">→</span>`;
    elements.overlay.classList.add("is-visible");
    updateStats();
    setStatus(won ? "全部配对完成" : "时间到");
    playTone(won ? 880 : 150, 0.2);
  }

  function showHint() {
    if (!playing || hints <= 0) return;
    const move = findAvailableMove(board);
    if (!move) return;
    hints -= 1;
    const tiles = [tileAt(move.first), tileAt(move.second)];
    tiles.forEach((tile) => { if (tile) tile.classList.add("is-hint"); });
    window.setTimeout(() => tiles.forEach((tile) => { if (tile) tile.classList.remove("is-hint"); }), 1500);
    updateStats();
    setStatus("有一对果实在闪烁");
  }

  function shuffleRemaining() {
    if (!playing || shuffles <= 0) return;
    clearSelection();
    board = reshuffleToPlayableBoard(board);
    shuffles -= 1;
    renderBoard();
    updateStats();
    setStatus("剩余果实已重新排列");
    playTone(320, 0.1);
  }

  elements.board.addEventListener("click", handleTileClick);
  elements.startButton.addEventListener("click", startGame);
  elements.hintButton.addEventListener("click", showHint);
  elements.shuffleButton.addEventListener("click", shuffleRemaining);
  elements.restartButton.addEventListener("click", () => {
    if (playing && !window.confirm("重新开始当前关卡？")) return;
    startGame();
  });
  elements.soundButton.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    elements.soundButton.classList.toggle("is-muted", !soundEnabled);
    elements.soundButton.setAttribute("aria-label", soundEnabled ? "关闭音效" : "开启音效");
    elements.soundButton.querySelector("span").textContent = soundEnabled ? "♪" : "×";
    if (soundEnabled) playTone(520, 0.08);
  });
  elements.difficultyPicker.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-level]");
    if (!button) return;
    selectedLevel = button.dataset.level;
    elements.difficultyPicker.querySelectorAll("button").forEach((item) =>
      item.classList.toggle("is-active", item === button)
    );
    const level = LEVELS[selectedLevel];
    timeLeft = level.seconds;
    elements.levelLabel.textContent = level.label;
    updateStats();
  });
  window.addEventListener("resize", positionLinkLayer);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && playing) setStatus("游戏仍在计时");
  });

  elements.difficultyPicker.querySelector('[data-level="easy"]').classList.add("is-active");
  timeLeft = LEVELS.easy.seconds;
  updateStats();
  updateProgress();
})();
