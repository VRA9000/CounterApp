'use strict';

let counterEl = document.getElementById('counter');
let incrementBtn = document.getElementById('increment-btn');
let decrementBtn = document.getElementById('decrement-btn');

let counter = 0;

incrementBtn.addEventListener("click", () => {
  counter++;
  counterEl.textContent = counter;
});

setInterval(() => {
  counter++;
  counterEl.textContent = counter;
  if(counter === 10){
    counter = 0;
  }
},1000);

decrementBtn.addEventListener("click", () => {
  counter--;
  counterEl.textContent = counter;

  if (counter < 0) {
    counter = 0;
    counterEl.textContent = counter;
  }

});