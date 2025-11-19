// alert("welcome");
let input = document.getElementById('input');
let addbtn = document.getElementById('addBtn');

function addTask(){
    if(input.value == ''){
        alert("please enter your task");
        return;
    }
    else{
        let list =document.getElementById('task-list');
        let newElm = document.createElement('li');
        newElm.innerHTML = `${input.value} <i class="fa-solid fa-trash" onclick="deleteTask(this)"></i>`
        input.value = '';
        list.appendChild(newElm);
    }
}

function deleteTask(icon){
    let taskInput = icon.parentElement;
    taskInput.remove();
}