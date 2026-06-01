document.addEventListener("DOMContentLoaded", () => {
    
    /* ==========================================================================
       1. LOADING PRELOADER
       ========================================================================== */
    const preloader = document.getElementById("preloader");
    if (preloader) {
        window.addEventListener("load", () => {
            preloader.style.opacity = "0";
            setTimeout(() => {
                preloader.style.display = "none";
            }, 500);
        });
        // Safety timeout if load event already fired
        setTimeout(() => {
            preloader.style.display = "none";
        }, 2000);
    }

    /* ==========================================================================
       2. MOBILE NAVBAR TOGGLE
       ========================================================================== */
    const menuBtn = document.getElementById("menu-btn");
    const navbar = document.querySelector(".navbar");

    if (menuBtn && navbar) {
        menuBtn.addEventListener("click", () => {
            menuBtn.classList.toggle("fa-times");
            navbar.classList.toggle("active");
        });

        // Close menu when clicking a link
        document.querySelectorAll(".navbar a").forEach(link => {
            link.addEventListener("click", () => {
                menuBtn.classList.remove("fa-times");
                navbar.classList.remove("active");
            });
        });
    }

    /* ==========================================================================
       3. DARK / LIGHT THEME TOGGLE
       ========================================================================== */
    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = themeToggle ? themeToggle.querySelector("i") : null;
    
    // Check local storage setting
    const currentTheme = localStorage.getItem("theme") || "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    updateThemeIcon(currentTheme);

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            let theme = document.documentElement.getAttribute("data-theme");
            let newTheme = theme === "dark" ? "light" : "dark";
            
            document.documentElement.setAttribute("data-theme", newTheme);
            localStorage.setItem("theme", newTheme);
            updateThemeIcon(newTheme);
        });
    }

    function updateThemeIcon(theme) {
        if (!themeIcon) return;
        if (theme === "light") {
            themeIcon.classList.replace("fa-moon", "fa-sun");
        } else {
            themeIcon.classList.replace("fa-sun", "fa-moon");
        }
    }

    /* ==========================================================================
       4. TYPING TEXT ANIMATION EFFECT
       ========================================================================== */
    const roles = ["Student", "Web Developer", "UI/UX Learner"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const delayBetweenRoles = 2000;
    const targetElement = document.querySelector(".typing-text");

    function typeEffect() {
        if (!targetElement) return;
        
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            targetElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            targetElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let currentSpeed = isDeleting ? erasingSpeed : typingSpeed;

        if (!isDeleting && charIndex === currentRole.length) {
            currentSpeed = delayBetweenRoles;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            currentSpeed = 500;
        }

        setTimeout(typeEffect, currentSpeed);
    }
    // Fire typing cycle initialization
    if (targetElement) setTimeout(typeEffect, 1000);

    /* ==========================================================================
       5. SCROLL EVENTS (Sticky Nav, Active Links, Scroll Reveal, Back-to-Top)
       ========================================================================== */
    const header = document.querySelector(".header");
    const backToTopBtn = document.getElementById("backToTop");
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".navbar a");
    const skillBars = document.querySelectorAll(".bar span");

    window.addEventListener("scroll", () => {
        const scrollY = window.scrollY;

        // Sticky Header structural transformation
        if (scrollY > 50) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }

        // Back to top structural appearance
        if (scrollY > 600) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }

        // Active Link tracking & Intersection reveals
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            const id = section.getAttribute("id");

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${id}`) {
                        link.classList.add("active");
                    }
                });
                
                // Trigger Skill Bars width generation once in visual view
                if (id === "skills") {
                    skillBars.forEach(bar => {
                        // Extract width from inline style placeholder or re-assign standard property trigger
                        const inlineWidth = bar.style.width;
                        // CSS transitions the width value naturally
                    });
                }
            }

            // Scroll Reveal implementation
            if (scrollY > sectionTop - 400) {
                section.classList.add("active");
            }
        });
    });

    // Back to top smooth click action execution
    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // Force run scroll calculations once on startup to reveal top content elements
    setTimeout(() => { window.dispatchEvent(new Event('scroll')); }, 600);

    /* ==========================================================================
       6. REAL-TIME CONTACT FORM VALIDATION & FORMSPREE MANAGEMENT
       ========================================================================== */
    const form = document.getElementById("contactForm");
    const statusBox = document.getElementById("formStatus");

    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault(); // Halt default tracking browser submission block
            
            let isFormValid = true;

            // Target fields element nodes
            const name = document.getElementById("name");
            const email = document.getElementById("email");
            const subject = document.getElementById("subject");
            const message = document.getElementById("message");

            // Name assessment
            if (name.value.trim() === "") {
                showFieldError(name);
                isFormValid = false;
            } else {
                clearFieldError(name);
            }

            // Email evaluation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                showFieldError(email);
                isFormValid = false;
            } else {
                clearFieldError(email);
            }

            // Subject analysis
            if (subject.value.trim() === "") {
                showFieldError(subject);
                isFormValid = false;
            } else {
                clearFieldError(subject);
            }

            // Message analysis
            if (message.value.trim() === "") {
                showFieldError(message);
                isFormValid = false;
            } else {
                clearFieldError(message);
            }

            // Submit handling asynchronously to Formspree endpoints
            if (isFormValid) {
                const formData = new FormData(form);
                statusBox.className = "form-status";
                statusBox.textContent = "Sending your message...";

                try {
                    const response = await fetch(form.action, {
                        method: form.method,
                        body: formData,
                        headers: { 'Accept': 'application/json' }
                    });

                    if (response.ok) {
                        statusBox.className = "form-status success";
                        statusBox.textContent = "Thank you! Your message has been sent successfully.";
                        form.reset(); // Zero fields out completely
                    } else {
                        const errorData = await response.json();
                        throw new Error(errorData.error || "Submission rejected by Formspree engine.");
                    }
                } catch (error) {
                    statusBox.className = "form-status error";
                    statusBox.textContent = "Oops! Something went wrong: " + error.message;
                }
            }
        });

        // Event triggers removing invalid warning boxes when user edits fields
        form.querySelectorAll("input, textarea").forEach(inputElement => {
            inputElement.addEventListener("input", () => {
                if (inputElement.value.trim() !== "") {
                    clearFieldError(inputElement);
                }
            });
        });
    }

    function showFieldError(inputNode) {
        inputNode.parentElement.classList.add("invalid");
    }

    function clearFieldError(inputNode) {
        inputNode.parentElement.classList.remove("invalid");
    }
});