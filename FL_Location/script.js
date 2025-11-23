document.addEventListener("DOMContentLoaded", function() {

    // ===== Carrousels automatiques =====
    document.querySelectorAll('.carousel').forEach(carousel => {
        const images = carousel.querySelectorAll('img');
        let index = 0;
        setInterval(() => {
            images[index].classList.remove('active');
            index = (index + 1) % images.length;
            images[index].classList.add('active');
        }, 3000);
    });

    // ===== Lightbox =====
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');

    document.querySelectorAll('.carousel img').forEach(img => {
        img.addEventListener('click', function() {
            lightboxImg.src = this.src;
            lightbox.style.display = 'flex';
        });
    });

    lightbox.addEventListener('click', function() {
        lightbox.style.display = 'none';
    });

    // ===== Modal réservation =====
    const modal = document.getElementById("reserve-modal");
    const closeBtn = modal.querySelector(".close");
    const reserveBtns = document.querySelectorAll(".reserve-btn");

    reserveBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            modal.style.display = "flex";
        });
    });

    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

});
