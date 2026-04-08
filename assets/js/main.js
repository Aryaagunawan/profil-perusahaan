// Main interactive scripts
lucide.createIcons();

        const navbar = document.getElementById("navbar");
        const navLinks = document.querySelectorAll(".nav-link");
        const logoText = document.getElementById("logo-text");
        const logoIconBg = document.getElementById("logo-icon-bg");
        const mobileIcon = document.getElementById("mobile-icon");

        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                navbar.classList.add("nav-scrolled");
                navbar.classList.remove("text-white");
                navbar.classList.add("text-gray-800");

                if (logoText) {
                    logoText.classList.remove("text-white");
                    logoText.classList.add("text-migas-800");
                }

                if (logoIconBg) {
                    logoIconBg.classList.remove("bg-white/10", "border-white/20");
                    logoIconBg.classList.add("bg-migas-50", "border-migas-100");
                }

                if (mobileIcon) {
                    mobileIcon.classList.remove("text-white");
                    mobileIcon.classList.add("text-gray-800");
                }

                navLinks.forEach((link) => {
                    link.classList.remove("text-white", "hover:text-migas-400");
                    link.classList.add("text-gray-600", "hover:text-migas-600");
                });
            } else {
                navbar.classList.remove("nav-scrolled");
                navbar.classList.remove("text-gray-800");
                navbar.classList.add("text-white");

                if (logoText) {
                    logoText.classList.remove("text-migas-800");
                    logoText.classList.add("text-white");
                }

                if (logoIconBg) {
                    logoIconBg.classList.add("bg-white/10", "border-white/20");
                    logoIconBg.classList.remove("bg-migas-50", "border-migas-100");
                }

                if (mobileIcon) {
                    mobileIcon.classList.add("text-white");
                    mobileIcon.classList.remove("text-gray-800");
                }

                navLinks.forEach((link) => {
                    link.classList.add("text-white", "hover:text-migas-400");
                    link.classList.remove("text-gray-600", "hover:text-migas-600");
                });
            }
        });

        const mobileBtn = document.getElementById("mobile-menu-btn");
        const closeBtn = document.getElementById("close-menu-btn");
        const mobileMenu = document.getElementById("mobile-menu");
        const mobileLinks = document.querySelectorAll(".mobile-link");

        mobileBtn.addEventListener("click", () => {
            mobileMenu.classList.remove("hidden");
            mobileMenu.classList.add("flex");
            document.body.style.overflow = "hidden";
        });

        closeBtn.addEventListener("click", () => {
            mobileMenu.classList.add("hidden");
            mobileMenu.classList.remove("flex");
            document.body.style.overflow = "auto";
        });

        mobileLinks.forEach((link) => {
            link.addEventListener("click", () => {
                mobileMenu.classList.add("hidden");
                mobileMenu.classList.remove("flex");
                document.body.style.overflow = "auto";
            });
        });

        const slides = document.querySelectorAll(".slide");
        const navDots = document.querySelectorAll(".nav-dot");
        let currentSlide = 0;
        let slideInterval;
        const timePerSlide = 5000;

        function updateSlider(index) {
            slides.forEach((slide) => slide.classList.remove("active"));
            slides[index].classList.add("active");
            currentSlide = index;

            navDots.forEach((dot) => {
                dot.classList.remove("text-white");
                dot.classList.add("text-white/50");

                const line = dot.querySelector(".nav-line");
                if (line) {
                    line.classList.remove("w-full");
                    line.classList.add("w-0");
                }
            });

            navDots[index].classList.remove("text-white/50");
            navDots[index].classList.add("text-white");

            const activeLine = navDots[index].querySelector(".nav-line");
            if (activeLine) {
                activeLine.classList.remove("w-0");
                activeLine.classList.add("w-full");
            }
        }

        function nextSlide() {
            const next = (currentSlide + 1) % slides.length;
            updateSlider(next);
        }

        function goToSlide(index) {
            updateSlider(index);
            resetInterval();
        }

        function resetInterval() {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, timePerSlide);
        }

        updateSlider(0);
        slideInterval = setInterval(nextSlide, timePerSlide);

        const revealElements = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right");

        const revealOptions = {
            threshold: 0.15,
            rootMargin: "0px 0px -100px 0px",
        };

        const revealOnScroll = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            });
        }, revealOptions);

        revealElements.forEach((el) => revealOnScroll.observe(el));
