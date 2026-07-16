"use strict";

const crypto = require("crypto");
const fs = require("fs");
const http = require("http");
const net = require("net");

function requestTarget() {
  return new Promise((resolve, reject) => {
    const path = "/json/new?" + encodeURIComponent("http://127.0.0.1:8000/link-game/");
    const request = http.request({ host: "127.0.0.1", port: 9222, path, method: "PUT" }, (response) => {
      let body = "";
      response.on("data", (chunk) => { body += chunk; });
      response.on("end", () => {
        if (response.statusCode >= 300) return reject(new Error(`Target creation failed: ${body}`));
        resolve(JSON.parse(body).webSocketDebuggerUrl);
      });
    });
    request.on("error", reject);
    request.end();
  });
}

function connectDebugger(url) {
  return new Promise((resolve, reject) => {
    const parsed = new URL(url);
    const socket = net.connect(Number(parsed.port), parsed.hostname);
    const key = crypto.randomBytes(16).toString("base64");
    const pending = new Map();
    let nextId = 1;
    let buffer = Buffer.alloc(0);
    let upgraded = false;

    function sendFrame(payload) {
      const data = Buffer.from(payload);
      const mask = crypto.randomBytes(4);
      let header;
      if (data.length < 126) header = Buffer.from([0x81, 0x80 | data.length]);
      else if (data.length < 65536) {
        header = Buffer.alloc(4);
        header[0] = 0x81;
        header[1] = 0xfe;
        header.writeUInt16BE(data.length, 2);
      } else throw new Error("Debugger payload too large");
      const masked = Buffer.alloc(data.length);
      for (let index = 0; index < data.length; index += 1) masked[index] = data[index] ^ mask[index % 4];
      socket.write(Buffer.concat([header, mask, masked]));
    }

    function consumeFrames() {
      while (buffer.length >= 2) {
        const opcode = buffer[0] & 0x0f;
        const masked = (buffer[1] & 0x80) !== 0;
        const lengthCode = buffer[1] & 0x7f;
        let headerLength = 2;
        let length = lengthCode;
        if (lengthCode === 126) {
          if (buffer.length < 4) return;
          length = buffer.readUInt16BE(2);
          headerLength = 4;
        } else if (lengthCode === 127) {
          if (buffer.length < 10) return;
          length = Number(buffer.readBigUInt64BE(2));
          headerLength = 10;
        }
        const maskLength = masked ? 4 : 0;
        if (buffer.length < headerLength + maskLength + length) return;
        let payload = buffer.slice(headerLength + maskLength, headerLength + maskLength + length);
        if (masked) {
          const mask = buffer.slice(headerLength, headerLength + 4);
          payload = Buffer.from(payload.map((byte, index) => byte ^ mask[index % 4]));
        }
        buffer = buffer.slice(headerLength + maskLength + length);
        if (opcode === 8) return socket.end();
        if (opcode !== 1) continue;
        const message = JSON.parse(payload.toString());
        if (message.id && pending.has(message.id)) {
          const request = pending.get(message.id);
          pending.delete(message.id);
          if (message.error) request.reject(new Error(message.error.message));
          else request.resolve(message.result);
        }
      }
    }

    socket.on("connect", () => {
      socket.write(
        `GET ${parsed.pathname} HTTP/1.1\r\nHost: ${parsed.host}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: ${key}\r\nSec-WebSocket-Version: 13\r\n\r\n`
      );
    });
    socket.on("data", (chunk) => {
      if (!upgraded) {
        const splitAt = chunk.indexOf("\r\n\r\n");
        if (splitAt < 0) return;
        if (!chunk.slice(0, splitAt).toString().includes("101")) return reject(new Error("Debugger handshake failed"));
        upgraded = true;
        buffer = chunk.slice(splitAt + 4);
        const call = (method, params) => new Promise((resolveCall, rejectCall) => {
          const id = nextId;
          nextId += 1;
          pending.set(id, { resolve: resolveCall, reject: rejectCall });
          sendFrame(JSON.stringify({ id, method, params: params || {} }));
        });
        resolve({ call, close: () => socket.end() });
      } else {
        buffer = Buffer.concat([buffer, chunk]);
      }
      consumeFrames();
    });
    socket.on("error", reject);
  });
}

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function evaluate(debuggerClient, expression) {
  const result = await debuggerClient.call("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
}

async function main() {
  const mobile = process.argv[2] === "mobile";
  const viewport = mobile ? { width: 390, height: 844, scale: 2 } : { width: 1280, height: 900, scale: 1 };
  const url = await requestTarget();
  const debuggerClient = await connectDebugger(url);
  await debuggerClient.call("Page.enable");
  await debuggerClient.call("Emulation.setDeviceMetricsOverride", {
    width: viewport.width,
    height: viewport.height,
    deviceScaleFactor: viewport.scale,
    mobile,
  });
  for (let attempt = 0; attempt < 30; attempt += 1) {
    if (await evaluate(debuggerClient, "document.readyState === 'complete'")) break;
    await delay(100);
  }
  await evaluate(debuggerClient, "document.querySelector('#startButton').click()");
  await delay(300);
  const move = JSON.parse(await evaluate(debuggerClient, "(() => { const tiles = Array.from(document.querySelectorAll('.tile')); const rows = 6; const cols = 6; const board = Array.from({ length: rows }, () => Array(cols)); tiles.forEach((tile) => { board[Number(tile.dataset.row)][Number(tile.dataset.col)] = tile.textContent; }); for (let first = 0; first < tiles.length; first += 1) { for (let second = first + 1; second < tiles.length; second += 1) { if (tiles[first].textContent !== tiles[second].textContent) continue; const a = { row: Number(tiles[first].dataset.row), col: Number(tiles[first].dataset.col) }; const b = { row: Number(tiles[second].dataset.row), col: Number(tiles[second].dataset.col) }; if (LinkGameCore.findPath(board, a, b)) return JSON.stringify({ a, b }); } } throw new Error('No legal move found'); })()"));
  await evaluate(debuggerClient, `document.querySelector('[data-row="${move.a.row}"][data-col="${move.a.col}"]').click(); document.querySelector('[data-row="${move.b.row}"][data-col="${move.b.col}"]').click()`);
  await delay(500);
  await evaluate(debuggerClient, "document.querySelector('#hintButton').click(); document.querySelector('#shuffleButton').click()");
  await delay(100);
  const state = await evaluate(debuggerClient, "JSON.stringify({tiles: document.querySelectorAll('.tile:not(.is-cleared)').length, overlayVisible: document.querySelector('#gameOverlay').classList.contains('is-visible'), score: document.querySelector('#scoreValue').textContent, remaining: document.querySelector('#remainingValue').textContent, hints: document.querySelector('#hintCount').textContent, shuffles: document.querySelector('#shuffleCount').textContent})");
  const parsedState = JSON.parse(state);
  if (parsedState.tiles !== 34 || parsedState.overlayVisible || parsedState.remaining !== "17" || parsedState.hints !== "2" || parsedState.shuffles !== "2" || Number(parsedState.score) <= 0) {
    throw new Error(`Unexpected game state: ${state}`);
  }
  const image = await debuggerClient.call("Page.captureScreenshot", { format: "png" });
  const imagePath = mobile ? "/private/tmp/link-mobile.png" : "/private/tmp/link-desktop-playing.png";
  fs.writeFileSync(imagePath, Buffer.from(image.data, "base64"));
  console.log(`PASS browser start (${viewport.width}x${viewport.height}): ${state}`);
  debuggerClient.close();
}

main().catch((error) => {
  console.error(error.stack || error.message);
  process.exitCode = 1;
});
