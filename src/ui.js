
import { format, formatDistance, formatRelative, subDays } from 'date-fns';
import { captureTask, captureNote, taskStorage } from "./application.js"
import { ar } from 'date-fns/locale';
import { el, mount, text, setAttr, setChildren } from 'redom';


function createMain(task,completedStatus,id){


const uiMain = document.querySelector('.uiMain')
const currentTask = document.querySelector('.createMainTask')

window.addEventListener('load', () => {
    getSavedCompletionStat()
})

const newTaskBox = el('div', {
    'class': "newTaskBox"
})



    const createRadio = el('span', { 
        'class': 'radio',
        'textContent': 'radio_button_unchecked',
        onclick: (e) => {checkRadioButton(),saveState()},
        

    },)


    createRadio.classList.add('material-symbols-outlined')

            function checkRadioButton () {
                if(createMain.textContent.trim() === "")return;
                createRadio.textContent === "radio_button_unchecked" ? createRadio.textContent = "radio_button_checked" : createRadio.textContent = "radio_button_unchecked"
            }
            function saveState() {
            const idhere = createMain.dataset.id
                const fetchObj = taskStorage().fetch(idhere)
                const text = createMain.textContent.trim();
                if(text === '') return;

                if(createRadio.textContent === "radio_button_unchecked"){
                    fetchObj.completedStatus = 'unchecked'
                    console.log(fetchObj)
                    taskStorage().save(idhere, fetchObj)
                    return
                }
                else if(createRadio.textContent === "radio_button_checked"){
                    fetchObj.completedStatus = 'checked'
                    console.log(fetchObj)
                    taskStorage().save(idhere,fetchObj)
                    return
                }
            }

            function getSavedCompletionStat() {
                if(completedStatus){
                    if(completedStatus === "unchecked"){
                            const fetch = taskStorage().fetch(id)
                            createRadio.textContent = 'radio_button_unchecked'
                            fetch.completedStatus = "unchecked"
                            taskStorage().save(id, fetch)
                                
                        } else if(completedStatus === 'checked'){
                            const fetch = taskStorage().fetch(id)
                                createRadio.textContent = "radio_button_checked"   
                                fetch.completedStatus = "checked"
                                taskStorage().save(id, fetch)     
                    
                            
                        }

                }
            }


const createMain = el('div', {
        'class': "createMainTask",
        'data-placeholder': "Add task...",
        'contenteditable': true,
        'data-id': getID(),
        'spellcheck': true,
        'tabIndex': 0,
        'ariaPlaceholder': "Add task",
        'textContent': "",
        
        onfocus: (e) => {focus(), getData()},
        onblur : (e) => {uiUpdate(), saveDataToLocal()}


                
    },)

    function getID() {
        if(id){
            return id;
        } else if(!id){
            return crypto.randomUUID()
        }
    }


    function focus(){
         createMain.spellcheck = true;
        createMain.contentEditable = true
    }


    function uiUpdate() {
        createMain.spellcheck = false;
        createMain.contentEditable = false
    }

    function saveDataToLocal() {
        const textData = createMain.textContent.trim()
        const id = createMain.dataset.id;
        console.log(id)
        if(textData){
        const fetch = taskStorage().fetch(id)
        const obj = new captureTask(textData, id )
            
            taskStorage().save(id,obj)
        
    }
}

    function getData() {
        const id = createMain.dataset.id
        const key = taskStorage().fetch(id);
        // const task = createMain.textContent; 
        
    }

    if(task){
        createMain.textContent = `${task}`;
    }

   


    newTaskBox.append( createRadio, createMain)
    uiMain.append(newTaskBox)
    if(createMain.textContent == ''){createMain.focus()}
    
    createMain.scrollTo = 0;
    return
    
    

} 



function renderSaved() {
    let savedTasks = [];
        taskStorage().fetchAll(savedTasks)
    for(let i = 0; i < savedTasks.length; i++) {

        createMain(savedTasks[i].task, savedTasks[i].completedStatus, savedTasks[i].id )
    }
    createMain()
    
    
}

renderSaved()

const uiMain = document.querySelector('.uiMain')



uiMain.addEventListener('keydown', (e) => {
    const currentTask = e.target.closest('.createMainTask')
    if(e.key === "Enter"){
        e.preventDefault()

        if(currentTask.textContent !== ''){

            currentTask.blur()
            createMain()
            e.preventDefault();
            return;
        }       


    }
})




// const renderUIDialogBox = () => {

//     const newTaskBox = document.createElement('div');
//     newTaskBox.classList.add("newTaskBox");

//     const completedTaskRadioIcon = document.createElement("span")
//     completedTaskRadioIcon.classList.add('radio');
//     completedTaskRadioIcon.classList.add("material-symbols-outlined");
//     completedTaskRadioIcon.textContent = "radio_button_unchecked";

//     const createMainTask = document.createElement("div")
//     createMainTask.classList.add('createMainTask')
//     createMainTask.contentEditable = 'true';
//     createMainTask.setAttribute('data-placeholder', `Add task...`)
//     createMainTask.setAttribute('data-id', crypto.randomUUID())
//     createMainTask.spellcheck = true;
//     createMainTask.tabIndex = 0;
//     createMainTask.role = "Task-reminder";
//     createMainTask.ariaPlaceholder = "Add task";
//     createMainTask.textContent = '';

//     const createSubNote = document.createElement("div");
//     createSubNote.classList.add('createSubNote')
//     createSubNote.contentEditable = true;
//     createSubNote.setAttribute('data-placeholder', `Add note...`)
//     createSubNote.role = "Additional Notes";
//     createSubNote.ariaPlaceholder = "Add note";
//     createSubNote.placeholder = "Add note..."
//     createSubNote.textContent = "";

//     const moreInfoButton = document.createElement("span")
//     moreInfoButton.classList.add('moreInfoButton')
//     moreInfoButton.classList.add("material-symbols-outlined");
//     moreInfoButton.textContent = "info";

//     const taskAndNoteContainer = document.createElement('div')
//     taskAndNoteContainer.classList.add('taskAndNoteContainer');

//     const uiMain = document.querySelector(".uiMain")


//     const renderNewTaskandEventListen = () => {
//         taskAndNoteContainer.append(createMainTask, createSubNote)
//         newTaskBox.append(completedTaskRadioIcon, taskAndNoteContainer, moreInfoButton)
//         uiMain.append(newTaskBox);
//         createMainTask.focus();
//         createMainTask.scrollTo = 0;

//     }


//     taskAndNoteContainer.append(createMainTask, createSubNote)

//     newTaskBox.append(completedTaskRadioIcon, taskAndNoteContainer, moreInfoButton)
//     uiMain.append(newTaskBox);

//     createMainTask.focus()


//     createMainTask.addEventListener('focus', () => {
//         createMainTask.scrollTo = 0;
//         createSubNote.classList.remove('hidden');
//         moreInfoButton.classList.remove('hidden');
//     })





//     createMainTask.addEventListener('blur', (e) => {
//         if (createMainTask.textContent !== '') {
//             createMainTask.spellcheck = false;
//             const newId = createMainTask.dataset.id
//             const newTask = new captureTask(`${createMainTask.textContent}`, newId)

//             moreInfoButton.classList.add('hidden')
//             return taskStorage().save(newId, newTask)


//         } else if (createMainTask.textContent === '') {
//             newTaskBox.remove()
//             e.preventDefault()


//         }
//     })

//     createMainTask.addEventListener('keydown', function (e) {
//         if (e.key === "Enter") {
//             if (createMainTask.textContent !== '') {
//                 renderUIDialogBox().renderNewTaskandEventListen()

//                 e.preventDefault()
//                 if (createSubNote.textContent === '') {
//                     createSubNote.classList.add('hidden')
//                 }

//             } else {

//                 return;

//             }
//         }
//     })



//     createSubNote.addEventListener('blur', () => {
//         const subNote = createSubNote.textContent.trim();
//         const taskNote = createMainTask.textContent.trim()
//         const id = createMainTask.dataset.id
//         createSubNote.spellcheck = false;

//         if (subNote) {
//             const newData = new captureNote(taskNote, id, subNote)
//             return taskStorage().save(id, newData)
//         } else if (!subNote) {
//             createSubNote.textContent = '';
//             createSubNote.classList.add('hidden')
//         }
//     })


//     createSubNote.addEventListener('focus', () => {
//         createSubNote.classList.remove('hidden')
//         createSubNote.focus();
//         createSubNote.spellcheck = true;
//     })


//     completedTaskRadioIcon.addEventListener('click', () => {
//         const currentSpan = completedTaskRadioIcon.textContent.trim()
//         if (currentSpan === "radio_button_unchecked") {
//             completedTaskRadioIcon.textContent = "radio_button_checked"
//             createMainTask.classList.add('strikethrough')
//         } else {
//             completedTaskRadioIcon.textContent = 'radio_button_unchecked'
//             createMainTask.classList.remove('strikethrough')
//         };


//     })


//     return {
//         renderNewTaskandEventListen,
//         // renderSavedTasksToDom
//     }

// }



// const checkEntry = () => {
//     const uiMain = document.querySelector('.uiMain');

//     uiMain.addEventListener('keydown', function (e) {
//         if (e.key === "Escape") {
//             const currentTask = e.target.closest(".createMainTask")
//             const wholeTask = e.target.closest(".newTaskBox")

//             if (currentTask.value === '') {
//                 wholeTask.remove()
//             } else if (currentTask.value !== '') {
//                 wholeTask.focusout()

//             }



//         }
//     })


// }



const addTaskButton = document.querySelector('#addtask')

addTaskButton.addEventListener('click', (e) => {
    const mainTasks = [...document.querySelectorAll('.createMainTask')];
    const checkIfInputsEmpty = mainTasks.some( (mainTask) =>  mainTask.textContent == "")

    if(checkIfInputsEmpty == true) return;
    createMain()
    
    for(let i = 0; i < mainTasks.length; i++){
        // console.log(mainTasks[i].textContent.trim())
        
    }

   

})   
    

export { renderSaved }
