
const form = document.getElementById('todoForm');
const input = document.getElementById('todoInput');
const list = document.getElementById('todoList');
const errorMessage = document.getElementById("errorMessage");


// Digunakan untuk menyimpan data ke local storage
let todos = JSON.parse(localStorage.getItem('todos')) || [];

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// membuat to do list
function renderList() {
  list.innerHTML = '';

  todos.forEach((todo, index) => {
    const li = document.createElement('li');

    const textSpan = document.createElement('span');
    textSpan.textContent = todo.text;
    textSpan.contentEditable = false;
    textSpan.classList.add('todo-text');

    
    if (todo.completed) {
      li.classList.add('completed');
    }

    const actions = document.createElement('div');
    actions.classList.add('actions');

    // membuat tombol selesai
    const doneBtn = document.createElement('button');
    doneBtn.textContent = todo.completed ? 'Batal' : 'Selesai';
    doneBtn.classList.add('action-btn', 'done-btn');
    doneBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      todos[index].completed = !todos[index].completed;
      saveTodos();
      renderList();
    });

    // membuat tombol edit
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.classList.add('action-btn', 'edit-btn');
    editBtn.addEventListener('click', (e) => {
      e.stopPropagation();

      
      if (!textSpan.isContentEditable) {
        textSpan.contentEditable = true;
        textSpan.focus();
        editBtn.textContent = 'Simpan';
        editBtn.classList.add('editing');
      } else {
        // digunakan untuk menyimpan perubahan
        const newText = textSpan.textContent.trim();
        if (newText !== '') {
          todos[index].text = newText;
          saveTodos();
        }
        textSpan.contentEditable = false;
        editBtn.textContent = 'Edit';
        editBtn.classList.remove('editing');
      }
    });

    // membuat tombol hapus
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Hapus';
    deleteBtn.classList.add('action-btn', 'delete-btn');
    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      todos.splice(index, 1);
      saveTodos();
      renderList();
    });

    actions.appendChild(doneBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(textSpan);
    li.appendChild(actions);

    list.appendChild(li);
  });
}

form.addEventListener("submit", function(event){
  event.preventDefault();
  const nilaiInput = input.value.trim();
  if (input.value.trim() === "") {
          errorMessage.textContent = "Field tidak boleh kosong";
          input.classList.remove("valid");
          input.classList.add("invalid");
          return;
      } else {
          errorMessage.textContent ="";
          input.classList.remove("invalid");
          input.classList.add("valid");

          todos.push({text: nilaiInput, completed: false});
          saveTodos();
          renderList();
        
          input.value = "";
      } 
      
});

renderList();
