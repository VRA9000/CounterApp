'use strict';

let counterEl = document.getElementById('counter');
let incrementBtn = document.getElementById('increment-btn');
let decrementBtn = document.getElementById('decrement-btn');

let counter = 0;

incrementBtn.addEventListener("click", () => {
  counter++;
  counterEl.textContent = counter;
});

decrementBtn.addEventListener("click", () => {
  counter--;
  counterEl.textContent = counter;

});