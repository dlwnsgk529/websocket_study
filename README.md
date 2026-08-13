# websocket_study
WebSocket 개인 공부
## WebSocket이 뭔가요?

- 기존 서버와 유저 데이터 통신 ⇒ 유저 쪽에서 HTTP 요청, 서버는 데이터 답변
    - 특징 : 서버가 먼저 데이터를 주지 않음. 먼저 요청을 보내야만 답변이 옴.
    - 실시간으로 계속 데이터 갱신할 때 비효율적임
        - 예시: 코인거래소 사이트에서 2초마다 갱신된 코인 가격을 보여줘야함 ⇒ 2초마다 가격 가져오라고 http 요청해야함.
        - 비효율적임. 2초마다 요청 보내고 받는 것 보다 그냥 2초마다 서버에서 보내주는 게 더 효율적.
    - 대안 1 : **Server-Sent Event**
        - Http 통신을 종료 안 하고 계속 유지. 그러면 서버가 계속 데이터 쏘아줄 수 있음.
        - 하지만 이렇게 하면 서버가 일방적으로 메시지를 보낼 수가 있다는 것이 단점 (듣기만 가능)
    - 대안 2 : **WebSocket**
        - TCP 연결 기반으로 양방향 통신 가능.
        1. 유저가 서버한테 http 요청 보냄. (WebSocket 연결 하자!)
        2. 서버가 허락. http요청을 웹소켓으로 업그레이드
        3. 실시간 통신 가능

---

## WebSocket 실습

### 백엔드

- 베이스 코드
    
    ```tsx
    const http = require('http'); // node.js의 http 모듈 가져오기
    const { WebSocketServer } = require('ws'); // ws라는 외부 라이브러리에서 WebSocketServer 가져오기 (구조 분해)
    
    const server = http.createServer(); // http 서버 객체 생성
    const wss = new WebSocketServer({ server }); // WebSocket 서버 생성. http 서버를 사용해 WebSocket 서버도 운영
    
    wss.on('connection', (ws) => { // 이벤트 리스너 등록.
      // 새롭게 연결된 클라이언트와 통신하기 위한 WebSocket 객체가 ws로 전달
      // 클라이언트가 연결될 때 실행될 코드
      console.log('웹소켓 클라이언트가 연결됐어요!');
    });
    
    server.listen(3000, () => { // 서버 실행
      console.log('서버가 얼렸어요!');
    });
    
    ```
    
    1. http 모듈 가져오기
    2. WebSocketServer 가져오기
    3. http 서버 객체 생성
    4. 해당 서버 객체 위에 WebSocketServer 생성
    5. connection 이벤트 리스너 등록
    6. 3000번 포트에 서버 실행
    - 서버 열렸어요!
    - 클라이언트 ws://localhost:3000 접속
    - WebSocket Connection 이벤트 발생
    - 웹소켓 클라이언트가 연결 됐어요!
- 클라이언트로부터 메시지 받았을 때 메시지 처리
    
    ```tsx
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
    ```
    
    - WebSocket은 문자열로만 데이터를 송수신해서 JSON.stringify (문자열화/직렬화)와 JSON.parse(객체화/역직렬화)를 해서 데이터 송수신함.
    - wss는 웹소켓 서버, ws는 웹소켓
    - `wss.clients` 는 웹소켓에 연결되어있는 클라이언트들을 나타냄.
        - 잘 활용하면 연결된 모든 클라이언트들에게 메시지를 보내는 Broadcast 사용 가능
        - 여기서는 메시지를 보낸 client에게 메시지 보내지 않도록 처리

---

### 프론트엔드

```tsx
const ws = new WebSocket('ws://localhost:3000/'); // 열어둔 웹소켓에 연결

function sendMessage() { // 메시지 보낼 때 호출할 함수
  const username = usernameInput.value.trim(); // 입력창에서 이름과 메시지 가져옴
  const message = messageInput.value.trim(); // trim()은 공백 제거

  if (!username || !message) {
    return;
  }

  addChat(username, message, true); // 내가 보낸 메시지 화면에 표시
  // true는 내가 보낸 메시지임을 명시
  
  const data = {
	  username,
	  message,
	}; // 데이터 생성
	ws.send(JSON.stringify(data)); // 메시지 보내기
	// 서버에서 'message' 이벤트 실행

  messageInput.value = ''; // 입력창 비우기
  messageInput.focus(); // 메시지 입력창에 커서 둠
}

ws.onmessage = (e) => { // 서버가 보낸 메시지 받기
	  const data = JSON.parse(e.data); // 데이터 역직렬화

	  if (!data.username || !data.message) return;

	  console.log(data); // 콘솔 출력

	  addChat(data.username, data.message, false); // 받은 메시지 화면에 추가
	  // false는 다른 사람이 보낸 메시지로 표시
};

```

- 프론트엔드에서는 단순히 WebSocket 클래스를 생성하는 것만으로도 웹소켓 연결 가능

```tsx
보낸 사람: 직접 화면에 추가 → 서버로 전송
서버: 보낸 사람 제외 → 다른 사람들에게 전달
받은 사람: onmessage → 화면에 추가
```

- 왜 서버는 on, 클라이언트는 onmessage인가?
    - 서버의 ws는 Node.js의 ws라서 EventEmitter 방식 사용
    - 브라우저의 WebSocket 객체는 Web API 방식이라서 이벤트 핸들러 프로퍼티 사용
    - 이름은 둘 다 ws 사용하는데 실제 타입은 다름
        - 서버 : ws 라이브러리의 WebSocket 객체
        - 브라우저 : 브라우저가 기본 제공하는 WebSocket 객체

---

### 실습
<img width="1277" height="704" alt="image" src="https://github.com/user-attachments/assets/bc702bb9-a7ef-4ffa-9528-119b0f501e77" />
와우!!
