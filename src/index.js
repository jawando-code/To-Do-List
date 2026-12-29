import "./style.css"
import "material-symbols";

    
import {renderSaved} from "./ui.js";
import { taskStorage,folderStorage } from "./application.js";





    
const magicBtn = document.querySelector('.magicButton')
const main = document.querySelector(".main-folder")
magicBtn.addEventListener('click', () => {
main.click()

})

