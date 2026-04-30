const addBtn = document.getElementById('add-btn');
const taskInput = document.getElementById('task-text');
const taskList = document.getElementById('task-list');

addBtn.onclick = function() {
    if (taskInput.value !== "") {
        const li = document.createElement('li');
        li.innerHTML = taskInput.value;
        
        // Add a click event to "complete" a task
        li.onclick = function() {
            this.style.textDecoration = "line-through";
            this.style.opacity = "0.5";
        };

        taskList.appendChild(li);
        taskInput.value = ""; // Clear input after adding
    }
};