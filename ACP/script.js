let count = 0;
let counter = document.getElementById("counter");

function plus(){
    count += 1;
    counter.textContent = count;
}

function minus(){
    count -= 1;
    counter.textContent = count;
}

function reset(){
    count = 0;
    counter.textContent = count;
}