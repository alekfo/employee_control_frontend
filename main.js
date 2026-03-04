const API_URL = 'http://127.0.0.1:8000/api/employees/';

async function addEmployee() {
    const name = document.getElementById('addName').value;
    const phone = document.getElementById('addPhone').value;
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name, phone})
    });
    const data = await response.json();
    document.getElementById('addResult').innerText = JSON.stringify(data, null, 2);
}

async function getAllEmployees() {
    const response = await fetch(API_URL);
    const employees = await response.json();
    const list = document.getElementById('allList');
    list.innerHTML = '';
    employees.forEach(emp => {
        const li = document.createElement('li');
        li.textContent = `${emp.name} - ${emp.phone}`;
        list.appendChild(li);
    });
}

async function searchEmployee() {
    const name = document.getElementById('searchName').value;
    const response = await fetch(`${API_URL}?name=${encodeURIComponent(name)}`);
    const employees = await response.json();
    const list = document.getElementById('searchResult');
    list.innerHTML = '';
    employees.forEach(emp => {
        const li = document.createElement('li');
        li.textContent = `${emp.name} - ${emp.phone}`;
        list.appendChild(li);
    });
}