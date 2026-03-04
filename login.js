const TOKEN_URL = 'http://127.0.0.1:8000/api/token/';

document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    const response = await fetch(TOKEN_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    });

    const data = await response.json();

    if (response.ok) {
        // Сохраняем токены в localStorage
        localStorage.setItem('access_token', data.access);
        localStorage.setItem('refresh_token', data.refresh);
        // Перенаправляем на главную страницу
        window.location.href = 'index.html';
    } else {
        document.getElementById('message').innerText = 'Ошибка: ' + (data.detail || 'Неверные учётные данные');
    }
});