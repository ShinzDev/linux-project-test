// let count = 1;

// function addone() {
//   count = count + 1;
//   return count;
// }

// console.log(addone()); // Prints 2 (count is now 2)

let count = 0;

function addone() {
  count = count + 1;
  let mybutton = document.getElementById("buut");
  mybutton.innerText = count;
}

function reset() {
  count = count * 0;

  let myReye = document.getElementById("buut");
  myReye.innerText = count;
}


let cart = 0

function addtocart() {
  cart = cart + 1

  let mycart = document.getElementById("cartdisplay");
  mycart.innerText = cart;
}

function resetcart() {
  cart = 0
  
  let mycart = document.getElementById("cartdisplay");
  mycart.innerText = cart;
}



function removefromcart() {

  if (cart > 0){
    cart = cart - 1
    
  }
  
  let mycart = document.getElementById("cartdisplay");
  mycart.innerText = cart;
}


// song section
function playsong() {
  window.addEventListener('keydown', (event) => {
      const audio = new Audio('./clap.wav');
      audio.play();
  });
}