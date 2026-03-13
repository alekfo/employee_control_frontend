if (!localStorage.getItem('access_token')) {
    window.location.href = 'login.html';
}


// код выполнится после полной загрузки HTML-документа
// Это гарантирует, что все элементы на странице уже существуют, прежде чем мы начнём к ним обращаться.
document.addEventListener('DOMContentLoaded', () => {
    // ---------- Аккордеон для главных кнопок ----------
    // document.querySelectorAll('.main-btn') — находит все элементы на странице с классом main-btn. Возвращает коллекцию (NodeList), похожую на массив.
    const mainButtons = document.querySelectorAll('.main-btn');

    mainButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault(); // предотвращаем возможное поведение кнопки
            // btn.closest('.menu-item') — поднимается по дереву DOM от кнопки вверх и находит ближайшего предка с классом menu-item. Это тот div, который оборачивает одну группу (кнопку + её подменю).
            const menuItem = btn.closest('.menu-item');
            // menuItem.querySelector('.submenu') — внутри этого контейнера ищет элемент с классом submenu. Это блок с дополнительными ссылками, который должен открываться/закрываться.
            const submenu = menuItem.querySelector('.submenu');
            
            // Закрываем все другие открытые подменю (аккордеон)
            document.querySelectorAll('.submenu.show').forEach(openSub => {
                if (openSub !== submenu) {
                    openSub.classList.remove('show');
                    // Находим родительский menu-item для этого открытого подменю.
                    // Внутри него ищем главную кнопку (с классом main-btn).
                    // Убираем у неё класс active, который подсвечивает кнопку, когда её подменю открыто.
                    const parentItem = openSub.closest('.menu-item');
                    if (parentItem) {
                        parentItem.querySelector('.main-btn').classList.remove('active');
                    }
                }
            });
            
            // Переключаем текущее подменю
            // Метод toggle добавляет класс, если его нет, и удаляет, если он есть.
            // То есть если подменю было скрыто (нет show), после этой строки оно получит show и станет видимым. Если было открыто — закроется.
            submenu.classList.toggle('show');
            btn.classList.toggle('active', submenu.classList.contains('show'));
        });
    });

    // ---------- Обработка подкнопок (загрузка данных) ----------
    const contentPanel = document.getElementById('content-panel');
    const subButtons = document.querySelectorAll('.sub-button');

    // Функция для отображения состояния загрузки
    function showLoading() {
        contentPanel.innerHTML = '<p>Загрузка...</p>';
    }

    // Функция для отображения ошибки
    function showError(message) {
        contentPanel.innerHTML = `<p style="color: red;">Ошибка: ${message}</p>`;
    }

    // Функция для рендеринга задач (пример для эндпоинта /api/tasks/)
    function renderTasks(tasks) {
        if (!tasks || tasks.length === 0) {
            contentPanel.innerHTML = '<p>Нет данных</p>';
            return;
        }
        let html = '<h2>Задачи</h2>';
        tasks.forEach(task => {
            html += `
                <div class="card">
                    <p><strong>ID:</strong> ${task.id}</p>
                    <p><strong>Описание:</strong> ${task.description}</p>
                    <p><strong>Станция:</strong> ${task.station_name}</p>
                    <p><strong>Статус:</strong> ${task.status}</p>
                    <p><strong>Ответственный:</strong> ${task.responsible_user?.username || 'Не указан'}</p>
                    <p><strong>Срок:</strong> ${task.due_date || 'Не указан'}</p>
                </div>
            `;
        });
        contentPanel.innerHTML = html;
    }

    // Словарь соответствия data-section и URL эндпоинта
    const apiEndpoints = {
        'tasks_all': 'http://127.0.0.1:8000/api/tasks/',
        'tasks_mine': 'http://127.0.0.1:8000/api/tasks/mine/',   // пример
        'tasks_seek': 'http://127.0.0.1:8000/api/tasks/search/',
        'tasks_add': null, // для добавления можно показать форму
        'objects_all': 'http://127.0.0.1:8000/api/tasks/',       // временно задачи
        'objects_seek': 'http://127.0.0.1:8000/api/objects/search/',
        'objects_add': null,
        'warehouses_stock': null,
        'reports_download': null,
        'links_all': null,
        'links_add': null,
        'charts_download': null,
        'charts_add': null,
        'alarms': null,
        'instructions': null,
        'others': null
    };

    subButtons.forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.preventDefault();
            const section = btn.dataset.section;
            
            // Определяем URL для запроса
            let url = apiEndpoints[section];
            if (!url) {
                contentPanel.innerHTML = '<p>Раздел в разработке</p>';
                return;
            }

            showLoading();

            try {
                const token = localStorage.getItem('access_token');
                if (!token) {
                    window.location.href = 'login.html';
                    return;
                }

                const response = await fetch(url, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });

                if (!response.ok) {
                    if (response.status === 401) {
                        // Токен недействителен
                        localStorage.removeItem('access_token');
                        window.location.href = 'login.html';
                        return;
                    }
                    throw new Error(`HTTP error ${response.status}`);
                }

                const data = await response.json();

                // В зависимости от секции вызываем нужный рендерер
                if (section === 'tasks_all' || section === 'tasks_mine' || section === 'objects_all') {
                    renderTasks(data);
                } else {
                    // Для других разделов пока просто выводим JSON
                    contentPanel.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
                }
            } catch (error) {
                showError(error.message);
            }
        });
    });
});

