function addTask() {

    let input = document.getElementById("taskInput");
    let text = input.value;

    if (text === "") return;

    let task = document.createElement("div");
    task.className = "task";
    task.textContent = text;

    // Move task on click
    task.onclick = function () {

        if (task.parentElement.id === "todo") {
            document.getElementById("progress").appendChild(task);
        } 
        else if (task.parentElement.id === "progress") {
            document.getElementById("done").appendChild(task);
        }
    };

    document.getElementById("todo").appendChild(task);

    input.value = "";
}