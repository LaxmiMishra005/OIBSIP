const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");

const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}

function updateCounts(){

const pending = tasks.filter(t=>!t.completed).length;
const completed = tasks.filter(t=>t.completed).length;

document.getElementById("pendingCount").textContent=pending;
document.getElementById("completedCount").textContent=completed;

document.getElementById("pendingEmpty").style.display =
pending===0 ? "block":"none";

document.getElementById("completedEmpty").style.display =
completed===0 ? "block":"none";

}

function renderTasks(){

pendingList.innerHTML="";
completedList.innerHTML="";

tasks.forEach((task,index)=>{

const li=document.createElement("li");

const text=document.createElement("div");
text.className="task-text";
text.innerHTML=`<strong>${task.text}</strong>
<span class="time">${task.time}</span>`;

const actions=document.createElement("div");
actions.className="actions";

const completeBtn=document.createElement("button");
completeBtn.textContent=task.completed?"Undo":"Complete";
completeBtn.className="complete";

completeBtn.addEventListener("click",()=>{

task.completed=!task.completed;

if(task.completed){
task.time="Completed: "+new Date().toLocaleString();
}else{
task.time="Added: "+new Date().toLocaleString();
}

saveTasks();
renderTasks();

});

const editBtn=document.createElement("button");
editBtn.textContent="Edit";
editBtn.className="edit";

editBtn.addEventListener("click",()=>{

const newText=prompt("Edit Task",task.text);

if(newText && newText.trim()!==""){
task.text=newText;
saveTasks();
renderTasks();
}

});

const deleteBtn=document.createElement("button");
deleteBtn.textContent="Delete";
deleteBtn.className="delete";

deleteBtn.addEventListener("click",()=>{

tasks.splice(index,1);

saveTasks();
renderTasks();

});

actions.appendChild(completeBtn);
actions.appendChild(editBtn);
actions.appendChild(deleteBtn);

li.appendChild(text);
li.appendChild(actions);

if(task.completed){
completedList.appendChild(li);
}else{
pendingList.appendChild(li);
}

});

updateCounts();

}

addTaskBtn.addEventListener("click",()=>{

const value=taskInput.value.trim();

if(value===""){
alert("Please enter a task.");
return;
}

tasks.push({

text:value,
completed:false,
time:"Added: "+new Date().toLocaleString()

});

taskInput.value="";

saveTasks();

renderTasks();

});

renderTasks();