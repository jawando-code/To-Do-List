import { format, formatDistance, formatDistanceToNow, formatDuration, formatRelative, subDays } from 'date-fns';
import { ar } from 'date-fns/locale';
import { el, mount, text, setAttr, setChildren, html } from 'redom';
import { Calendar,motion,time } from 'vanilla-calendar-pro';
import 'vanilla-calendar-pro/styles/core.css';
import 'vanilla-calendar-pro/styles/themes/dark/time.css';
import {  folderStorage, taskStorage } from "./application.js";
// import { update } from 'autosize';


const run = (()  => {
window.addEventListener("remove", (e) => {
    const folderHold = document.querySelector('.folder-hold')
    const main = document.querySelector('.main-folder');
    const folder = document.getElementById('d9ca43da-b281-4d19-8467-c5f255e94d8b')
    function simulateFullClick(element){
        ['mousedown', 'mouseup', 'click'].forEach(eventType => {
            element.dispatchEvent(new MouseEvent(eventType, {
            bubbles: true,
            cancelable: true,
            view: window
        }))} )
    }

    simulateFullClick(main)
 
    if(folder){
        const rect = main.getBoundingClientRect();
        const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2)
        console.log(hit)
       console.log(main);
        simulateFullClick(main)
        main.click()
    //    console.log(el.getBoundingClientRect())
    hit.click()
    }
    })
 
})()


 


const createFolder = ( folderName,folderIco, getId) => {
    
    const parentDiv =  document.querySelector('.folder-item-1').parentNode;
    const folderHold = document.querySelector('.folder-item-1')

 


        const folderContent = el('div', {
            'class' : 'folder',
            'spellcheck': "false",
            // 'contenteditable': 'true',
            onkeypress : (e) => { if(e.key === "Enter"){e.preventDefault() } },
             ondblclick : (e) => {folderContent.spellcheck = true},
            onblur : (e) => {folderContent.spellcheck = false, updateFolderJSON()},
            'id':getId

        })


        const folderItem = el('div', {
            'class': 'folder-item',
            onblur : (e) => {updateFolderJSON()},
            onmouseover: (e) => {show()},
            onmouseout: (e) => {hide()}
            // onclick: j
        })

        const icon = el('span', {
            'class': 'material-symbols-outlined',
            'conenteditable': false,

        })

        const deleteBtn = el('span', {
            'class': "material-symbols-outlined",
            'textContent': 'delete',
            // onclick : (e) => {clickMain()}
            
        })
        deleteBtn.classList.add('invisible')
        deleteBtn.classList.add('folder-delete')

        deleteBtn.addEventListener('click', () => {
           queryDelete()
            })

        icon.classList.add('folder-icon')

         if(folderIco){
        icon.textContent = folderIco
        } else if(folderIco === null){
            icon.textContent = 'open_folder'
        }       

       function show() {
            deleteBtn.classList.remove('invisible')
       }

       function hide() {
         deleteBtn.classList.add('invisible')
       }

       function queryDelete() {
            
            const name = folderContent.textContent
            const allTasks = document.querySelectorAll(`.createMainTask[folder='${name}']`)
            const allHolders = document.querySelectorAll(`.taskContainerBox[folder="${name}"]`) 
      
        let deletion = new Event('remove', {
                    bubbles:true,
                    cancelable:true,
                })
            let query = confirm("Deleting will remove all tasks associated with this folder. Continue?")
           
            if(query === true){
                
               allTasks.forEach((task)=> {
                let key = task.dataset.id
                taskStorage().removeFromStore(key)
                
                task.remove()
                    

                })
                allHolders.forEach((holder) => {
                    holder.remove()
                })
                folderStorage().removeFolder(folderItem.textContent)

                folderItem.dispatchEvent(deletion) 
                folderItem.remove()
                
                
                
                        
                return 
                
            } else {
                console.log("No")
            }
        }

       
        function updateFolderJSON(id){
            

            let idMe = folderContent.id;
            let text = folderContent.textContent;
            let iconVa = icon.textContent.trim();

    
               let currentFolder = folderStorage().fetch(idMe)
                if(text === ''){
                    folderContent.textContent = currentFolder.folderName;

                    
                }
                // currentFolder.folderName = text;
                    folderStorage().saveFolder(idMe,text)
                
                 return;
            }
        
        


        folderContent.textContent = folderName;
        folderContent.dataset.id = getId
        


        folderItem.append(icon,folderContent,deleteBtn);

        parentDiv.insertBefore(folderItem, folderHold)
        return;

}




const windowLoad = (()=> { 
window.addEventListener('load', () => {
        getUserFolders()
        return;
    })

      function getUserFolders() {
            let fetch =  folderStorage().fetchAllFolders()
            console.log(fetch.length)
            if(fetch.length !== 0){
            for(let i = 0; i < fetch.length; i++){
                    createFolder(fetch[i].folderName, fetch[i].folderIcon, fetch[i].id)
                    
                }
                return;
            }
        }
})()





function createTask(task,completedStatus,id,fold, note){

    const uiMain = document.querySelector('.uiMain')
    const folders = document.querySelectorAll('.folder')
    

    window.addEventListener('load', () => {
            getSavedCompletionStat() 
                   
    })

  

    const taskContainerBox = el('div', {
            'class': "taskContainerBox",
            onmouseover: (e) => {showOptions()},
            onmouseout: (e) => {hideOptions()},
            onfocus: (e) => {showOptions()},
            onblur: (e) => {hideOptions()},
    })


    const calendarLog = el('div',{
        'class' : 'calendar-log',
        onclick : (e) => {getUserDate()}

    })
        // calendarLog.classList.add('hidden')

    



    
   

    const createMain = el('div', {
        'class': "createMainTask",
        'data-placeholder': "Add task...",
        'contenteditable': true,
        'data-id': getID(),
        'spellcheck': true,
        'tabIndex': 0,
        'ariaPlaceholder': "Add task",
        'textContent': "",
        onfocus: (e) => {add_spellcheck(), getData(), showOptions(), showNotes()},
        onblur : (e) => {remove_spellcheck(), saveDataToLocal(),removeFromLocal()}


                
    },)

        function getID() {
            if(id){
                return id;
            } else if(!id){
                return crypto.randomUUID()
            }
        }

        function getDataFolder() {
            const checkFolder = document.querySelector('[selected-folder="true"]').children[1]
            const folderName = checkFolder.textContent
            if(fold){
            createMain.setAttribute('folder', fold)
            } else{
                createMain.setAttribute('folder', folderName)
            }
        }

        function showOptions() {
            deleteButton.classList.remove('invisible')
            createCalendar.classList.remove('invisible')

            return
        }

        function hideOptions() {
            deleteButton.classList.add('invisible')
            createCalendar.classList.add('invisible')
            return

        }
    

        function add_spellcheck(){
            createMain.spellcheck = true;
            createMain.contentEditable = true
        }


        function remove_spellcheck() {
            createMain.spellcheck = false;
            createMain.contentEditable = false
        }

        function showNotes() {
            createNotes.classList.remove('hidden')
        }

        function hideNotes() {

            let text = createNotes.textContent.trim()
            if(text === ''){
            createNotes.classList.add('hidden')
            }
        }
        function saveDataToLocal() {
            const checkFolder = document.querySelector('[selected-folder="true"]').children[1]
            const folderName = checkFolder.textContent
     

            const key = createMain.dataset.id;
            let status;
            function statusCheck() {
            if(createRadio.textContent === 'radio_button_unchecked'){
                
               return status = "uncompleted"
            }
            else if(createRadio.textContent === "radio_button_checked"){
                      
               return status = "completed"
          
            }
        }
            const textData = createMain.textContent.trim()
            if(textData){
                statusCheck()
                taskStorage().save(key,textData, status, folderName)
                            }
        }
        function removeFromLocal(e) {
            const textData = createMain.textContent.trim()
            const id = createMain.dataset.id;
            
            if(textData === ""){
            
            taskStorage().removeFromStore(id)
            taskContainerBox.remove()
            hr.remove()
            
            }
        }


       
        function statusCheck() {
            if(createRadio.textContent === 'radio_button_unchecked'){
                
                return "uncompleted"
            }
            else if(createRadio.textContent === "radio_button_checked"){
                      
                return "completed"
          
            }
        }

         
    


    function getData() {
        const id = createMain.dataset.id
        const key = taskStorage().fetch(id);
        
    }

    if(task){
        createMain.textContent = `${task}`;
    }




    const createRadio = el('span', { 
                'class': 'radio',
                'textContent': 'radio_button_unchecked',
                onclick: (e) => {checkRadioButton(),saveState()},
                },)
                createRadio.classList.add('material-symbols-outlined')


                function checkRadioButton () {
                    const checkText = createMain.textContent.trim()
                        if(checkText === '')return;
                        createRadio.textContent === "radio_button_unchecked" ? createRadio.textContent = "radio_button_checked" : createRadio.textContent = "radio_button_unchecked"
                        if(createRadio.textContent === 'radio_button_unchecked'){
                                  createMain.classList.remove('strikethrough')
                        } else if(createRadio.textContent === 'radio_button_checked'){
                                      createMain.classList.add('strikethrough')
                        }
                    }

                function saveState() {
                    const key = createMain.dataset.id;
                    const checkText = createMain.textContent.trim()
                    const fetchObj = taskStorage().fetch(key)
                    // console.log(fetchObj)
                    // console.log(key)
                
            
                    if(createRadio.textContent === "radio_button_unchecked"){
                            fetchObj.details.status = 'uncompleted'
                            
                            taskStorage().save(key,checkText, "uncompleted")
                            return
                        }
                        else if(createRadio.textContent === "radio_button_checked"){
                            fetchObj.details.status = 'completed'
                            
                        
                            taskStorage().save(key,checkText, "completed")
                            return
                        }
                    }

                    function getSavedCompletionStat() {
                        if(completedStatus){
                            if(completedStatus === "uncompleted"){
                                    
                                    createRadio.textContent = 'radio_button_unchecked'
                                    
                                    
                                        
                                } else if(completedStatus === 'completed'){
                                    const fetch = taskStorage().fetch(id)
                                        createRadio.textContent = "radio_button_checked"   
                                       createMain.classList.add('strikethrough');
                                       

                        }
                        }
                    }

            

        getDataFolder()

                  
    
   const createNotes= el('div', {
        'class' : 'notes',
        'data-placeholder' : 'Add note..',
        'contenteditable' : true,
        onclick : (e) => {showNotesForEdit()},
        onblur : (e) => {hideNotes(), saveNote(), createNotes.spellcheck = false;},
        
   })
        createNotes.classList.add('hidden')
        createNotes.addEventListener('keydown', (e) => {
            if(e.key === "Enter"){
                // saveNote()
                
            }
        })
   function showNotesForEdit() {
        createNotes.classList.remove('hidden');
        createNotes.focus()
   }
   function saveNote() {
        
        let key = createMain.dataset.id;
        let note = createNotes.textContent.trim();

        if(note !== ""){
            console.log('note working',key, note)
            taskStorage().saveNote(key,note)
        
        }
   }
   

   (() => {
        if(note){
         createNotes.textContent = note;
            createNotes.classList.remove('hidden')
            return;    
        }
    })()
   const createCalendar = el('span',{
        'class':'material-symbols-outlined',   
        'textContent':'calendar_add_on',
         'id' : 'ss' + crypto.randomUUID(),
         
        })

        
        createCalendar.classList.add('span')
        createCalendar.classList.add('invisible')

    const hr = el('hr',{
        'class': 'hr'
    })
    const deleteButton = el('span', {
            'class' : 'invisible',
            'textContent' : 'delete',
            onclick: (e) => {remove()}
        })
        deleteButton.classList.add('material-symbols-outlined');
        deleteButton.classList.add('delete-button')
      

        function remove(e){
            // e.preventDefault()
            const key = createMain.dataset.id;
            taskStorage().removeFromStore(key)
            
            taskContainerBox.remove()
            hr.remove()
        }

        
        // deleteButton.classList.add('hidden')
    const doc = document.createElement('div');
        doc.classList.add('doc') 
        dataTag()   


    

        function getDataFolder() {
                    const checkFolder = document.querySelector('[selected-folder="true"]').children[1]
                    const folderName = checkFolder.textContent
                    if(fold){
                    createMain.setAttribute('folder', fold)
                    taskContainerBox.setAttribute('folder', fold )
                    
                    } else {
                        createMain.setAttribute('folder', folderName)
                        taskContainerBox.setAttribute('folder', folderName )
                      


                    }
        }

    function dataTag() {
        const checkFolder = document.querySelector('[selected-folder="true"]').children[1]
        const folderName = checkFolder.textContent
        if(fold){
            doc.setAttribute('folder', fold)

        } else {
            doc.setAttribute('folder', folderName)
        }
    }


    doc.append( createRadio, createMain, createCalendar,deleteButton)
    taskContainerBox.append(doc,createNotes, calendarLog, hr)
    uiMain.append(taskContainerBox)
    if(createMain.textContent == ''){createMain.focus()}
    
    createMain.scrollTo = 0;
    
    return
    
    

} 



function renderSaved() {
    let savedTasks = taskStorage().fetchAll()
    if(savedTasks.length !== 0){
    for(let i = 0; i < savedTasks.length; i++) {
       
        createTask(savedTasks[i].details.task, savedTasks[i].details.status, savedTasks[i].id, savedTasks[i].details.folder, savedTasks[i].details.notes)
    }
    createTask()
    
    return
    }
}

renderSaved()

const uiMain = document.querySelector('.uiMain')



uiMain.addEventListener('keydown', (e) => {
    const currentTask = e.target.closest('.createMainTask')
    const allTasks = [...document.querySelectorAll('.createMainTask')]
    const checkIfInputsEmpty = allTasks.some((mainTask) => mainTask.textContent === '')
    const createNotes = document.querySelectorAll('.notes')
    let focusLog = [];
    let focusStatus = false;

    
    if(e.key === "Enter"){
        e.preventDefault()
        createNotes.forEach((note) => {
            const focus = document.activeElement === note
            if(focus === true) {focusLog.push(focus)};
            
        })
        ;
        (() => {if (focusLog.length > 0) {
    
            focusStatus = true;
        }
        })()

        console.log(focusStatus)
        
        if(checkIfInputsEmpty === false && focusStatus === false) {
            createTask()
            
         }       
        else if(checkIfInputsEmpty === true){
            
            
        }

    }
})



const addTaskButton = document.querySelector('#addtask')

addTaskButton.addEventListener('click', (e) => {
    const mainTasks = [...document.querySelectorAll('.createMainTask')];
    const checkIfInputsEmpty = mainTasks.some( (mainTask) =>  mainTask.textContent == "")

    if(checkIfInputsEmpty == true) return;
    createTask()
    
   

})   
    

const test = document.querySelector('#test')
const spans = document.querySelectorAll('.span')

const options = {
    
}
const calendarLog = document.querySelector('.calendar-log')
const allCalendarLogs = document.querySelectorAll('.calendar-log')
const runLog = (() => {
    console.log(allCalendarLogs.length)
})()
spans.forEach((span)=> {

    span.addEventListener('click', (e) => {
        
        const getSpan = e.target.closest('.span')
        const getSpanID = e.target.closest('.span').id
        const getParent = getSpan.parentNode.parentNode
        const userCalenderDisplay = getParent.children[2];
         console.log(getSpanID)
       
        const id = "#" + getSpanID

         console.log(id)
            new Calendar(`${id}`, {
            extensions: [time],
            inputMode: true,
            onClickDate: (self) => {
                let date = self.context.selectedDates;
        console.log(self.context.selectedDates, "Calender")

        let dateFormat = (formatDistanceToNow(
            date,
            {includeSeconds: false}
        ))
        let wordFormat = (format(
            date,"EEEE, MMMM do, yyyy", 
            {includeSeconds:false}
        ))
        console.log(getParent)
        userCalenderDisplay.textContent = `Due ${wordFormat}, ${dateFormat} time.`;
        
    }}).init()
        span.click()
})
})






const addFolderBtn = document.getElementById('add-folder')
const getDialog = document.getElementById('dialog')
const cancelDialog = document.getElementById('cancel-btn')
const getDataFromDialog = document.getElementById('enter-button')
const dialogInput = document.querySelector('.input')
const folderContainer = document.querySelector('.folder-container');
const folderTab = document.querySelector('.folder-container')


addFolderBtn.addEventListener('click', () => {
    getDialog.showModal()
    dialogInput.focus() ; 
   
})








let iconValue;

const icons = document.querySelectorAll('.icons')

    icons.forEach((icon) => {
        icon.addEventListener('click', () => {
          
            icons.forEach(el => el.classList.remove('selected') )
              icon.classList.add('selected');
              dialogInput.focus();

            return iconValue = icon.textContent
        })

      
    })

    
      icons.forEach((icon) => {
            icon.addEventListener('dblclik', () => {
                icons.forEach(el => el.classList.remove('selected'))
            })
        })

getDataFromDialog.addEventListener('click', (e) => {
    // const folder = document.querySelector('.folder')

     const inputText = dialogInput.value;
    if(!inputText){
        dialogInput.focus()
        return;
    }

let iconVal;

const icon = document.querySelector('.icons.selected')
    if(icon){
        iconVal = icon.textContent; 

        } else if(!icon){
            iconVal = "folder_open"

        }

    const makeId = crypto.randomUUID()
    createFolder(inputText, iconVal, makeId)
    // console.log(folder)
    // folderStorage().saveFolder(, inputText, iconVal)
    getDialog.close();
    dialogInput.value = "";
    iconValue = '';
    icons.forEach(el => el.classList.remove('selected') )
    folderStorage().saveFolder( makeId,inputText, iconVal);

    return;
})

getDialog.addEventListener('keypress', (e) => {

    if(e.key === "Enter"){
         const inputText = dialogInput.value;
    if(!inputText){
        dialogInput.focus()
        return;
    }

let iconVal;

const icon = document.querySelector('.icons.selected')
    if(icon){
        iconVal = icon.textContent; 

        } else if(!icon){
            iconVal = "folder_open"

        }

    const makeId = crypto.randomUUID()
    createFolder(inputText, iconVal, makeId)
    // console.log(folder)
    // folderStorage().saveFolder(, inputText, iconVal)
    getDialog.close();
    dialogInput.value = "";
    iconValue = '';
    icons.forEach(el => el.classList.remove('selected') )
    folderStorage().saveFolder( makeId,inputText, iconVal);

    return;
    
    }




})

cancelDialog.addEventListener('click', () => {
    getDialog.close()
    dialogInput.value = "";
    iconValue = '';
    icons.forEach(el => el.classList.remove('selected') )
})



const load = (() => {
const folderTab = document.querySelector('.folderTab')
folderTab.addEventListener('click', (event) => {
    const folder = event.target.closest('.folder-item');
    const specifyFolder = folder?.children[1].textContent;
    const allFolders = document.querySelectorAll('.folder-item')
    const text = specifyFolder;

  

    if(folder){
        
        allFolders.forEach((folder) => {
            folder.classList.remove('selected-folder') 
            folder.removeAttribute('selected-folder')
            
        });
        
        folder.classList.add('selected-folder');
        folder.setAttribute('selected-folder', 'true')
        const uiMain = document.querySelector('.uiMain')
        const getElements = document.querySelectorAll(`.taskContainerBox[folder="${text}"]`)
        const allTasks = document.querySelectorAll('.taskContainerBox')
        
        if(specifyFolder === "All Tasks"){
            allTasks.forEach((task) => {
                task.classList.remove('hidden')
            })
        } else {
            allTasks.forEach((task) => {
                task.classList.add('hidden')
            })
            getElements.forEach((task) => {
                task.classList.remove('hidden')
        })
        }
      
    }
})



} ) ()


// updateUserFolder()




export { renderSaved }
