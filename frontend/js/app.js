const form = document.getElementById('loginForm');
const message = document.getElementById('message');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  const usernameRegex = /^[a-zA-Z0-9]{3,20}$/;
  const passwordRegex = /^.{6,}$/;

  if (!usernameRegex.test(username)) {
    message.textContent = "Username може містити лише літери і цифри (3-20 символів)";
    message.style.color = "red";
    return;
  }

  if (!passwordRegex.test(password)) {
    message.textContent = "Password повинен бути не менше 6 символів";
    message.style.color = "red";
    return;
  }

  // Відправка POST на Flask
  try {
    const response = await fetch('http://127.0.0.1:5000/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await response.json();
    if (response.ok) {
      message.textContent = data.message;
      message.style.color = "green";
    } else {
      message.textContent = data.error;
      message.style.color = "red";
    }
  } catch (err) {
    message.textContent = "Помилка сервера";
    message.style.color = "red";
  }
});
