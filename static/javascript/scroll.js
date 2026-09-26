const autoscroll = document.querySelector('.autoscroll');
const scrollContainer = document.querySelector('.scroll-container');

let isPaused = false;
let scrollPosition = 0;
let animationId = null;
const scrollSpeed = 2.5; // Adjust this value to control speed (higher = faster)

function animateScroll() {
    if (!isPaused) {
        scrollPosition -= scrollSpeed;
        
        // Reset position when we've scrolled one complete set of images
        const containerWidth = scrollContainer.scrollWidth / 2; // Since we have duplicates
        if (-scrollPosition >= containerWidth) {
            scrollPosition += containerWidth;
        }
        
        scrollContainer.style.transform = `translateX(${scrollPosition}px)`;
    }
    
    animationId = requestAnimationFrame(animateScroll);
}

// Start the animation
animateScroll();

// Toggle pause/resume from the button (mouse + keyboard) or by clicking the strip
const toggleButton = document.querySelector('.autoscroll-toggle');

function togglePause() {
    isPaused = !isPaused;
    toggleButton.textContent = isPaused ? 'Resume scrolling' : 'Pause scrolling';
    toggleButton.setAttribute('aria-pressed', String(isPaused));
}

toggleButton.addEventListener('click', togglePause);
autoscroll.addEventListener('click', togglePause);

// Prevent image dragging
document.querySelectorAll('.scroll-container img').forEach(img => {
    img.addEventListener('dragstart', (e) => e.preventDefault());
});

// Clean up animation when leaving page
window.addEventListener('beforeunload', () => {
    if (animationId) {
        cancelAnimationFrame(animationId);
    }
});