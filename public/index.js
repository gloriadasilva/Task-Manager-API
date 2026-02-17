
const getBtn = document.querySelector('.submitBtn')

const inputValue = document.querySelector('.inputValue')

const display = document.querySelector('.displayData')

const allTask = async ()=>{
    try {
            const sendRequest  = await axios.get('/api/v1/all-tasks')
            const taskArray = sendRequest.data
            const displayAvailableTask =taskArray.map((data)=>{
                const iD = data._id
                return `
                <div> ${data.taskName}
                <input type="checkbox" class="checked" id=${iD}></div>
                `
            })
            display.innerHTML = displayAvailableTask.join('')
     } catch (error) {
        console.log(error);   
     }

}
allTask();

const addTask = getBtn.addEventListener('click', async (e)=>{
    e.preventDefault();
    const getValue = inputValue.value;    
    try {
      const response = await axios.post('/api/v1/create-tasks', {taskName: getValue})
      
      const taskName = response.data.task.taskName;
      const taskId = response.data.task._id
      
      const displayItems = `
      <div> ${taskName}
      <input type="checkbox" id=${taskId} class="checked"> </div>
      `
      const addNewTask = document.createElement('div')
      addNewTask.innerHTML = displayItems
      display.appendChild(addNewTask)
      
    } catch (error) {
        console.log(error.message);
        
    }

    inputValue.value = " "
})


const deleteTask = display.addEventListener('change', async(e)=>{
    try {
        const clickedBoxId = e.target.id
    
        const response = await axios.delete(`/api/v1/delete-task/${clickedBoxId}`)
        allTask();
    } catch (error) {
        console.log(error);
        
    }    
})
