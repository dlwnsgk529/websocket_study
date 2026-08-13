const http = require('http'); // node.js의 http 모듈 가져오기
const { WebSocketServer } = require('ws'); // ws라는 외부 라이브러리에서 WebSocketServer 가져오기 (구조 분해)

const server = http.createServer(); // http 서버 객체 생성
const wss = new WebSocketServer({ server }); // WebSocket 서버 생성. http 서버를 사용해 WebSocket 서버도 운영

wss.on('connection', (ws) => {
  ws.on('message', (data) => { // 메시지 받았을 때 발생하는 이벤트
    const msg = JSON.parse(data);
    console.log(msg);
    wss.clients.forEach((socket) => { // 현재 접속한 모든 client 하나씩 검사
      if (socket === ws) return; // 지금 클라이언트가 메시지를 보낸 본인인지 확인. 본인이면 건너뜀
      socket.send(JSON.stringify(msg)); // 본인이 아니면 이 client에게 메시지 보냄 (다시 문자열)
    });
  });
});

server.listen(3000, () => { // 서버 실행
  console.log('서버가 얼렸어요!');
});
