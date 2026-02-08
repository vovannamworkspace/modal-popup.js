import {modalData} from "./data.js";
import {filterState} from "./filterState.js";

const button = document.querySelector(".button");
const form = document.querySelector(".form");

export function renderButton(){
    button.innerHTML = "";
    
    modalData.forEach(function(p){
        const element = document.createElement('div');
        element.classList.add('button-item');
        element.dataset.id = p.id;

        element.innerHTML = p.title;

        button.append(element);
    })
}

function renderForm(){
    form.innerHTML = "";
    modalData.forEach(function(p){
        const element1 = document.createElement('div');

        element1.classList.add('form_container');
        element1.dataset.id = p.id;

        
        if(filterState.modalId === p.id){
            element1.classList.add('active');
        } 

        element1.innerHTML =
        `   
            <span class = "close-btn">X</span>
            ${p.content};
        ` 
        form.append(element1);
    })
}


button.addEventListener('click',function(e){
    const clickCheck = e.target.closest('.button-item');
    if(!clickCheck) return;

    filterState.modalId = clickCheck.dataset.id;
    updateUI();
})

form.addEventListener('click', function(e){
    const clickCheck = e.target.closest('.form_container');
    const clickCheck2 = e.target.closest('form');

    if(!clickCheck || clickCheck2) return;
    
    filterState.modalId = null;
    updateUI();

})

export function updateUI(){
    renderForm();
}