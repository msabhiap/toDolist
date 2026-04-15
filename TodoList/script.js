// 1. Select elements
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// 2. Add Task Function
addBtn.addEventListener('click', function() {
    const todoText = todoInput.value;

    // Check if input is empty
  if(todoText.trim()===""){
    todoInput.placeholder = "This field is required!";
    return;
  }

    // Create list item (li)
const li=document.createElement('li');
li.innerHTML=`<span>${todoText}</span>
<button class="delete-btn">Delete</button>`
   
    // Add delete functionality to the new button
   li.querySelector('.delete-btn').addEventListener('click',function(){
    li.remove();
   })
   //Appen to lIst
   todoList.appendChild(li);
     todoInput.value = "";
});
