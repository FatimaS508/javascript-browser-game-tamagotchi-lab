/*------------------------ Cached Element References ------------------------*/
/*const playElement= document.querySelector('#play')
const feedElement=document.querySelector('#feed')
const sleepElement=document.querySelector('#sleep')
console.log(playElement)
console.log(feedElement)
console.log(sleepElement)*/

//stat display
const boredomStatEl=document.querySelector('#boredom-stat')
const hungerStateE2=document.querySelector('#hunger-stat')
const sleepnessStateE3=document.querySelector('#sleepiness-stat')

//controller section for buttons
const playBtnE1= document.querySelector('#play')
const feedBtnE2=document.querySelector('#feed')
const sleepBtnE3=document.querySelector('#sleep')

//display game status or message
const gameMessageEl=document.querySelector('#message')
//console.log(gameMessageEl)

const resetBtnEl=document.querySelector('#restart')
//console.log(resetBtnEl)








/*-------------------------------- Constants --------------------------------*/



/*---------------------------- Variables (state) ----------------------------*/
let state={
    boredom: 0,
    hunger: 0,
    sleepiness: 0
}
let timer
let gameOver



/*-------------------------------- Functions --------------------------------*/
function render(){
    console.log('page is updating')
}
function handleClick(){

}


/*----------------------------- Event Listeners -----------------------------*/

