/* ======================================================
   DEKKA BLOCK
   script.js
====================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================================
       PRELOADER
    ====================================================== */

    const preloader = document.getElementById("preloader");

    window.addEventListener("load", () => {

        setTimeout(() => {

            preloader.classList.add("preloader-hidden");

             setTimeout(() => {

                document.body.classList.add("hero-ready");

            }, 650);

        }, 1700);

    });

    /* ======================================================
       SMOOTH SCROLL
    ====================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        });

    });

    /* ======================================================
       SCROLL ANIMATIONS
    ====================================================== */

    const animatedElements = document.querySelectorAll(

        ".section-header, .feature-card, .composition-item, .gallery-grid figure, .advantage, .story-image, .story-text, .production-content, .production-video, .contact-box"

    );

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {

        threshold: 0.15

    });

    animatedElements.forEach(element => {

        element.classList.add("hidden");

        observer.observe(element);

    });

    /* ======================================================
       CONTACT FORM
    ====================================================== */

    const form = document.getElementById("contact-form");
    const success = document.getElementById("success-message");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            form.reset();

            success.style.display = "block";

            setTimeout(() => {

                success.style.display = "none";

            }, 5000);

        });

    }

    /* ======================================================
       HEADER BACKGROUND
    ====================================================== */

    const header = document.querySelector(".header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 40) {

            header.style.background = "rgba(245,244,241,.92)";
            header.style.boxShadow = "0 10px 30px rgba(0,0,0,.06)";

        } else {

            header.style.background = "rgba(245,244,241,.70)";
            header.style.boxShadow = "none";

        }

    });

});