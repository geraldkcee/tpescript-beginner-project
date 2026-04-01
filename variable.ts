const input = document.querySelector("#inputText") as HTMLInputElement;
const addButton = document.querySelector(
  ".todo-input button",
) as HTMLButtonElement;
const todoList = document.querySelector(".todo-list") as HTMLUListElement;

addButton.addEventListener("click", () => {
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const listItem = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = taskText;

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";

  deleteButton.addEventListener("click", () => {
    listItem.remove();
  });

  listItem.appendChild(span);
  listItem.appendChild(deleteButton);
  todoList.appendChild(listItem);

  input.value = "";
});
