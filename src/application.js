const allTasks = []

const taskStorage = () => {
    
    const fetch = (key) => {
        const getAllTasks = JSON.parse(localStorage.getItem('myTask') || "[]")
        let findKey = getAllTasks.find(task => task.id === key)
        if(findKey){
            return findKey
        }
            
        }

    const save = (key,value) => {

        const getAllTasks = JSON.parse(localStorage.getItem("myTasks") || "[]")
        
        const createTask = (id, value) => {
            return{ id, taskValue: value
            }
        }

        const getID = getAllTasks.find(task => task.id === key)
            if(getID){
                getID.taskValue = value
                getID
            localStorage.setItem('myTasks', JSON.stringify(getAllTasks))
            return
            } else if(!getID){
                const t1 = createTask(key,value)

                getAllTasks.push(t1)
                localStorage.setItem('myTasks', JSON.stringify(getAllTasks) );
                return
            }

    }

   
    const fetchAll = () => {   
        const getAllTasks = JSON.parse(localStorage.getItem('myTasks') || "[]");
        
        if(getAllTasks){
            return getAllTasks
        }        
            
    }

    return{
        fetch,
        save, 
        fetchAll
        }

}





export {
    taskStorage
}