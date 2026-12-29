import { id } from "date-fns/locale"



const allTasks = []

const taskStorage = () => {
    
    const fetch = (key) => {
        const getAllTasks = JSON.parse(localStorage.getItem('myTasks') || "[]")
        let findKey = getAllTasks.find(task => task.id === key)
        if(findKey){
            console.log(findKey)
            return findKey
        }
            
    }

    const removeFromStore = (key) => {
        const getAllTasks = JSON.parse(localStorage.getItem('myTasks') || "[]");
         let findKey = getAllTasks.find(task => task.id === key)
        if(findKey){
            const newIndex = getAllTasks.indexOf(findKey)
            console.log(newIndex)
            getAllTasks.splice(newIndex, 1)
            localStorage.setItem('myTasks', JSON.stringify(getAllTasks) )
            return;
        }
    }    

    const save = (ids, tasks, stats, folder,subNotes) => {
    
        if(!folder){
        folder = "default"
    }
        class Task{
            constructor(id, {task,status}){
                this.id = id
                this.details = {task,status,folder,subNotes}
            }
         }   

        const getAllTasks = JSON.parse(localStorage.getItem("myTasks") || "[]")
      
   
        const findID = getAllTasks.find(task => task.id === ids)

        if(findID){
            findID.details.task = tasks;
            findID.details.status = stats;
            findID.details.notes = subNotes;
            findID
            localStorage.setItem('myTasks', JSON.stringify(getAllTasks))
            return;
      } else {
            const newTask = new Task (ids, {task: tasks, status:stats, note:subNotes, folder:'default'} );
            console.log(newTask)
            getAllTasks.push(newTask)
        
            localStorage.setItem('myTasks', JSON.stringify(getAllTasks))
            return
      }

    }

    const getNote = (id, note) => {
        const getAllTasks = JSON.parse(localStorage.getItem('myTasks') || "[]");
        const getId = getAllTasks.find(task => task.id = id);
        return getId;
    }
    const saveNote = (id,note) => {
        const getAllTasks = JSON.parse(localStorage.getItem('myTasks') || "[]");
        const getId = getAllTasks.find(task => task.id === id);
        if(getId){
            getId.details.notes = note
            console.log(getId.details.notes)
            localStorage.setItem('myTasks', JSON.stringify(getAllTasks))
        }
        else {
            return;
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
        removeFromStore,
        save, 
        getNote,
        saveNote,
        fetchAll
        }

}


const folderStorage = () => {
    const getFolders =  JSON.parse(localStorage.getItem('myFolders') || "[]");

    const  fetchAllFolders = () => {
       
        return getFolders;
        

    }

    const saveFolder = (id,folderName, folderIcon) => {

         const checkID = getFolders.find(folder => folder.id === id);


        class folderDetails{
            constructor(id,{folderName,folderIcon}){
            this.id = id,
            this.folderName = folderName,
            this.folderIcon = folderIcon
            }
        }

       
        if(checkID){    
            checkID.folderName = folderName;
            // checkID.folderIcon = folderIcon
            checkID
            localStorage.setItem('myFolders', JSON.stringify(getFolders));
            
            }else if(!checkID){
                const fold = new folderDetails( id, {folderName,folderIcon} )
                 getFolders.push(fold)
                  localStorage.setItem('myFolders', JSON.stringify(getFolders))
                return
            }
        
        
        
       

      

    }

    const fetch = (id) => {
       let findFolder = getFolders.find(folder => folder.id === id);
        if(findFolder){
                return findFolder
        
        
        }
    }

    const removeFolder = (id, folderName) => {
        const findFolder = getFolders.find(folder => folder === folderName ) 

        const folderIndex = getFolders.indexOf(findFolder)
        getFolders.splice(folderIndex,1)
        localStorage.setItem('myFolders', JSON.stringify(getFolders) )


     

 }


    return{
        fetch,
        fetchAllFolders,
        saveFolder,
        removeFolder
    }
}




export {
    taskStorage,folderStorage
}