const ws = new WebSocket('ws://localhost:3000/'); // 열어둔 웹소켓에 연결

function sendMessage() {
  const username = usernameInput.value.trim();
  const message = messageInput.value.trim();

  if (!username || !message) {
    return;
  }

  addChat(username, message, true);
  
  const data = {
	  username,
	  message,
	}; // 데이터 생성
	ws.send(JSON.stringify(data)); // 메시지 보내기

  messageInput.value = '';
  messageInput.focus();
}

ws.onmessage = (e) => {
	  const data = JSON.parse(e.data); // 데이터 역직렬화

	  if (!data.username || !data.message) return;

	  console.log(data); // 출력

	  addChat(data.username, data.message, false);
};
