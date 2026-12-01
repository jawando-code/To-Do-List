
import { format, formatDistance, formatRelative, subDays } from 'date-fns';
import {  taskStorage } from "./application.js"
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
                const get = taskStorage().fetchAll()
            

                if(createRadio.textContent === "radio_button_unchecked"){
                    fetchObj.taskValue.status = 'unchecked'
                    fetchObj
                    taskStorage().save(idhere,fetchObj)
                    return
                }
                else if(createRadio.textContent === "radio_button_checked"){
                    fetchObj.taskValue.status = 'checked'
                    fetchObj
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
        
         const key = createMain.dataset.id;
         const textData = createMain.textContent.trim()
        

        function createValues (task,status) {
            return {
                 task,status}
        }
        function statusCheck() {
            if(createRadio.textContent === 'radio_button_unchecked'){
                return "uncompleted"
            }
            else if(createRadio.textContent === "radio_button_checked"){
                return "completed"
            }
        }
        
        if(textData !== ''){
        const status  = statusCheck()
        const task = createValues(textData,status)
       
        const save = taskStorage().save(key,task)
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
    let savedTasks = taskStorage().fetchAll()
    if(savedTasks){
    for(let i = 0; i < savedTasks.length; i++) {
       
        createMain(savedTasks[i].taskValue.task, savedTasks[i].taskValue.status, savedTasks[i].id )
    }
    createMain()
    
    return
    }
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



const addTaskButton = document.querySelector('#addtask')

addTaskButton.addEventListener('click', (e) => {
    const mainTasks = [...document.querySelectorAll('.createMainTask')];
    const checkIfInputsEmpty = mainTasks.some( (mainTask) =>  mainTask.textContent == "")

    if(checkIfInputsEmpty == true) return;
    createMain()
    
   

})   
    

export { renderSaved }
