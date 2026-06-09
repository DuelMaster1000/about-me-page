// Live updating clock
function updateClock() {
    const clockElement = document.getElementById('clock');
    if (clockElement) {
        clockElement.innerText = new Date().toLocaleString();
    }
}
setInterval(updateClock, 1000);
updateClock(); // Initial call

// Theme Toggle
const themeToggleBtn = document.getElementById('theme-toggle');
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
    });
}

// Image Modal
const modal = document.getElementById('image-modal');
const modalImg = document.getElementById('modal-img');
const closeBtn = document.querySelector('.close');
const images = document.querySelectorAll('.me, .picture2');

images.forEach(img => {
    img.addEventListener('click', function() {
        modal.style.display = 'flex';
        modalImg.src = this.src;
    });
});

if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
}

if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}