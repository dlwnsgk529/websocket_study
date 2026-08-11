const http = require('http');
const { WebSocketServer } = require('ws');

const server = http.createServer();
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  console.log('웹소켓 클라이언트가 연결됐어요!');
});

server.listen(3000, () => {
  console.log('서버가 얼렸어요!');
});
