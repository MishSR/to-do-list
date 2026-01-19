"use scrict";
function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    const li = document.createElement("li");
    li.innerHTML = `
    <span onclick="completeTask(this)">${taskText}</span>
    <div class="task-buttons">
    <button onclick="deleteTask(this)">Delete</button>
    <button onclick="editTask(this)">Edit</button>
    </div>
    ${taskText}`;
    document.getElementById("taskList").appendChild(li);
    input.value = "";
}
function deleteTask (btn) {
    btn.closest("li").remove();
}
function completeTask(span) {
    span.classList.toggle("task-complete");
}
function editTask(btn) {
    const li =btn.closest("li");
    let span = li.querySelector("span");
    const input = li.querySelector("input");

    if(input){
        const newText = input.value.trim();
        span = document.createElement("span");
        span.textContent = newText;
        input.replaceWith(span);
        btn.textContent = "Edit";
        return;
    }

    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.value = span.textContent;
    editInput.className = "edit-input";

    span.replaceWith(editInput);

    btn.textContent = "Save";

    editInput.focus();
    
}