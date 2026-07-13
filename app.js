let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(index) {
    slides[currentSlide].classList.remove('active');
    currentSlide = index;
    slides[currentSlide].classList.add('active');
}

function nextSlide() { 
    if (currentSlide < slides.length - 1) {
        showSlide(currentSlide + 1); 
    }
}

function prevSlide() { 
    if (currentSlide > 0) {
        showSlide(currentSlide - 1); 
    }
}

// Keyboard key support (Left/Right Arrows)
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
});