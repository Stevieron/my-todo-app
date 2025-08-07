const apiUrl = "https://jsonplaceholder.typicode.com/todos";

const todoInput = document.getElementById("toDoInput");
const form = document.getElementById("form");
const todoList = document.getElementById("todoList");

const getTodo = () => {
  fetch(apiUrl + "?_limit=5")
    .then((res) => res.json())
    .then((data) =>
      data.forEach((item) => {
        addToDom(item);
      })
    )
    .catch((err) => {
      console.log(err);
      todoList.style.justifyContent = "center";
      todoList.appendChild(
        document.createTextNode("Error fetching todo items")
      );
    });
};

const addToDom = (todo) => {
  const p = document.createElement("p");
  p.appendChild(document.createTextNode(todo.title));
  p.classList.add("todo-item");
  p.setAttribute("data-id", todo.id);
  p.setAttribute("data-completed", todo.completed);
  if (todo.completed) p.classList.add("done");
  todoList.appendChild(p);
};

const toggleToDos = (e) => {
  if (e.target.classList.contains("todo-item"))
    e.target.classList.toggle("done");

  const id = e.target.dataset.id;
  const title = e.target.textContent;
  const completed = e.target.dataset.completed;
  updateToDo(id, title, completed);
};
const updateToDo = (id, title, completed) => {
  fetch(`${apiUrl}/${id}`, {
    method: "PUT",
    body: JSON.stringify({ title, completed }),
    headers: {
      "Content-Type": "application/json",
    },
  })
    .then((res) => res.json())
    .then((data) =>
      console.log(`Todo title: ${data.title}, Completed: ${data.completed}`)
    )
    .catch((err) => console.log(`PUT Error: ${err}`));
};

const createToDos = (e) => {
  e.preventDefault();
  const newTodo = {
    title: todoInput.value,
    completed: false,
  };
  fetch(apiUrl, {
    method: "POST",
    body: JSON.stringify(newTodo),
    headers: {
      "Content-Type": "application/json",
    },
  })
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      addToDom(data);
    })
    .catch((err) => console.log(err));
  todoInput.value = "";
};

const deleteTodo = (e) => {
  if (e.target.classList.contains("todo-item")) {
    id = e.target.dataset.id;
    fetch(`${apiUrl}/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => e.target.remove());
  }
};
const init = () => {
  document.addEventListener("DOMContentLoaded", getTodo);
  form.addEventListener("submit", createToDos);
  todoList.addEventListener("click", toggleToDos);
  todoList.addEventListener("dblclick", deleteTodo);
};
init();
