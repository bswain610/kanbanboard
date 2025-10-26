const addTaskBtn = document.getElementById("addTaskBtn");
const task = sdocument.querySelectorAll(".task");

addTaskBtn.addEventListener("click", () =>{
    const title = prompt("Enter Task Title");
    if(!title) return;

     const task = createTaskElement(title);
  document.getElementById("todo-list").appendChild(task);
  saveTasks();
})

function createTaskElement(text){
    const div = document.createElement("div");
    div.className = "task";
    div.textContent = text;
    div.draggable = true;

    div.addEventListener("dragstart", () => {
        div.classList.add("dragging");
    });
    div.addEventListener("dragend", ()=> {
        div.classList.remove("dragging");
        saveTasks();
    });

      div.addEventListener("dblclick", () => {
    if (confirm("Delete this task?")) {
      div.remove();
      saveTasks();
    }
  });

    return div;
}