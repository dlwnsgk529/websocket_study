const express = require('express');
const http = require('http');
const WebSocket = require('ws');

const app = express();
const server = http.createServer({ server });
const wss = new WebSocket.Server({ server });

wss.on('connection', (ws) => {});

app.listen(3000, () => {
  console.log('서버가 얼렸어요!');
});
