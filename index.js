let frame2 = document.createElement("div");
frame2.className = "bg-green-200 border border-4 border-green-600  p-5 m-5";
frame2.style.display = "none";
//search div
let searchDiv = document.createElement("div");
let searchBox = document.createElement("input");
searchBox.type = "text";
searchBox.placeholder = "Search task...";
searchBox.classList = "bg-gray-200 border border-2 border-gray-400";
let searchBtn = document.createElement("button");
searchBtn.innerText = "Search";
searchBtn.classList = "bg-gray-400 border border-2 border-gray-600 m-2";

searchBtn.addEventListener("click", () => {
  let searchBoxValue = searchBox.value.toLowerCase();
  frame2.innerHTML = "";
  frame2.appendChild(searchDiv);
  for (let i = 0; i < tasks.length; i++) {
    if (searchBoxValue == tasks[i].taskName.toLowerCase()) {
      addItem(tasks[i].taskName, tasks[i].description, tasks[i].taskDate,tasks[i].id);
      frame2.removeChild(msgDiv);
    } else if (searchBoxValue == "") {
      Swal.fire({
        title: "Error!",
        text: "Enter some value to search",
        icon: "error",
        confirmButtonText: "OK",
      });
      addItem(tasks[i].taskName, tasks[i].description, tasks[i].taskDate,tasks[i].id);
    } else {
      frame2.appendChild(msgDiv);
    }
  }
});
searchDiv.appendChild(searchBox);
searchDiv.appendChild(searchBtn);
frame2.appendChild(searchDiv);

let tasks = retrieveFromLocalStorage();

for (let i = 0; i < tasks.length; i++) {
  let task = tasks[i];
  addItem(task.taskName, task.description, task.taskDate,task.id);
}

mainFrame.className = "bg-slate-100";
let add = document.createElement("button");
add.innerText = "Add";
add.id = "add";
add.className = "bg-blue-600 text-white font-bold rounded w-13 h-10";
let show = document.createElement("button");
show.innerText = "Show";
show.className = "bg-blue-600 text-white font-bold rounded w-13 h-10 m-2";
mainFrame.appendChild(add);
mainFrame.appendChild(show);
//frame 1 created
let frame1 = document.createElement("div");

frame1.className =
  " flex flex-col gap-4 p-5 bg-blue-200 border border-4 border-blue-600  ";

//frame 2 created

mainFrame.appendChild(frame1);
mainFrame.appendChild(frame2);

//Add btn
add.addEventListener("click", () => {
  frameChange();
  show.innerText = "Hide";
});

//show btn
show.addEventListener("click", () => {
  frameChange();
  if (show.innerText == "Show") {
    show.innerText = "Hide";
  } else {
    show.innerText = "Show";
  }
  if (tasks.length == 0) {
    if (frame2.contains(msgDiv) == false) {
      frame2.appendChild(msgDiv);
    }
    frame2.appendChild(msgDiv);
  } else {
    if (frame2.contains(msgDiv)) {
      frame2.removeChild(msgDiv);
    }
  }
});
//frame 1

let addBtn = document.createElement("button");
addBtn.innerText = "Add";
addBtn.className = "bg-blue-700 text-white font-bold rounded w-13 h-10";

let inputBox = document.createElement("input");
inputBox.type = "text";
inputBox.id = "input";
inputBox.placeholder = "Enter Task Name...";
inputBox.className =
  "w-50 h-10 bg-yellow-300 border-2 border-yellow-700 rounded px-2";
let textArea = document.createElement("textarea");
textArea.id = "description";
textArea.placeholder = "Enter Task Description...";

textArea.className =
  "w-60 h-20 bg-orange-300  border-2 border-orange-700 rounded p-2";

frame1.appendChild(inputBox);
frame1.appendChild(textArea);
frame1.appendChild(addBtn);
//addbtn

addBtn.addEventListener("click", () => {
  if (inputBox.value == "" || textArea.value == "") {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Please Enter a Task!",
    });
    return;
  }
  let myInput = getInput();
  let myDescription = getDesciption();
  tasks.push({
    id: Date.now(),
    taskName: myInput,
    description: myDescription,
    taskDate: new Date().toLocaleString()
  });
  addItem(myInput, myDescription);
  if (show.innerText == "Show") {
    show.innerText = "Hide";
  } else {
    show.innerText = "Show";
  }
  
  saveToLocalStorage();
  frameChange();
});
//frame2

//msgDiv
let msgDiv = document.createElement("div");
msgDiv.innerText = "No Task Added";
msgDiv.className = "text-center text-gray-600 font-semibold";

// functions

function getInput() {
  let myInput = document.getElementById("input");
  let result = myInput.value;
  myInput.value = "";
  return result;
}
function getDesciption() {
  let myDescription = document.getElementById("description");
  let result = myDescription.value;
  myDescription.value = "";
  return result;
}

function addItem(myInput, myDescription, taskDate,taskId) {
  let heading = document.createElement("h3");
  heading.innerText = myInput;
  heading.className = "text-lg font-semibold text-gray-900";
  let para = document.createElement("p");
  para.innerText = myDescription;
  para.className = "text-gray-600 break-all truncate ";

  let dateDiv = document.createElement("div");
  dateDiv.innerText = taskDate || new Date().toLocaleString();

  let icon1 = `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="lucide lucide-check-check-icon lucide-check-check"
    >
      <path d="M18 6 7 17l-5-5" />
      <path d="m22 10-7.5 7.5L13 16" />
    </svg>
  `;
  let icon2 = `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="lucide lucide-check-icon lucide-check"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  `;
  let doneBtn = document.createElement("button");
  doneBtn.innerHTML = icon1;
  doneBtn.classList = "bg-blue-500 border-1 rounded-full p-1 m-2";
  let isDone = false;
  doneBtn.addEventListener("click", () => {
    console.log("Button clicked");
    isDone = !isDone;
    if (isDone) {
      doneBtn.innerHTML = icon2;
      task.classList.add("opacity-50");
    } else {
      doneBtn.innerHTML = icon1;
      task.classList.remove("opacity-50");
    }
    saveToLocalStorage();
  });

  let editBtn = document.createElement("button");
  let saveBtn = document.createElement("button");
  let newTaskInput = document.createElement("input");

  let newTaskTextArea = document.createElement("textArea");
  editBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-square-pen-icon lucide-square-pen"><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/></svg>`;
  editBtn.classList = "bg-yellow-500 border-1 rounded-full p-1 m-2";
  editBtn.addEventListener("click", () => {
    saveBtn.style.display = "block";
    editBtn.style.display = "none";
    heading.innerHTML = "";
    para.innerHTML = "";
    newTaskInput.type = "text";
    newTaskInput.value = myInput;
    newTaskInput.classList =
      "w-50 h-10 bg-gray-300 border-2 border-gray-700 rounded px-2";

    newTaskTextArea.type = "text";
    newTaskTextArea.value = myDescription;
    newTaskTextArea.classList =
      "bg-gray-300 border-2 border-gray-700 rounded px-2";
      dateDiv.innerHTML=new Date().toLocaleString();
  
    task.prepend(newTaskTextArea);
    task.prepend(newTaskInput);
  
    saveToLocalStorage();
  });

  saveBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-save-check-icon lucide-save-check"><path d="M12.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4v4.35"/><path d="m16 19 2 2 4-4"/><path d="M17 15.13V14a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/></svg>`;
  saveBtn.classList = "bg-black text-white border-1 rounded-full m-2 p-1";
  saveBtn.style.display = "none";
  saveBtn.addEventListener("click", () => {
    heading.innerText = newTaskInput.value;
    para.innerText = newTaskTextArea.value;
    let newDate=new Date().toLocaleString();
    dateDiv.innerText=newDate;
    for(let i=0;i<tasks.length;i++){
      if(tasks[i].id === taskId){
      tasks[i].taskName = newTaskInput.value;
      tasks[i].description = newTaskTextArea.value;
      tasks[i].taskDate=newDate;
    }
    } 

    saveToLocalStorage();

    newTaskInput.remove();
    newTaskTextArea.remove();

    heading.style.display = "block";
    para.style.display = "block";
    dateDiv.style.display = "block";

    editBtn.style.display = "inline-block";
    saveBtn.style.display = "none";
  });

  let deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash2-icon lucide-trash-2"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`;
  deleteBtn.classList = "bg-red-500 border-1 rounded-full m-2 p-1";
  deleteBtn.addEventListener("click", () => {
    tasks = tasks.filter((t) => t.id !== taskId);
    task.remove();
    saveToLocalStorage();
  });

  let task = document.createElement("div");
  task.classList = "bg-white border border-gray-300 rounded-lg p-4 m-3 shadow";

  task.appendChild(heading);
  task.appendChild(para);
  task.appendChild(dateDiv);
  let readMoreLess = document.createElement("button");
  readMoreLess.innerText = "Read More";
  readMoreLess.className = "text-blue-700";
  if (myDescription.length > 100) {
    readMoreLess.addEventListener("click", () => {
      readMoreLessBtn(readMoreLess, para);
    });
    task.appendChild(readMoreLess);
  }
  task.appendChild(doneBtn);
  task.appendChild(editBtn);
  task.appendChild(saveBtn);
  task.appendChild(deleteBtn);

  frame2.appendChild(task);
}

function frameChange() {
  if (frame1.style.display == "none") {
    frame1.style.display = "flex";
    frame2.style.display = "none";
    console.log("if case");
  } else if (frame2.style.display == "none") {
    frame2.style.display = "block";
    frame1.style.display = "none";
    console.log("else if case");
  }
  console.log("main add listener");
}
function saveToLocalStorage() {
  let taskString = JSON.stringify(tasks);
  localStorage.setItem("tasks", taskString);
}
function retrieveFromLocalStorage() {
  let taskString = localStorage.getItem("tasks");
  if(!taskString){
    return [];
  }
  let taskArray = JSON.parse(taskString);
  return taskArray;
}
function readMoreLessBtn(readMoreLess, para) {
  if (readMoreLess.innerText == "Read More") {
    readMoreLess.innerText = "Read Less";
    para.className = "text-gray-600 break-all";
  } else {
    readMoreLess.innerText = "Read More";
    para.className = "text-gray-600 truncate";
  }
}
