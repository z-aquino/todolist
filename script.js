document.getElementById('td-list').addEventListener('submit', function (e) {
  e.preventDefault();
  
  const newitem = document.getElementById('td-item').value;
  const cleanItem = newitem.trim();
  
  if (cleanItem !== '') {
    addTodoItem(cleanItem);
  }
  
  document.getElementById('td-item').value = '';
});

function addTodoItem(userText) {
  const itemRow = document.createElement('div');
  itemRow.className = 'todo-row';
  
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  
  const textSpan = document.createElement('span');
  textSpan.textContent = userText;
  
  const removeButton = document.createElement('button');
  removeButton.textContent = 'Remove';
  removeButton.className = 'remove-btn';
  
  removeButton.addEventListener('click', function() {
    itemRow.remove();
  });
  
  itemRow.appendChild(checkbox);
  itemRow.appendChild(textSpan);
  itemRow.appendChild(removeButton);
  
  const todoList = document.getElementById('new td-item');
  if (todoList) {
    todoList.appendChild(itemRow);
  }
}
