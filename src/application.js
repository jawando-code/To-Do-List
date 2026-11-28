
const taskStorage = () => {
    const fetch = (key) => {
            const keyValue = JSON.parse(localStorage.getItem(key))
            return keyValue;
    }

    const save = (id,value) => {
            const string = JSON.stringify(value)
            localStorage.setItem(id,string)
    }

    const fetchAll = (arr) => {   
        Object.keys(localStorage).forEach((key) => {
                const value = localStorage.getItem(key)
                
                const parse = JSON.parse(value) 
               
                arr.push(parse)
                return
            })
    }

    return{
        fetch,
        save, 
        fetchAll
    }

}



class captureTask {
        constructor(
            task, 
            id,
            completedStatus = ''
        ) 
    
    {
        this.task = task;
        this.id = id
        this.completedStatus = completedStatus
    }

}


class captureNote extends captureTask{
    constructor(task, id, subNote){
        super(task,id);
        this.subNote = subNote
    }
}



        // this.dateCreated = dateCreated,
        // this.dueDate = dueDate;
        // this.colorTag = colorTag;
        // this.folder = folder
        // this.completeStatus = completeStatus;

export {
taskStorage, captureTask, captureNote
}