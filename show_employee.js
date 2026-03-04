const API_URL = 'http://127.0.0.1:8000/api/employees/';
// window.location.search возвращает строку параметров, начиная с ?, например ?id=5.

const token = localStorage.getItem('access_token');
if (!token) {
    window.location.href = 'login.html';
}

const params = new URLSearchParams(window.location.search);
// params.get('id') возвращает значение параметра id (в виде строки).
const id = params.get('id');

async function loadEmployee() {
    if (!id) {
        document.getElementById('employee-card').innerHTML = '<p>ID не указан</p>';
        return;
    }
    const response = await fetch(`${API_URL}${id}/`, {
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
    
    if (!response.ok) {
        document.getElementById('employee-card').innerHTML = '<p>Сотрудник не найден</p>';
        return;
    }
    const emp = await response.json();
    document.getElementById('employee-card').innerHTML = `
        <p><strong>Имя:</strong> ${emp.name}</p>
        <p><strong>Телефон:</strong> ${emp.phone}</p>
    `;
}

loadEmployee();