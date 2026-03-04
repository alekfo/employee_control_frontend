// Объявляет константу с адресом нашего API. Она доступна во всём скрипте.
const API_URL = 'http://127.0.0.1:8000/api/employees/';
// добавляем проверку токена и добавление заголовка:
const token = localStorage.getItem('access_token');
if (!token) {
    window.location.href = 'login.html';
}

// Находит элемент формы по его id="addForm"
// Метод addEventListener назначает обработчик события submit (отправка формы).
// Второй аргумент — асинхронная стрелочная функция, которая будет вызвана при отправке формы. Параметр e — объект события
document.getElementById('addForm').addEventListener('submit', async (e) => {
    // Отменяет стандартное поведение браузера при отправке формы (которое привело бы к перезагрузке страницы).
    // Теперь форма не будет отправляться традиционно, а мы сами отправим данные через fetch.
    e.preventDefault();
    const name = document.getElementById('addName').value.trim();
    const phone = document.getElementById('addPhone').value.trim();

    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({name, phone})
    });
    // возвращаемся на регистрацию, если проверка токена не пройдена
    if (response.status === 401) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = 'login.html';
        return;
    }
    // Извлекает тело ответа в формате JSON и преобразует его в JavaScript-объект
    const data = await response.json();

    if (data.success) {
        // перенаправляет браузер на страницу просмотра сотрудника, передавая id в URL как параметр.
        // Это полноценный переход на другую страницу.
        // На странице employee.html (или в её скрипте) мы можем получить id
        window.location.href = `employee.html?id=${data.id}`;
    } else {
        // Если ошибка: находит элемент с id="message" и выводит в него текст ошибки (преобразовав объект ошибок в строку).
        // Пользователь увидит сообщение об ошибке под формой.
        document.getElementById('message').innerText = 'Ошибка: ' + JSON.stringify(data.errors);
    }
});