function addTask(){
    const newTask=document.createElement('li') //to create a new li for new task
    const taskList=document.getElementById('taskList') //to access the task ul
    // @ts-ignore
    taskList.appendChild(newTask) //appending a new task into the list
    // @ts-ignore
    newTask.textContent=document.getElementById('inputTask').value 
    // @ts-ignore
    document.getElementById('inputTask').value = ""
    taskMarking(newTask)
    deleteTask(newTask)
}

function deleteTask(newTask){
    const deleteBtn=document.createElement('button')
    deleteBtn.textContent="Delete"
    deleteBtn.classList.add("delete-btn")

    newTask.appendChild(deleteBtn)

    deleteBtn.onclick=function(){
        newTask.remove()
    }
}

function taskMarking(newTask){
    const toggleBtn=document.createElement('button')
    toggleBtn.textContent="Incomplete"
    toggleBtn.classList.add("toggle-btn","incomplete")

    toggleBtn.onclick=function(){
        if(toggleBtn.textContent==="Incomplete"){
            toggleBtn.textContent="Completed"
            newTask.style.opacity = "0.6"
            toggleBtn.classList.remove("incomplete")
            toggleBtn.classList.add("completed")
        }
        else{
            toggleBtn.textContent="Incomplete"
            newTask.style.opacity = "1"
            toggleBtn.classList.remove("completed")
            toggleBtn.classList.add("incomplete")
        }
    }

    newTask.appendChild(toggleBtn)
}