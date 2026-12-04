// Run code after the HTML document is fully loaded (Module 7.4)
document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Menu Toggle (Module 7.2, 7.3, 7.4)
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            mainNav.classList.toggle("open");
            if (mainNav.classList.contains("open")) {
                menuToggle.textContent = "Close";
            } else {
                menuToggle.textContent = "Menu";
            }
        });
    }

    // 2. Image Slider on Home Page (Module 6.5, 7.2, 7.5)
    const slides = document.querySelectorAll(".slide-item");
    const prevBtn = document.getElementById("prev-slide");
    const nextBtn = document.getElementById("next-slide");
    const slideCounter = document.getElementById("slide-counter");

    if (slides.length > 0 && prevBtn && nextBtn && slideCounter) {
        let currentIndex = 0;

        function showSlide(newIndex) {
            for (let i = 0; i < slides.length; i++) {
                slides[i].classList.remove("active-slide");
            }
            currentIndex = newIndex;
            slides[currentIndex].classList.add("active-slide");
            slideCounter.textContent = `${currentIndex + 1} / ${slides.length}`;
        }

        nextBtn.addEventListener("click", function () {
            const nextIndex = (currentIndex + 1) % slides.length;
            showSlide(nextIndex);
        });

        prevBtn.addEventListener("click", function () {
            const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
            showSlide(prevIndex);
        });

        // Automatically advance slide every 5 seconds
        setInterval(function () {
            const nextIndex = (currentIndex + 1) % slides.length;
            showSlide(nextIndex);
        }, 5000);
    }
});