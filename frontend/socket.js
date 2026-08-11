function sendMessage() {
  const username = usernameInput.value.trim();
  const message = messageInput.value.trim();

  if (!username || !message) {
    return;
  }

  addChat(username, message, true);

  // 여기 부분을 수정해봅시다!

  messageInput.value = '';
  messageInput.focus();
}
