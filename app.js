let task =[];


const addTask = () =>{
    const getInput = document.querySelector("#newText");
    const text = getInput.value.trim() ;
    
    if(text)
    {
        task.push({text : text, completed : false});

        updateToList();
    }
    
};


const toggleTaskComplete = (index) =>{
   task[index].completed = !task[index].completed;
    updateToList();
}   

const deleteTask = (index) => {
    task.splice(index, 1);
    updateToList();
};


const editTask = (index) =>{
        
        const taskInput = document.querySelector("#newText");
        taskInput.value = task[index].text;

        task.splice(index,1);
        updateToList();

}

let updateToList = () =>{

    const  taskList = document.querySelector("#task-list");
    taskList.innerHTML = '';

    task.forEach((task,index) =>{
        const listItem = document.createElement('li');

        listItem.innerHTML = `
        <div class="taskItem">
            <div class="task ${task.completed ? 'completed' : ''}">
                <input type="checkbox" class="checkbox"  ${task.completed ? 'checked' : ''}>
                <p>${task.text}</p>
            </div>

            <div class="icons">
                <img id="edit" src="edit.png" onClick ="editTask (${index})">
                <img  id="delete" src="bin.png" onClick ="deleteTask (${index})">
            </div>
        </div>
        `;

        const checkbox = listItem.querySelector(".checkbox");
        checkbox.addEventListener('change', ()=> toggleTaskComplete(index));

        taskList.append(listItem);
});


}



document.querySelector("#newTask").addEventListener('click', function(e){
    e.preventDefault();

    addTask();
});