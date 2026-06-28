/*------------------------ Cached Element References ------------------------*/
/*const playElement= document.querySelector('#play')
const feedElement=document.querySelector('#feed')
const sleepElement=document.querySelector('#sleep')
console.log(playElement)
console.log(feedElement)
console.log(sleepElement)*/

//stat display
const boredomStatEl=document.querySelector('#boredom-stat')
const hungerStatE2=document.querySelector('#hunger-stat')
const sleepinessStatE3=document.querySelector('#sleepiness-stat')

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

function init(){
    console.log("game intialized")
    resetBtnEl.classList.add('hidden') // hide the lose message and reset button
    gameMessageEl.classList.add('hidden')
    state.boredom ,state.hunger,state.sleepiness=0
    gameOver=false
    timer= setInterval(runGame,2000)
    render()
}
function runGame() {
    updateStates()
    checkGameOver()
    render()
    
}
function render(){
    boredomStatEl.textContent=state.boredom
    hungerStatE2.textContent=state.hunger
    sleepinessStatE3.textContent=state.sleepiness

    if(gameOver){
        clearInterval(timer)
        gameMessageEl.classList.remove('hidden')
        resetBtnEl.classList.remove('hidden') // this will remove the hidden were givin in css and make it visible when condition come true

    }
}
function updateStates(){
    state.boredom +=Math.floor(Math.random()*4)
    state.hunger+= Math.floor(Math.random()*4)
    state.sleepiness+= Math.floor(Math.random()*4)

}
function checkGameOver(){
    if(state.boredom>=10 || state.hunger>=10 || state.sleepiness>=10){
        gameOver=true

    }
}

function playBtnClick(){
    state.boredom=0
    render()
}
function feedBtnClick(){
    state.hunger=0
    render()
}
function sleepinessBtnClick(){
    state.sleepiness=0
    render()
}





/*----------------------------- Event Listeners -----------------------------*/

init()

playBtnE1.addEventListener('click',playBtnClick)
feedBtnE2.addEventListener('click',feedBtnClick)
sleepBtnE3.addEventListener('click',sleepinessBtnClick)
resetBtnEl.addEventListener('click',init)

