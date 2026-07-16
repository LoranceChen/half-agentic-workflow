"use strict";

const assert = require("assert");
const { createBoard, ensurePlayableBoard, findPath, findAvailableMove, reshuffleBoard } = require("./game-core.js");

function test(name, callback) {
  callback();
  console.log(`PASS ${name}`);
}

test("creates paired boards", () => {
  const board = createBoard(4, 4, ["A", "B"], () => 0.5);
  const counts = [].concat.apply([], board).reduce((result, value) => {
    result[value] = (result[value] || 0) + 1;
    return result;
  }, {});
  Object.values(counts).forEach((count) => assert.equal(count % 2, 0));
});

test("connects adjacent matching tiles", () => {
  const board = [["A", "A"], ["B", "B"]];
  assert.ok(findPath(board, { row: 0, col: 0 }, { row: 0, col: 1 }));
});

test("connects around the outside border", () => {
  const board = [["A", "B", "A"], ["C", "B", "C"]];
  const path = findPath(board, { row: 0, col: 0 }, { row: 0, col: 2 });
  assert.ok(path);
  assert.ok(path.length <= 4);
});

test("rejects matching tiles blocked on every side", () => {
  const board = [
    ["X", "X", "X", "X", "X"],
    ["X", "A", "X", "A", "X"],
    ["X", "X", "X", "X", "X"],
  ];
  assert.equal(findPath(board, { row: 1, col: 1 }, { row: 1, col: 3 }), null);
});

test("finds a legal move", () => {
  const board = [["A", "A"], ["B", "B"]];
  assert.ok(findAvailableMove(board));
});

test("reshuffle preserves empty positions and values", () => {
  const board = [["A", null], ["B", "A"]];
  const result = reshuffleBoard(board, () => 0);
  assert.equal(result[0][1], null);
  assert.deepEqual([].concat.apply([], result).filter(Boolean).sort(), ["A", "A", "B"]);
});

test("recovers a dead board with a guaranteed legal move", () => {
  const deadBoard = [
    ["a", "b", "c", "d", "e"],
    ["f", "A", "g", "A", "h"],
    ["i", "j", "k", "l", "m"],
  ];
  assert.equal(findAvailableMove(deadBoard), null);
  const recovered = ensurePlayableBoard(deadBoard, () => 0.5, 0);
  assert.ok(findAvailableMove(recovered));
  assert.deepEqual([].concat.apply([], recovered).sort(), [].concat.apply([], deadBoard).sort());
});

console.log("All game-core tests passed.");
