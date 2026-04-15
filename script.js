// navbar js code
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// navbar js code closed here



const roles = [
  "MERN Stack Developerr",
  "JavaScript Developerr",
  "DevOps Engineer Basicss",
  "freelancerr"
];

let index = 0;
let charIndex = 0;
let currentRole = "";
let isDeleting = false;

function typeEffect() {
  const element = document.getElementById("typing-role");
  currentRole = roles[index];

  if (!isDeleting) {
    element.textContent = currentRole.substring(0, charIndex++);
  } else {
    element.textContent = currentRole.substring(0, charIndex--);
  }

  let speed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentRole.length) {
    speed = 1500;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    index = (index + 1) % roles.length;
    speed = 300;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

//  About page js code started from here 
const cards = document.querySelectorAll(".tech-card");

window.addEventListener("scroll", function(){

cards.forEach(card => {

const cardPosition = card.getBoundingClientRect().top;
const screenPosition = window.innerHeight / 1.3;

if(cardPosition < screenPosition){

card.style.opacity = "1";
card.style.transform = "translateY(0)";

}

});

});