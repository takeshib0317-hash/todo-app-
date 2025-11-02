document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const addButton = document.getElementById('add-button');
    const todoList = document.getElementById('todo-list');

    // ローカルストレージからTODOをロード
    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    // TODOリストをレンダリングする関数
    function renderTodos() {
        todoList.innerHTML = ''; // リストをクリア
        todos.forEach((todo, index) => {
            const listItem = document.createElement('li');
            listItem.dataset.index = index; // データ属性としてインデックスを保存

            const todoTextSpan = document.createElement('span');
            todoTextSpan.textContent = todo.text;
            todoTextSpan.classList.add('todo-text');

            if (todo.completed) {
                listItem.classList.add('completed');
            }

            const actionsDiv = document.createElement('div');
            actionsDiv.classList.add('actions');

            const completeButton = document.createElement('button');
            completeButton.classList.add('complete-button');
            completeButton.innerHTML = todo.completed ? '&#10004;' : '&#9711;'; // チェックマークまたは未完了アイコン
            completeButton.title = todo.completed ? '未完了にする' : '完了にする';
            completeButton.addEventListener('click', () => toggleComplete(index));

            const deleteButton = document.createElement('button');
            deleteButton.classList.add('delete-button');
            deleteButton.innerHTML = '&times;'; // 削除アイコン
            deleteButton.title = '削除';
            deleteButton.addEventListener('click', () => deleteTodo(index));

            listItem.appendChild(todoTextSpan);
            actionsDiv.appendChild(completeButton);
            actionsDiv.appendChild(deleteButton);
            listItem.appendChild(actionsDiv);

            todoList.appendChild(listItem);
        });
        saveTodos(); // 変更があったら保存
    }

    // TODOを追加する関数
    function addTodo() {
        const todoText = todoInput.value.trim();
        if (todoText !== '') {
            todos.push({ text: todoText, completed: false });
            todoInput.value = ''; // 入力フィールドをクリア
            renderTodos();
        }
    }

    // TODOの完了状態を切り替える関数
    function toggleComplete(index) {
        todos[index].completed = !todos[index].completed;
        renderTodos();
    }

    // TODOを削除する関数
    function deleteTodo(index) {
        todos.splice(index, 1); // 指定したインデックスの要素を削除
        renderTodos();
    }

    // ローカルストレージにTODOを保存する関数
    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    // イベントリスナーを設定
    addButton.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });

    // 最初のレンダリング
    renderTodos();
});