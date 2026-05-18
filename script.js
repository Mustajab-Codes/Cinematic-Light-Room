const button = document.getElementById("toggleBtn");

const body = document.body;

let lightOn = false;



button.addEventListener("click", () => {

  lightOn = !lightOn;

  body.classList.toggle("active");

  if(lightOn){

    button.innerText = "TURN LIGHT OFF";

  }else{

    button.innerText = "TURN LIGHT ON";

  }

});



const light = document.querySelector(".light");

document.addEventListener("mousemove", (e) => {

  const x = e.clientX;
  const y = e.clientY;

  light.style.left = x + "px";
  light.style.top = y + "px";

});



const title = document.querySelector("h1");

window.addEventListener("mousemove", (e) => {

  let moveX = (window.innerWidth / 2 - e.clientX) / 40;

  let moveY = (window.innerHeight / 2 - e.clientY) / 40;

  title.style.transform =
    `translate(${moveX}px, ${moveY}px)`;

});



const description =
  document.querySelector(".description");

window.addEventListener("mousemove", (e) => {

  let x =
    (window.innerWidth / 2 - e.clientX) / 80;

  let y =
    (window.innerHeight / 2 - e.clientY) / 80;

  description.style.transform =
    `translate(${x}px, ${y}px)`;

});


const fans = document.querySelectorAll(".fan");

button.addEventListener("click", () => {

 fans.forEach((fan) => {

  if(lightOn){

    fan.style.animationDuration = "0.12s";

  }else{

    fan.style.animationDuration = "0.7s";

  }

});

});


