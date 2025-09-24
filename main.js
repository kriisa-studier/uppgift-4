const completedElements = document.querySelector('#completedElement');
const inputTodo = document.querySelector('#inputTodo');
const addTodoBtn = document.querySelector('#addTodoBtn');
const infoTextElement = document.querySelector('small');
const todoList = document.querySelector('#todoList');
let todoText = "";
let completed = 0;
const allTheTodos = [];

addTodoBtn.addEventListener('click', addTodo);

function changeStatus(todoText, completedStatus) {
    let findIndex = allTheTodos.map(t => t.name).indexOf(todoText);
    allTheTodos[findIndex].completed = completedStatus;
};

function addTodo() {
    infoTextElement.textContent = '';
    todoText = inputTodo.value;

    if (todoText.length === 0) {
        infoTextElement.textContent = 'Du måste skriva en todo.';
        return;
    }


    const todoObject = {name: todoText, completed: false};
    allTheTodos.push(todoObject);

    const item = document.createElement('li');
    todoList.appendChild(item);

    const itemText = document.createElement('span');
    itemText.innerHTML = todoText;

    itemText.addEventListener("click", 
        function() {
            if (itemText.classList.contains('completed')) {
                itemText.setAttribute('class', '');
                completed--;
                completedElements.textContent = completed +  ' uppgifter klara.';
                changeStatus(itemText, false);
            } else {
                itemText.setAttribute('class', 'completed');
                completed++;
                completedElements.textContent = completed +  ' uppgifter klara.';
                changeStatus(itemText, true); 
            }
        }
    )

    item.appendChild(itemText);

    const trashcan = document.createElement('span');
    trashcan.innerHTML = '&#128465;';

    trashcan.addEventListener('click', function() {
        item.remove();
        let removeText = item.firstChild.textContent;
        let indexToRemove = allTheTodos.map(t => t.name).indexOf(removeText);
        allTheTodos.splice(indexToRemove, 1);
        if (itemText.classList.contains('completed')) {
            completed--;
            completedElements.textContent = completed +  ' uppgifter klara.';
        }
    })

    item.appendChild(trashcan);

    inputTodo.value = '';
}