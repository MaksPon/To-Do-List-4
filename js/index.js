// 1. НАХОДИМ ЭЛЕМЕНТЫ
const form = document.getElementById('addForm');
const newTaskInput = document.getElementById('newTask');
const list = document.getElementById('todoList');
const counterDisplay = document.getElementById('totalTasks');
const delAllBtn = document.getElementById('deleteAll');

// 2. ФУНКЦИЯ ОБНОВЛЕНИЯ СЧЕТЧИКА
function updateCounter() {
    if (counterDisplay) {
        counterDisplay.textContent = list.children.length;
    }
}

// 3. ФУНКЦИЯ СОХРАНЕНИЯ В ПАМЯТЬ (LocalStorage)
function saveTasks() {
    const tasks = [];
    // Собираем текст из всех span внутри li
    list.querySelectorAll('li span').forEach(span => {
        tasks.push(span.textContent);
    });
    // Записываем массив в виде строки JSON
    localStorage.setItem('myTodoList', JSON.stringify(tasks));
}

// 4. ФУНКЦИЯ СОЗДАНИЯ ОДНОЙ ЗАДАЧИ
function createTask(text) {
    const li = document.createElement('li');
    li.innerHTML = `<span>${text}</span><button class="delete-btn">&times;</button>`;

    // Кнопка удаления внутри li
    const delBtn = li.querySelector('.delete-btn');
    delBtn.onclick = () => {
        li.remove();
        updateCounter();
        saveTasks(); // Сохраняем изменения после удаления
    };

    list.append(li);
    updateCounter();
}

// 5. ЗАГРУЗКА ЗАДАЧ ПРИ СТАРТЕ
function loadTasks() {
    const saved = localStorage.getItem('myTodoList');
    if (saved) {
        const tasks = JSON.parse(saved);
        tasks.forEach(taskText => {
            createTask(taskText); // Отрисовываем каждую сохраненную задачу
        });
    }
}

// 6. СЛУШАТЕЛИ СОБЫТИЙ

// Добавление через форму
form.addEventListener('submit', function (event) {
    event.preventDefault();
    const text = newTaskInput.value;
    
    if (text.trim() === "") return;

    createTask(text); // Создаем визуально
    saveTasks();      // Записываем в память
    
    newTaskInput.value = ''; // Очищаем поле
});

// Удалить всё
delAllBtn.addEventListener('click', function () {
    if (confirm("Точно удалить все задачи?")) {
        list.innerHTML = ''; 
        updateCounter();
        saveTasks(); // Очищаем память тоже
    }
});

// 7. ЗАПУСК ПРИ ЗАГРУЗКЕ СТРАНИЦЫ
loadTasks();