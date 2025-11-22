//script.js
let startTime;
let timeInterval;
let elapsedTime = 0;
function displayTime() {
    const milisecond = Math.floor((elapsedTime % 1000));
    const seconds = Math.floor((elapsedTime / 1000) % 60)
    const minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
    const hours = Math.floor((elapsedTime / (1000 * 60 * 60)) % 24);

    const display = `${String(hours).padStart(2, '0')}:
    ${String(minutes).padStart(2, '0')}:
    ${String(seconds).padStart(2, '0')}:
    ${String(milisecond).padStart(3, '0')}`;

    document.getElementById('display').textContent = display;
}
function startTimer(){
    startTime = Date.now() - elapsedTime;
    timeInterval = setInterval(() =>{
        elapsedTime = Date.now() - startTime;
        displayTime();
    }, 10)
}
function pauseTimer(){
    clearInterval(timeInterval);
}
function resetTimer(){
    clearInterval(timeInterval);
    elapsedTime = 0;
    displayTime();
}
document.getElementById('startBtn').addEventListener('click', startTimer);
document.getElementById('pauseBtn').addEventListener('click', pauseTimer);
document.getElementById('resetBtn').addEventListener('click', resetTimer);