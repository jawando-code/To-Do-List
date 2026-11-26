
import {format, formatDistance, formatRelative, subDays} from 'date-fns';
import {captureTask, captureNote, taskStorage} from "./application.js"
import{el, mount} from "https://redom.js.org/redom.es.min.js"

console.log(el)
const renderUIDialogBox = () => {
    
    const newTaskBox = document.createElement('div');
                newTaskBox.classList.add("newTaskBox")

    const completedTaskRadioIcon = document.createElement("span") 
                completedTaskRadioIcon.classList.add('radio');
                completedTaskRadioIcon.classList.add("material-symbols-outlined");
                completedTaskRadioIcon.textContent = "radio_button_unchecked";
                
    const createMainTask = document.createElement("div")
                createMainTask.classList.add('createMainTask')
                createMainTask.contentEditable = 'true';
                createMainTask.setAttribute('data-placeholder', `Add task...`)
                createMainTask.setAttribute('data-id', crypto.randomUUID())
                createMainTask.spellcheck = true;
                createMainTask.tabIndex = 0;
                createMainTask.role = "Task-reminder";
                createMainTask.ariaPlaceholder = "Add task";
                createMainTask.textContent = '';
               
    const createSubNote = document.createElement("div");
                createSubNote.classList.add('createSubNote')
                createSubNote.contentEditable = true;
                createSubNote.setAttribute('data-placeholder', `Add note...`)
                createSubNote.role = "Additional Notes";
                createSubNote.ariaPlaceholder = "Add note";
                createSubNote.placeholder = "Add note..."
                createSubNote.textContent = "";    

    const moreInfoButton = document.createElement("span")
                moreInfoButton.classList.add('moreInfoButton')               
                moreInfoButton.classList.add("material-symbols-outlined");
                moreInfoButton.textContent = "info";  

    const taskAndNoteContainer = document.createElement('div')
                taskAndNoteContainer.classList.add('taskAndNoteContainer');

    const uiMain = document.querySelector(".uiMain") 


     const renderNewTaskandEventListen = () => {  
         taskAndNoteContainer.append(createMainTask,createSubNote)
                newTaskBox.append(completedTaskRadioIcon, taskAndNoteContainer, moreInfoButton)
                uiMain.append(newTaskBox);
                createMainTask.focus();
                createMainTask.scrollTo = 0;

    }

    const renderSavedTasksToDom = () => {    
        
        let array = [];
        taskStorage().fetchAll(array)
       console.log(array)

        for(let i = 0; i < array.length; i++) {
          let task = array[i].task
          let subNote = array[i].subNote
          let key = array[i].key
        // createSubNote.textContent = subNote;
        // createMainTask.textContent = task;
        // createMainTask.dataset.id = key
        // renderNewTaskandEventListen()

        // }
        // forEach((array.task) => {
        //     createMainTask.textContent = ${task}
        // })

        // forEach((array.subNote) => {
        //     createSubNote.textContent = ${subNote}
        // })
        

    }
}

     renderSavedTasksToDom()

    
    taskAndNoteContainer.append(createMainTask,createSubNote)
                
    newTaskBox.append(completedTaskRadioIcon, taskAndNoteContainer, moreInfoButton)
    uiMain.append(newTaskBox);

    createMainTask.focus()

   


    createMainTask.addEventListener('focus', () => {
        createMainTask.scrollTo = 0;
        createSubNote.classList.remove('hidden');
        moreInfoButton.classList.remove('hidden');    
    })

    createMainTask.addEventListener('blur', (e) => {
        if(createMainTask.textContent !== ''){
            const newId = createMainTask.dataset.id
            const newTask = new captureTask(`${createMainTask.textContent}`,newId )
            
            createMainTask.scrollTo = 0;
            moreInfoButton.classList.add('hidden')


            return taskStorage().save(newId, newTask)

            } else if(createMainTask.textContent === ''){
                newTaskBox.remove()
                // renderUIDialogBox().renderNewTaskandEventListen()
                e.preventDefault()
        

        }
    })

    createMainTask.addEventListener('keydown', function(e) {
            if(e.key === "Enter"){
              if(createMainTask.textContent !== '' ){
                renderUIDialogBox().renderNewTaskandEventListen()
           
                e.preventDefault()
                    if(createSubNote.textContent === ''){
                        createSubNote.classList.add('hidden')
                    }
                    
                        } else {
                           
                        return;
                        
                    }
            }
    })

 

    createSubNote.addEventListener('blur', () => {
        const subNote = createSubNote.textContent.trim();
        const taskNote = createMainTask.textContent.trim()
        const id = createMainTask.dataset.id
        createSubNote.spellcheck = false;

        if(subNote){
               const newData = new captureNote(taskNote, id, subNote)
                return taskStorage().save(id, newData)
        } else if(!subNote){
            createSubNote.textContent = '';
            createSubNote.classList.add('hidden')
        }
    })


    createSubNote.addEventListener('focus', ()=> {
        createSubNote.classList.remove('hidden')
        createSubNote.focus();
        createSubNote.spellcheck = true;
    })


    completedTaskRadioIcon.addEventListener('click', () => {
        const currentSpan = completedTaskRadioIcon.textContent.trim()
            if(currentSpan === "radio_button_unchecked"){
                    completedTaskRadioIcon.textContent = "radio_button_checked" 
                    createMainTask.classList.add('strikethrough')
                } else {
                    completedTaskRadioIcon.textContent = 'radio_button_unchecked'
                    createMainTask.classList.remove('strikethrough')
            }; 

        
    })

    
    return{
        renderNewTaskandEventListen, 
        renderSavedTasksToDom
    }

}

renderUIDialogBox().renderNewTaskandEventListen()


const checkEntry = () => {
    const uiMain = document.querySelector('.uiMain');

        uiMain.addEventListener('keydown', function(e){
            if(e.key === "Escape"){
               const currentTask = e.target.closest(".createMainTask")
               const wholeTask = e.target.closest(".newTaskBox")

               if(currentTask.value === ''){ 
                wholeTask.remove()
               } else if(currentTask.value !== ''){
                wholeTask.focusout()

                }


        
            }
    })

        
}



const addTaskButton = document.querySelector('#addtask')
const uiMain = document.querySelector('.uiMain')

// const config = {
//     childList: true
// }

// const callback = function(mutationList, observer){
//     for(let mutation of mutationList){
//         if(mutation.type === 'childList') {
//             console.log('A child node has been added or removed.')
//         }
//     }
// }

// const observer = new MutationObserver(callback);
// observer.observe(uiMain, config)



addTaskButton.addEventListener('click', (e)=> {
  
    renderUIDialogBox().renderNewTaskandEventListen()
    console.log(`Add task render`)
    
  
    
})



uiMain.addEventListener('click', ()=> {
   
    checkEntry()
    
})

export{renderUIDialogBox}
