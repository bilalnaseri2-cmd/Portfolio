
// PARTICLE GENERATOR
const container = document.getElementById("particles-bg");

for(let i = 0; i < 80; i++){

  const particle = document.createElement("div");

  particle.classList.add("particle");

  particle.style.left = Math.random() * 100 + "vw";

  particle.style.animationDuration = (5 + Math.random() * 10) + "s";

  particle.style.animationDelay = Math.random() * 5 + "s";

  container.appendChild(particle);

}

// SECTION NAVIGATION

const links = document.querySelectorAll(".nav-link-custom");
const sections = document.querySelectorAll(".main-section");

links.forEach(link => {

  link.addEventListener("click", function(e){

    e.preventDefault();

    const target = this.getAttribute("data-section");

    sections.forEach(section => {
      section.classList.add("d-none");
    });

    document.getElementById(target).classList.remove("d-none");

  });

});


const homeTitle = document.getElementById("home-title");

homeTitle.addEventListener("click", function(){

  sections.forEach(section => {
    section.classList.add("d-none");
  });

  document.getElementById("welcome").classList.remove("d-none");

});