let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) {
      slide.classList.add("active");
    }
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  showSlide(currentSlide);
}


document.querySelector(".next").addEventListener("click", nextSlide);
document.querySelector(".prev").addEventListener("click", prevSlide);


setInterval(nextSlide, 2000);

function changeText() {
  var replaceText = document.    
  getElementsByClassName("mini-text");
  replaceText[0].innerHTML = "Scroll to see";

  document.getElementId("icon-up").style. 
  display = "none";

  document.getElementId("icon-down").style. 
  display = "block";

}


var btnSubmit = document.querySelector('.submit');
var modal = document.querySelector('.modal-container');

if (btnSubmit) {
  btnSubmit.addEventListener('click', function () {
    modal.classList.add('show');

    const next = document.querySelector('.next');
    next.setAttribute('value', 'https://cobee-the-junior-programmer.netlify.app/contact.html');
  });
}


