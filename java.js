const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', function(){
    const taskText = taskInput.ariaValueMax.trim();

    if (taskText === '') {
        alert('Enter Value!');
        return;
    }
});