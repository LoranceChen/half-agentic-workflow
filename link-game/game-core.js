(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.LinkGameCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const DIRECTIONS = [
    [-1, 0],
    [0, 1],
    [1, 0],
    [0, -1],
  ];

  function shuffle(items, random = Math.random) {
    const result = items.slice();
    for (let index = result.length - 1; index > 0; index -= 1) {
      const target = Math.floor(random() * (index + 1));
      [result[index], result[target]] = [result[target], result[index]];
    }
    return result;
  }

  function createBoard(rows, cols, symbols, random = Math.random) {
    const total = rows * cols;
    if (total % 2 !== 0) throw new Error("Board size must be even");
    if (!symbols.length) throw new Error("At least one symbol is required");

    const tiles = [];
    for (let index = 0; index < total / 2; index += 1) {
      const symbol = symbols[index % symbols.length];
      tiles.push(symbol, symbol);
    }

    const randomized = shuffle(tiles, random);
    return Array.from({ length: rows }, (_, row) =>
      randomized.slice(row * cols, (row + 1) * cols)
    );
  }

  function isInsidePadded(row, col, rows, cols) {
    return row >= 0 && row <= rows + 1 && col >= 0 && col <= cols + 1;
  }

  function canOccupy(board, row, col, end) {
    if (row === end.row && col === end.col) return true;
    if (row === 0 || col === 0 || row === board.length + 1 || col === board[0].length + 1) {
      return true;
    }
    return board[row - 1][col - 1] == null;
  }

  function simplifyPath(path) {
    if (path.length < 3) return path;
    const points = [path[0]];
    for (let index = 1; index < path.length - 1; index += 1) {
      const previous = path[index - 1];
      const current = path[index];
      const next = path[index + 1];
      const sameRow = previous.row === current.row && current.row === next.row;
      const sameCol = previous.col === current.col && current.col === next.col;
      if (!sameRow && !sameCol) points.push(current);
    }
    points.push(path[path.length - 1]);
    return points;
  }

  function findPath(board, first, second) {
    const rows = board.length;
    const cols = board[0].length;
    if (
      first.row === second.row && first.col === second.col ||
      board[first.row][first.col] == null ||
      board[first.row][first.col] !== board[second.row][second.col]
    ) {
      return null;
    }

    const start = { row: first.row + 1, col: first.col + 1 };
    const end = { row: second.row + 1, col: second.col + 1 };
    const queue = [];
    const visited = new Map();

    DIRECTIONS.forEach(([rowDelta, colDelta], direction) => {
      const row = start.row + rowDelta;
      const col = start.col + colDelta;
      if (!isInsidePadded(row, col, rows, cols) || !canOccupy(board, row, col, end)) return;
      queue.push({ row, col, direction, turns: 0, path: [start, { row, col }] });
      visited.set(`${row},${col},${direction}`, 0);
    });

    for (let head = 0; head < queue.length; head += 1) {
      const state = queue[head];
      if (state.row === end.row && state.col === end.col) return simplifyPath(state.path);

      DIRECTIONS.forEach(([rowDelta, colDelta], direction) => {
        const turns = state.turns + (direction === state.direction ? 0 : 1);
        if (turns > 2) return;
        const row = state.row + rowDelta;
        const col = state.col + colDelta;
        if (!isInsidePadded(row, col, rows, cols) || !canOccupy(board, row, col, end)) return;

        const key = `${row},${col},${direction}`;
        if (visited.has(key) && visited.get(key) <= turns) return;
        visited.set(key, turns);
        queue.push({
          row,
          col,
          direction,
          turns,
          path: state.path.concat({ row, col }),
        });
      });
    }
    return null;
  }

  function findAvailableMove(board) {
    const groups = new Map();
    board.forEach((row, rowIndex) => {
      row.forEach((value, colIndex) => {
        if (value == null) return;
        if (!groups.has(value)) groups.set(value, []);
        groups.get(value).push({ row: rowIndex, col: colIndex });
      });
    });

    for (const positions of groups.values()) {
      for (let first = 0; first < positions.length; first += 1) {
        for (let second = first + 1; second < positions.length; second += 1) {
          const path = findPath(board, positions[first], positions[second]);
          if (path) return { first: positions[first], second: positions[second], path };
        }
      }
    }
    return null;
  }

  function reshuffleBoard(board, random = Math.random) {
    const positions = [];
    const values = [];
    board.forEach((row, rowIndex) => {
      row.forEach((value, colIndex) => {
        if (value != null) {
          positions.push({ row: rowIndex, col: colIndex });
          values.push(value);
        }
      });
    });
    const shuffled = shuffle(values, random);
    const result = board.map((row) => row.slice());
    positions.forEach((position, index) => {
      result[position.row][position.col] = shuffled[index];
    });
    return result;
  }

  function forceAvailableMove(board, random = Math.random) {
    const positions = [];
    const values = [];
    board.forEach((row, rowIndex) => {
      row.forEach((value, colIndex) => {
        if (value != null) {
          positions.push({ row: rowIndex, col: colIndex });
          values.push(value);
        }
      });
    });

    let adjacentIndex = -1;
    for (let first = 0; first < positions.length && adjacentIndex === -1; first += 1) {
      for (let second = first + 1; second < positions.length; second += 1) {
        const distance = Math.abs(positions[first].row - positions[second].row) + Math.abs(positions[first].col - positions[second].col);
        if (distance === 1) {
          adjacentIndex = second;
          break;
        }
      }
    }
    if (adjacentIndex === -1) return board.map((row) => row.slice());

    const counts = new Map();
    values.forEach((value) => counts.set(value, (counts.get(value) || 0) + 1));
    const pairedValue = Array.from(counts.keys()).find((value) => counts.get(value) >= 2);
    if (pairedValue == null) return board.map((row) => row.slice());

    const remainingValues = values.slice();
    for (let index = remainingValues.length - 1, removed = 0; index >= 0 && removed < 2; index -= 1) {
      if (remainingValues[index] === pairedValue) {
        remainingValues.splice(index, 1);
        removed += 1;
      }
    }
    const orderedPositions = [positions[0], positions[adjacentIndex]].concat(
      positions.filter((_, index) => index !== 0 && index !== adjacentIndex)
    );
    const orderedValues = [pairedValue, pairedValue].concat(shuffle(remainingValues, random));
    const result = board.map((row) => row.slice());
    orderedPositions.forEach((position, index) => {
      result[position.row][position.col] = orderedValues[index];
    });
    return result;
  }

  function reshuffleToPlayableBoard(board, random = Math.random, attempts = 20) {
    for (let attempt = 0; attempt < attempts; attempt += 1) {
      const candidate = reshuffleBoard(board, random);
      if (findAvailableMove(candidate)) return candidate;
    }
    return forceAvailableMove(board, random);
  }

  function ensurePlayableBoard(board, random = Math.random, attempts = 20) {
    if (findAvailableMove(board)) return board.map((row) => row.slice());
    return reshuffleToPlayableBoard(board, random, attempts);
  }

  return { createBoard, ensurePlayableBoard, findPath, reshuffleToPlayableBoard, findAvailableMove, reshuffleBoard, shuffle };
});
