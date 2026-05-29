// Abhinav Tiwary's Personal Profile JS functionality

// Project Data for Modal Injections
const projectDetails = {
    1: {
        category: "Software Development",
        title: "Smart Timetable Generator",
        tags: ["HTML5", "CSS3", "JavaScript (ES6)", "JSON"],
        description: "An interactive, client-side scheduling web application that generates optimized, conflict-free university and school timetables with intuitive drag-and-drop capabilities and real-time conflict validation.",
        features: [
            "Dynamic Matrix Layout: Generates customizable scheduling matrix structures supporting class times, teacher slots, and subject limits.",
            "Real-Time Validation: Alerts users instantly when resource conflicts occur, such as overlapping teacher slots or double-booked rooms.",
            "Interactive Drag-and-Drop: Intuitive visual workspace allows easy schedule reorganization.",
            "Data Persistence & Export: Enables importing/exporting datasets as JSON objects, as well as printing optimized timetables to PDF."
        ],
        github: "https://github.com/Abhinavti12/Smart-timetable-generator",
        live: "https://abhinavti12.github.io/Smart-timetable-generator/"
    },
    2: {
        category: "AI / Machine Learning",
        title: "Supervised Learning Predictor",
        tags: ["Python", "Scikit-learn", "Pandas", "NumPy", "Flask", "Chart.js"],
        description: "An end-to-end predictive analytics pipeline designed to help users upload custom datasets, choose regression/classification algorithms, and visualize the models' performance inside an interactive web dashboard.",
        features: [
            "Data Preprocessing: Handles missing value imputation, standard scaling, and one-hot encoding dynamically.",
            "Multiple Algorithms: Supports Linear Regression, Logistic Regression, Decision Trees, and Random Forests.",
            "Interactive Dashboard: Renders model coefficients, confusion matrices, and ROC curves using Chart.js.",
            "Flask API: Exposes a lightweight endpoint to query predictions from the saved joblib models."
        ],
        github: "https://github.com/Abhinavti12",
        live: "#"
    },
    3: {
        category: "AI / NLP",
        title: "Text Classification App",
        tags: ["Python", "Streamlit", "NumPy", "NLTK", "Supervised Learning"],
        description: "A lightweight Natural Language Processing application that cleans, tokenizes, and classifies user-provided text inputs into categories like Technology, Finance, Sports, or Entertainment.",
        features: [
            "Text Cleaning Pipeline: Removes punctuation, filters stop-words, and performs lemmatization using NLTK.",
            "Feature Engineering: Converts raw text to vector formats using TF-IDF matrices.",
            "Model: Powered by a Multinomial Naive Bayes classifier trained on a curated corpus.",
            "Interactive GUI: Built on Streamlit to provide real-time classification and confidence probability scores."
        ],
        github: "https://github.com/Abhinavti12",
        live: "#"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Year in Footer
    document.getElementById("year").textContent = new Date().getFullYear();

    // 2. Navigation Menu Toggle (Mobile)
    const mobileToggle = document.getElementById("mobile-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    const navBackdrop = document.getElementById("nav-backdrop");

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener("click", () => {
            navMenu.classList.toggle("open");
            const isOpen = navMenu.classList.contains("open");
            mobileToggle.querySelector("i").className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars-staggered";
            
            if (navBackdrop) {
                if (isOpen) {
                    navBackdrop.classList.add("show");
                    document.body.style.overflow = "hidden"; // Prevent scrolling when menu is open
                } else {
                    navBackdrop.classList.remove("show");
                    document.body.style.overflow = ""; // Restore scrolling
                }
            }
        });

        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("open");
                mobileToggle.querySelector("i").className = "fa-solid fa-bars-staggered";
                if (navBackdrop) {
                    navBackdrop.classList.remove("show");
                    document.body.style.overflow = "";
                }
            });
        });

        // Close menu on backdrop click
        if (navBackdrop) {
            navBackdrop.addEventListener("click", () => {
                navMenu.classList.remove("open");
                mobileToggle.querySelector("i").className = "fa-solid fa-bars-staggered";
                navBackdrop.classList.remove("show");
                document.body.style.overflow = "";
            });
        }
    }

    // 3. Theme Toggle (Light/Dark Mode)
    const themeToggle = document.getElementById("theme-toggle");
    const body = document.body;
    const themeIcon = themeToggle ? themeToggle.querySelector("i") : null;

    // Check Local Storage
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "light") {
        body.classList.remove("dark-theme");
        body.classList.add("light-theme");
        if (themeIcon) themeIcon.className = "fa-solid fa-sun";
    }

    if (themeToggle && themeIcon) {
        themeToggle.addEventListener("click", () => {
            if (body.classList.contains("dark-theme")) {
                body.classList.remove("dark-theme");
                body.classList.add("light-theme");
                themeIcon.className = "fa-solid fa-sun";
                localStorage.setItem("portfolio-theme", "light");
            } else {
                body.classList.remove("light-theme");
                body.classList.add("dark-theme");
                themeIcon.className = "fa-solid fa-moon";
                localStorage.setItem("portfolio-theme", "dark");
            }
        });
    }

    // 4. Typing Effect in Hero Section
    const typingText = document.getElementById("typing-text");
    if (typingText) {
        const phrases = ["Software Developer", "AI/ML Enthusiast", "Data Science Explorer", "Problem Solver"];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        function type() {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                typingText.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50; // faster delete
            } else {
                typingText.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 120; // natural typing speed
            }

            // Typing completed
            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                typingSpeed = 2000; // wait 2s before delete
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typingSpeed = 500; // brief pause before next word
            }

            setTimeout(type, typingSpeed);
        }

        setTimeout(type, 1000);
    }

    // 5. Header Scroll Effect
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // 6. Navigation Link Highlight on Scroll
    const sections = document.querySelectorAll("section[id]");
    window.addEventListener("scroll", () => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute("id");
            const correspondingLink = document.querySelector(`.nav-link[href*=${sectionId}]`);

            if (correspondingLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove("active"));
                    correspondingLink.classList.add("active");
                }
            }
        });
    });

    // 7. Interactive Skills Animation
    const skillsSection = document.getElementById("skills");
    const progressBars = document.querySelectorAll(".progress");

    if (skillsSection && progressBars.length > 0) {
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    progressBars.forEach(bar => {
                        // Set width to trigger CSS transitions
                        const targetWidth = bar.style.width;
                        bar.style.width = targetWidth;
                    });
                    // Unobserve after running once
                    skillsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        skillsObserver.observe(skillsSection);
    }

    // 8. Projects Grid Filter
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Update active state
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            projectCards.forEach(card => {
                if (filterValue === "all" || card.getAttribute("data-category") === filterValue) {
                    card.classList.remove("hide");
                    // Tiny delay to allow animation
                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transform = "scale(1)";
                    }, 50);
                } else {
                    card.style.opacity = "0";
                    card.style.transform = "scale(0.8)";
                    setTimeout(() => {
                        card.classList.add("hide");
                    }, 400); // matches transition speed
                }
            });
        });
    });

    // 9. Contact Form Validator
    const contactForm = document.getElementById("contact-form");
    const successAlert = document.getElementById("success-alert");

    if (contactForm) {
        // Clear error messages on input
        const formInputs = contactForm.querySelectorAll("input, textarea");
        formInputs.forEach(input => {
            input.addEventListener("input", () => {
                input.parentElement.classList.remove("invalid");
            });
        });

        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            let isValid = true;

            const nameInput = document.getElementById("form-name");
            const emailInput = document.getElementById("form-email");
            const messageInput = document.getElementById("form-message");

            // Name validation
            if (!nameInput.value.trim()) {
                nameInput.parentElement.classList.add("invalid");
                isValid = false;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
                emailInput.parentElement.classList.add("invalid");
                isValid = false;
            }

            // Message validation
            if (!messageInput.value.trim()) {
                messageInput.parentElement.classList.add("invalid");
                isValid = false;
            }

            if (isValid) {
                // Mock Sending Form
                const submitBtn = document.getElementById("btn-submit");
                submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-circle-notch fa-spin"></i>';
                submitBtn.disabled = true;

                // Simulate Server Request (1.2 seconds delay)
                setTimeout(() => {
                    contactForm.style.opacity = "0";
                    setTimeout(() => {
                        contactForm.style.display = "none";
                        successAlert.classList.add("show");
                    }, 300);
                }, 1200);

                console.log("Form Submitted Successfully:", {
                    name: nameInput.value,
                    email: emailInput.value,
                    message: messageInput.value
                });
            }
        });
    }
});

// 10. Project Modals Control
const modalOverlay = document.getElementById("project-modal");
const modalBody = document.getElementById("modal-body-content");
const modalClose = document.getElementById("modal-close");

function openProjectModal(id) {
    const project = projectDetails[id];
    if (!project || !modalOverlay || !modalBody) return;

    // Build features HTML list
    const featuresHTML = project.features.map(feat => {
        const parts = feat.split(':');
        if (parts.length > 1) {
            return `<li><strong>${parts[0]}:</strong>${parts.slice(1).join(':')}</li>`;
        }
        return `<li>${feat}</li>`;
    }).join('');

    // Build tags HTML
    const tagsHTML = project.tags.map(tag => `<span>${tag}</span>`).join('');

    // Inject content
    modalBody.innerHTML = `
        <span class="modal-content-category">${project.category}</span>
        <h3 class="modal-content-title">${project.title}</h3>
        <div class="modal-content-tags">
            ${tagsHTML}
        </div>
        <div class="modal-content-desc">
            <p>${project.description}</p>
        </div>
        <h4 class="modal-content-section-title">Key Implementations</h4>
        <ul class="modal-content-bullets">
            ${featuresHTML}
        </ul>
        <div class="modal-content-links">
            <a href="${project.github}" target="_blank" rel="noopener" class="btn btn-primary">
                <i class="fa-brands fa-github"></i> View GitHub Repo
            </a>
            ${project.live !== '#' ? `
            <a href="${project.live}" target="_blank" rel="noopener" class="btn btn-secondary">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo
            </a>` : ''}
        </div>
    `;

    // Open Modal
    modalOverlay.classList.add("open");
    modalOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // Prevent background scroll
}

function closeProjectModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove("open");
    modalOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; // Re-enable background scroll
}

if (modalOverlay) {
    // Close on Close Button Click
    if (modalClose) {
        modalClose.addEventListener("click", closeProjectModal);
    }

    // Close on Overlay Background Click
    modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) {
            closeProjectModal();
        }
    });

    // Close on ESC key press
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modalOverlay.classList.contains("open")) {
            closeProjectModal();
        }
    });
}
