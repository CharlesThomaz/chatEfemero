const taskInput = document.querySelector("#task");
const formTask = document.querySelector("#form-task");
const taskList = document.querySelector("#task-list");

formTask.addEventListener("submit", (event) => {
    event.preventDefault();

    const tarefa = taskInput.value.trim();

    if (tarefa !== "") {
        const li = document.createElement("li");
        li.textContent = tarefa;
        taskList.appendChild(li);
        taskInput.value = ""; // Limpa o input
    } else {
        alert("Digite uma tarefa.");
    }
});
