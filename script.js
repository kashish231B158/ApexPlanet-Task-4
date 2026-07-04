// ==========================
// TASK MANAGER + LOCAL STORAGE
// ==========================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `

            <div>

                <strong style="
                color:${
                    task.priority==="High"
                    ? "#ef4444"
                    : task.priority==="Medium"
                    ? "#f59e0b"
                    : "#22c55e"
                }">

                ${task.priority}

                </strong>

                <span style="
                margin-left:10px;
                text-decoration:${
                    task.completed
                    ? "line-through"
                    : "none"
                }">

                ${task.name}

                </span>

            </div>

            <div>

                <button
                onclick="toggleTask(${index})">

                ${
                    task.completed
                    ? "Undo"
                    : "Complete"
                }

                </button>

                <button
                onclick="deleteTask(${index})">

                Delete

                </button>

            </div>

        `;

        taskList.appendChild(li);

    });

}

function addTask(){

    const input =
    document.getElementById("taskInput");

    const priority =
    document.getElementById("priority");

    if(input.value.trim()===""){

        alert("Please enter a task.");

        return;

    }

    tasks.push({

        name:input.value,

        priority:priority.value,

        completed:false

    });

    input.value="";

    saveTasks();

    renderTasks();

}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    renderTasks();

}

function toggleTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    saveTasks();

    renderTasks();

}

renderTasks();



// ==========================
// PRODUCT DATA
// ==========================

const products=[

{

name:"Laptop",

category:"Laptop",

price:65000,

rating:4.8,

image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"

},

{

name:"Gaming Mouse",

category:"Accessory",

price:1500,

rating:4.5,

image:"https://images.unsplash.com/photo-1527814050087-3793815479db?w=500"

},

{

name:"Mechanical Keyboard",

category:"Accessory",

price:3500,

rating:4.7,

image:"https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500"

},

{

name:"Monitor",

category:"Laptop",

price:12000,

rating:4.4,

image:"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500"

},

{

name:"Headphones",

category:"Accessory",

price:2500,

rating:4.6,

image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"

}

];