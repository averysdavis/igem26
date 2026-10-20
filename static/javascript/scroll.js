const autoscroll = document.querySelector('.autoscroll');
const scrollContainer = document.querySelector('.scroll-container');
const duplicateSet = scrollContainer.querySelector('[aria-hidden="true"]');

// Start paused for visitors who asked their system for reduced motion
let isPaused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let scrollPosition = 0;
let animationId = null;
const scrollSpeed = 150; // Pixels per second (higher = faster)
let lastTime = null;

function animateScroll(time) {
    // Move by elapsed time, not per frame, so the speed is the same on 60Hz and 120Hz screens.
    // Cap the step so returning to a background tab doesn't make the strip jump.
    const elapsed = lastTime === null ? 0 : Math.min(time - lastTime, 100) / 1000;
    lastTime = time;

    if (!isPaused) {
        scrollPosition -= scrollSpeed * elapsed;
        
        // Reset position when we've scrolled one complete set of images. The
        // duplicate's offset is that exact distance, gap included.
        const containerWidth = duplicateSet ? duplicateSet.offsetLeft : scrollContainer.scrollWidth / 2;
        if (-scrollPosition >= containerWidth) {
            scrollPosition += containerWidth;
        }
        
        scrollContainer.style.transform = `translateX(${scrollPosition}px)`;
    }
    
    animationId = requestAnimationFrame(animateScroll);
}

// Start the animation
animationId = requestAnimationFrame(animateScroll);

// Toggle pause/resume from the button (mouse + keyboard) or by clicking the strip
const toggleButton = document.querySelector('.autoscroll-toggle');

function syncButton() {
    toggleButton.textContent = isPaused ? 'Resume scrolling' : 'Pause scrolling';
    toggleButton.setAttribute('aria-pressed', String(isPaused));
}

function togglePause() {
    isPaused = !isPaused;
    syncButton();
}

// Label the button for whichever state we started in
syncButton();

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