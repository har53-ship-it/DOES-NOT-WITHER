/* FADE UP OBSERVER */
const fadeEls = document.querySelectorAll('.fade-up');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.12 });

fadeEls.forEach(el => {
    observer.observe(el);
});

/* CONCEPT CHARACTER SELECT */
const conceptImages = document.querySelectorAll(".concept-main-image");
const thumbs = document.querySelectorAll(".thumb");
const leftArrow = document.querySelector(".concept-arrow.left");
const rightArrow = document.querySelector(".concept-arrow.right");

let conceptCurrent = 0;

function showConcept(index) {
    conceptImages.forEach((img) => img.classList.remove("active"));
    thumbs.forEach((thumb) => thumb.classList.remove("active-thumb"));
    conceptImages[index].classList.add("active");
    thumbs[index].classList.add("active-thumb");
}

rightArrow.addEventListener("click", () => {
    conceptCurrent = (conceptCurrent + 1) % conceptImages.length;
    showConcept(conceptCurrent);
});

leftArrow.addEventListener("click", () => {
    conceptCurrent = (conceptCurrent - 1 + conceptImages.length) % conceptImages.length;
    showConcept(conceptCurrent);
});

thumbs.forEach((thumb, index) => {
    thumb.addEventListener("click", () => {
        conceptCurrent = index;
        showConcept(conceptCurrent);
    });
});