/* =========================================
   ELEMENTS
========================================= */

const introScreen = document.getElementById("introScreen");
const mainContent = document.getElementById("mainContent");
const startButton = document.getElementById("startButton");

const slides = document.getElementById("slides");
const slider = document.getElementById("slider");

const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");

const dots = document.querySelectorAll(".slider-dot");

const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");

const confettiContainer = document.getElementById("confettiContainer");


/* =========================================
   INTRO SCREEN
========================================= */

startButton.addEventListener("click", () => {

    introScreen.style.opacity = "0";
    introScreen.style.transition = "opacity 0.8s ease";

    setTimeout(() => {

        introScreen.style.display = "none";
        mainContent.classList.remove("hidden");

        createConfetti();

    }, 800);

});


/* =========================================
   SLIDER VARIABLES
========================================= */

let currentSlide = 0;
let slideInterval;

const totalSlides = document.querySelectorAll(".slide").length;


/* =========================================
   SHOW SLIDE
========================================= */

function showSlide(index) {

    if (index >= totalSlides) {
        currentSlide = 0;
    }

    else if (index < 0) {
        currentSlide = totalSlides - 1;
    }

    else {
        currentSlide = index;
    }

    slides.style.transform = `translateX(-${currentSlide * 100}%)`;

    updateDots();
}


/* =========================================
   UPDATE DOTS
========================================= */

function updateDots() {

    dots.forEach((dot, index) => {

        if (index === currentSlide) {
            dot.classList.add("active");
        }

        else {
            dot.classList.remove("active");
        }

    });

}


/* =========================================
   NEXT SLIDE
========================================= */

function nextSlide() {
    showSlide(currentSlide + 1);
}


/* =========================================
   PREVIOUS SLIDE
========================================= */

function previousSlide() {
    showSlide(currentSlide - 1);
}


/* =========================================
   BUTTON EVENTS
========================================= */

nextButton.addEventListener("click", () => {

    nextSlide();

    restartSlider();

});


previousButton.addEventListener("click", () => {

    previousSlide();

    restartSlider();

});


/* =========================================
   DOT EVENTS
========================================= */

dots.forEach((dot) => {

    dot.addEventListener("click", () => {

        const slideIndex = Number(dot.dataset.slide);

        showSlide(slideIndex);

        restartSlider();

    });

});


/* =========================================
   AUTOMATIC SLIDER
========================================= */

function startSlider() {

    slideInterval = setInterval(() => {

        nextSlide();

    }, 4000);

}


function stopSlider() {

    clearInterval(slideInterval);

}


function restartSlider() {

    stopSlider();
    startSlider();

}


/* =========================================
   PAUSE ON HOVER
========================================= */

slider.addEventListener("mouseenter", () => {

    stopSlider();

});


slider.addEventListener("mouseleave", () => {

    startSlider();

});


/* =========================================
   TOUCH / SWIPE SUPPORT
========================================= */

let touchStartX = 0;
let touchEndX = 0;

slider.addEventListener("touchstart", (event) => {

    touchStartX = event.changedTouches[0].screenX;

    stopSlider();

});


slider.addEventListener("touchend", (event) => {

    touchEndX = event.changedTouches[0].screenX;

    handleSwipe();

    startSlider();

});


function handleSwipe() {

    const swipeDistance = touchEndX - touchStartX;

    if (Math.abs(swipeDistance) < 50) {
        return;
    }

    if (swipeDistance < 0) {
        nextSlide();
    }

    else {
        previousSlide();
    }

}


/* =========================================
   SURPRISE BUTTON
========================================= */

surpriseButton.addEventListener("click", () => {

    surpriseMessage.classList.remove("hidden");

    surpriseButton.style.display = "none";

    createConfetti();

    surpriseMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


/* =========================================
   CONFETTI
========================================= */

function createConfetti() {

    const confettiCount = 80;

    for (let i = 0; i < confettiCount; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti");

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        piece.style.width =
            (Math.random() * 8 + 5) + "px";

        piece.style.height =
            (Math.random() * 12 + 8) + "px";

        piece.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        const shapes = [
            "❤️",
            "💗",
            "💕",
            "✨",
            "🎀"
        ];

        piece.textContent =
            shapes[Math.floor(Math.random() * shapes.length)];

        piece.style.fontSize =
            (Math.random() * 10 + 10) + "px";

        confettiContainer.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 6000);

    }

}


/* =========================================
   SCROLL REVEAL
========================================= */

const sections = document.querySelectorAll("section");

sections.forEach((section) => {

    section.classList.add("fade-section");

});


const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

            }

        });

    },
    {
        threshold: 0.15
    }
);


sections.forEach((section) => {

    observer.observe(section);

});


/* =========================================
   START SLIDER
========================================= */

startSlider();

