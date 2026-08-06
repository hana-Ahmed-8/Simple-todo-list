// ===============================
// Get HTML Elements
// ===============================

const taskInput = document.getElementById('taskInput');
const taskPriority = document.getElementById('priority');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

const totalTasks = document.getElementById('totalTasks');
const completedTasks = document.getElementById('completedTasks');
const remainingTasks = document.getElementById('remainingTasks');

const allBtn = document.getElementById("allBtn");
const completedBtn = document.getElementById("completedBtn");
const pendingBtn = document.getElementById("pendingBtn");

const highBtn = document.getElementById("highBtn");
const mediumBtn = document.getElementById("mediumBtn");
const lowBtn = document.getElementById("lowBtn");

const searchInput = document.getElementById("searchInput");

const dueDate=document.getElementById("dueDate");
dueDate.min = new Date().toISOString().split("T")[0];

const sortDateBtn = document.getElementById("sortDateBtn");

const themeBtn = document.getElementById("themeBtn");

const toast = document.getElementById("toast");
// ===============================
// Global Variables
// ===============================

let tasks = [];       // store all tasks
let total = 0;        // total tasks count
let completed = 0;    // completed tasks count

let editIndex = null; // save which task we are editing

const form = document.querySelector('form');

// ===============================
// Update Statistics
// ===============================

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");
if (document.body.classList.contains("dark")) {

    localStorage.setItem("theme", "dark");

    themeBtn.textContent = "☀️ Light Mode";

} else {

    localStorage.setItem("theme", "light");

    themeBtn.textContent = "🌙 Dark Mode";
}
    

});
function showToast(message){

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2000);

}

function loadTheme(){
    const savedTheme = localStorage.getItem("theme");
    if(savedTheme==="dark"){
        document.body.classList.add("dark");
        themeBtn.textContent = "☀️ Light Mode";

    }else{
                document.body.classList.remove("dark");
        themeBtn.textContent = "🌙 Dark Mode";
    }
}

function updateStates() {

    total = tasks.length;

    completed = tasks.filter(task => task.completed).length;

    totalTasks.textContent = total;

    completedTasks.textContent = completed;

    remainingTasks.textContent = total - completed;
}

// ===============================
// Add New Task
// ===============================

form.addEventListener('submit', function(e){

    e.preventDefault();


    const taskText = taskInput.value.trim();


    if(taskText === ''){
        showToast("⚠️ Please enter a task");
        return;
    }


    // If edit mode update task
    if(editIndex !== null){

        tasks[editIndex].text = taskText;
        tasks[editIndex].priority = taskPriority.value;
        tasks[editIndex].dueDate=dueDate.value;

        saveTasks();
        renderTasks(tasks);


        editIndex = null;

        addBtn.textContent = "Add";
        showToast("✏️ Task Updated");
        


    }
    

    // Add new task
    else{


        tasks.push({
             text: taskText,
             completed: false,
             priority: taskPriority.value,
             dueDate: dueDate.value
                    });


         saveTasks();
         renderTasks(tasks);

             showToast("✅ Task Added");

    }

    



    taskInput.value = "";
    taskPriority.value = "Low";
    dueDate.value = "";

});

// ===============================
// Render All Tasks On Screen
// ===============================

function renderTasks(tasksToRender){

    // clear old tasks
    taskList.innerHTML = "";
    if (tasksToRender.length === 0) {

    taskList.innerHTML = `
        <div class="emptyState">
            <h2>📝</h2>
            <p>No tasks found</p>
        </div>
    `;

    total = 0;
    completed = 0;
    updateStates();

    return;
}


    // reset counters
    total = 0;
    completed = 0;


    // create every task again
tasksToRender.forEach(task => {

    const index = tasks.indexOf(task);

    createTaskElement(
        task.text,
        task.completed,
        task.priority,
        task.dueDate,
        index
    );

});

}

searchInput.addEventListener("input", () => {

    const searchText = searchInput.value.toLowerCase();

    const filteredTasks = tasks.filter(task =>
        task.text.toLowerCase().includes(searchText)
    );

    renderTasks(filteredTasks);

});

// ===============================
// Load Tasks From Local Storage
// ===============================

function loadTasks(){

    const savedTasks = JSON.parse(localStorage.getItem("tasks"));


    if(savedTasks){

        tasks = savedTasks;


        renderTasks(tasks);

    }

}

allBtn.addEventListener("click", () => {

    renderTasks(tasks);

});

completedBtn.addEventListener("click", () => {

    const completedList = tasks.filter(task => task.completed);

    renderTasks(completedList);

});
pendingBtn.addEventListener("click", () => {

    const pendingList = tasks.filter(task => !task.completed);
        // const pendingList = tasks.filter(task => task.completed===false);

    renderTasks(pendingList);

});


function filterByPriority(priority) {
    const filteredTasks = tasks.filter(task => task.priority === priority);
    renderTasks(filteredTasks);
}

highBtn.addEventListener("click", () => filterByPriority("High"));
mediumBtn.addEventListener("click", () => filterByPriority("Medium"));
lowBtn.addEventListener("click", () => filterByPriority("Low"));

sortDateBtn.addEventListener("click", () => {
    // Create a sorted copy of the tasks array
    const sortedTasks = [...tasks].sort((a, b) => {
        

        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;

        return new Date(a.dueDate) - new Date(b.dueDate);
    });

    renderTasks(sortedTasks);
});

// ===============================
// Create Task Element
// ===============================
function createTaskElement(
    taskText,
    isCompleted,
    priority,
    dueDate,
    index
)
{

const today = new Date();
const taskDate = new Date(dueDate);

const li = document.createElement("li");


// Task container
const taskContent = document.createElement("div");

taskContent.classList.add("taskContent");


// Checkbox
const checkbox = document.createElement("input");

checkbox.type="checkbox";


// Task text
const taskSpan = document.createElement("span");

taskSpan.textContent = taskText;

//Task Priority

const prioritySpan = document.createElement("span");
prioritySpan.textContent = priority || "Low";

const dueDateSpan = document.createElement("span");
// dueDateSpan.textContent = dueDate || "No due date";
if(dueDate){

    dueDateSpan.textContent =
    new Date(dueDate).toLocaleDateString("en-US",{

        month:"short",
        day:"numeric",
        year:"numeric"

    });

}else{

    dueDateSpan.textContent="📅 No Due Date";

}

if (dueDate) {
    const today = new Date();
    const taskDate = new Date(dueDate);

    today.setHours(0, 0, 0, 0);
    taskDate.setHours(0, 0, 0, 0);

    if (taskDate < today && !isCompleted) {
        dueDateSpan.style.color = "red";
        dueDateSpan.style.fontWeight = "bold";
    }
    if (!isCompleted && dueDate && taskDate < today) {
    li.classList.add("overdue");
}
}

// Buttons
const editBtn = document.createElement("button");

editBtn.textContent="✏️";


const deleteBtn = document.createElement("button");

deleteBtn.textContent="🗑";


// Add elements to page

taskContent.appendChild(checkbox);

taskContent.appendChild(taskSpan);

taskContent.appendChild(prioritySpan);

taskContent.appendChild(dueDateSpan);


li.appendChild(taskContent);

prioritySpan.classList.add((priority || "low").toLowerCase());

const actions = document.createElement("div");
actions.classList.add("actions");

actions.appendChild(editBtn);
actions.appendChild(deleteBtn);

li.appendChild(actions);


taskList.appendChild(li);



// Update counters

if (isCompleted) {
    checkbox.checked = true;
    taskSpan.classList.add("completed");
}


updateStates();



// ===============================
// Checkbox Event
// ===============================

checkbox.addEventListener("change",()=>{


// const index = Array.from(taskList.children)
// .indexOf(li);


tasks[index].completed = checkbox.checked;

if (checkbox.checked) {
    showToast("🎉 Task Completed");
}

saveTasks();
renderTasks(tasks);


});



// ===============================
// Edit Button
// ===============================

editBtn.addEventListener("click",()=>{


const index = Array.from(taskList.children)
.indexOf(li);


// put task text in input

taskInput.value = tasks[index].text;
taskPriority.value = tasks[index].priority;
dueDate.value = tasks[index].dueDate;

editIndex = index;

addBtn.textContent = "Update";


// change button

addBtn.textContent="Update";



});



// ===============================
// Delete Button
// ===============================

deleteBtn.addEventListener("click",()=>{


const confirmDelete = confirm("Delete this task?");

if(confirmDelete){

    tasks.splice(index,1);

    saveTasks();

    renderTasks(tasks);

    showToast("🗑 Task Deleted");
}

});



}


// ===============================
// Save Tasks
// ===============================

function saveTasks(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}





// Start App

loadTasks();
loadTheme();