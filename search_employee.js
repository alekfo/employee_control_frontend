const API_URL = 'http://127.0.0.1:8000/api/employees/';

const token = localStorage.getItem('access_token');
if (!token) {
    window.location.href = 'login.html';
}

document.getElementById('searchForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    // document — это глобальный объект, предоставляемый браузером,
    // который представляет собой DOM (Document Object Model) текущей веб-страницы
    // DOM — это древовидная структура, в которой каждый HTML-тег становится узлом (элементом),
    // и через document мы можем обращаться к этим узлам, изменять их, читать их свойства и т.д.
    // document — это ваш HTML-документ, преобразованный браузером в удобную для JavaScript структуру.
    // Когда вы открываете страницу, браузер строит DOM, и объект document даёт доступ к этому дереву.
    const name = document.getElementById('searchName').value.trim();  //document.getElementById('addName') ищет в DOM элемент, у которого атрибут id равен "addName"
    const response = await fetch(`${API_URL}?name=${encodeURIComponent(name)}`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
    // возвращаемся на регистрацию, если проверка токена не пройдена
    if (response.status === 401) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = 'login.html';
        return;
    }

    const employees = await response.json();
    const container = document.getElementById('results');
    if (employees.length === 0) {
        container.innerHTML = '<p>Ничего не найдено</p>';
        return;
    }
    let html = '<ul>';
    employees.forEach(emp => {
        html += `<li><a href="employee.html?id=${emp.id}">${emp.name} — ${emp.phone}</a></li>`;
    });
    html += '</ul>';
    container.innerHTML = html;
});