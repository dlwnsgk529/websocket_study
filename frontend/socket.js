const ws = new WebSocket('ws://localhost:3000/');

function sendMessage() {
  const username = usernameInput.value.trim();
  const message = messageInput.value.trim();

  if (!username || !message) {
    return;
  }

  addChat(username, message, true);

  messageInput.value = '';
  messageInput.focus();
}

ws.onmessage = (e) => {};
