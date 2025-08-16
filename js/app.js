/*-------------------------------- Constants --------------------------------*/



/*---------------------------- Variables (state) ----------------------------*/

const state = {
    boredom: 0,
    hunger: 0,
    sleepiness: 0
};

let timer;
let gameOver;

/*------------------------ Cached Element References ------------------------*/

const boredomStatEl = document.getElementById('boredom-stat');
const hungerStatEl = document.getElementById('hunger-stat');
const sleepinessStatEl = document.getElementById('sleepiness-stat');

const playBtnEl = document.getElementById('play');
const feedBtnEl = document.getElementById('feed');
const sleepBtnEl = document.getElementById('sleep');

const gameMessageEl = document.getElementById('game-message');

const resetBtnEl = document.getElementById('reset');

/*-------------------------------- Functions --------------------------------*/

function getRandomIncrement() {
    return Math.floor(Math.random() * 4);
}

function render() {
    if (gameOver === true) {
        clearInterval(timer);
    }
    
    boredomStatEl.textContent = state.boredom;
    hungerStatEl.textContent = state.hunger;
    sleepinessStatEl.textContent = state.sleepiness;
}

function updateStates() {
    state.boredom += getRandomIncrement();
    state.hunger += getRandomIncrement();
    state.sleepiness += getRandomIncrement();
}

function checkGameOver() {
    if (state.boredom >= 10 || state.hunger >= 10 || state.sleepiness >= 10) {
        gameOver = true;
    }
}

function init() {
    resetBtnEl.classList.add('hidden');
    gameMessageEl.classList.add('hidden');
    
    state.boredom = 0;
    state.hunger = 0;
    state.sleepiness = 0;
}

function runGame() {
    updateStates();
    checkGameOver();
    render();
}

function playBtnClick() {
    state.boredom = 0;
    render();
}

/*----------------------------- Event Listeners -----------------------------*/

resetBtnEl.addEventListener('click', init);
playBtnEl.addEventListener('click', playBtnClick);


init();


console.log('Stat Display Elements:');
console.log('boredomStatEl:', boredomStatEl);
console.log('hungerStatEl:', hungerStatEl);
console.log('sleepinessStatEl:', sleepinessStatEl);

console.log('Controller Button Elements:');
console.log('playBtnEl:', playBtnEl);
console.log('feedBtnEl:', feedBtnEl);
console.log('sleepBtnEl:', sleepBtnEl);

console.log('Game Message Element:');
console.log('gameMessageEl:', gameMessageEl);

console.log('Reset Button Element:');
console.log('resetBtnEl:', resetBtnEl);