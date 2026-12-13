'use strict';

let counterEl = document.getElementById('counter');
let incrementBtn = document.getElementById('increment-btn');
let decrementBtn = document.getElementById('decrement-btn');
let timeEl = document.getElementById('display_time');

let counter = 0;

incrementBtn.addEventListener("click", () => {
  counter++;
  counterEl.textContent = counter;

  if (counter == 100) {
    counter = 0;
    counterEl.textContent = counter;
  }
});

/* setInterval(() => {
  counter++;
  counterEl.textContent = counter;
  if(counter === 10){
    counter = 0;
  }
},1000); */

decrementBtn.addEventListener("click", () => {
  counter--;
  counterEl.textContent = counter;

  if (counter < 0) {
    counter = 0;
    counterEl.textContent = counter;
  }

});

window.addEventListener('load', getTime);

function getTime(){
  let timeNew = new Date();
  let hours = timeNew.getHours();
  let minutes = timeNew.getMinutes();
  let seconds = timeNew.getSeconds();
  
  if(hours < 10){
    hours = "0" + hours;
  }if(minutes < 10){
    minutes = "0" + minutes;
  }if(seconds < 10){
    seconds = "0" + seconds;
  }

  timeEl.textContent = hours + ":" + minutes + ":" + seconds;
  timeEl.style.color = "white";

  setTimeout(getTime, 1000);
}