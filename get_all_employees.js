const API_URL = 'http://127.0.0.1:8000/api/employees/';

// Проверка авторизации при загрузке страницы
const token = localStorage.getItem('access_token');
if (!token) {
    window.location.href = 'login.html';
}

async function loadAll() {
    const response = await fetch(API_URL, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });

    if (response.status === 401) {
        // Токен недействителен (просрочен или неверный)
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = 'login.html';
        return;
    }
    const employees = await response.json();
    const container = document.getElementById('employee-list');
    if (employees.length === 0) {
        container.innerHTML = '<p>Сотрудников пока нет</p>';
        return;
    }
    let html = '<ul>';
    // Метод forEach проходит по каждому элементу массива employees. Для каждого сотрудника (emp) выполняем стрелочную функцию.
    employees.forEach(emp => {
        html += `<li><a href="employee.html?id=${emp.id}">${emp.name} — ${emp.phone}</a></li>`;
    });
    html += '</ul>';
    // Свойство innerHTML заменяет всё текущее содержимое элемента container новой строкой html.
    // Браузер интерпретирует эту строку как HTML и отображает список на странице.
    container.innerHTML = html;
}

loadAll();