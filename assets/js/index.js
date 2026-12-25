// Mobile Navigation JS Start
document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (!menuToggle || !navLinks) return;

    const mobileBreakpoint = window.matchMedia("(max-width: 1023px)");

    function closeMenu() {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = "☰";
    }

    menuToggle.addEventListener("click", function (event) {
        if (!mobileBreakpoint.matches) return;

        event.stopPropagation();

        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.innerHTML = isOpen ? "&times;" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (event) {
        if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
            closeMenu();
        }
    });

    mobileBreakpoint.addEventListener("change", function (event) {
        if (!event.matches) closeMenu();
    });
});
// Mobile Navigation JS Start

// Expertise Tabs JS Start 
document.addEventListener("DOMContentLoaded", function () {
    const expertiseTabs = document.querySelectorAll(".expertise-tab");
    const expertisePanels = document.querySelectorAll(".expertise-panel");

    if (!expertiseTabs.length || !expertisePanels.length) return;

    function activateExpertiseCategory(category) {
        expertiseTabs.forEach(function (tab) {
            const isActive = tab.dataset.category === category;

            tab.classList.toggle("active", isActive);
            tab.setAttribute("aria-selected", String(isActive));
            tab.setAttribute("tabindex", isActive ? "0" : "-1");
        });

        expertisePanels.forEach(function (panel) {
            panel.hidden = panel.id !== "panel-" + category;
        });
    }

    expertiseTabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
            activateExpertiseCategory(this.dataset.category);
        });

        tab.addEventListener("keydown", function (event) {
            const tabs = Array.from(expertiseTabs);
            const currentIndex = tabs.indexOf(this);
            let nextIndex = currentIndex;

            if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
            if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
            if (event.key === "Home") nextIndex = 0;
            if (event.key === "End") nextIndex = tabs.length - 1;

            if (nextIndex !== currentIndex) {
                event.preventDefault();
                tabs[nextIndex].focus();
                activateExpertiseCategory(tabs[nextIndex].dataset.category);
            }
        });
    });

    activateExpertiseCategory("frontend");
});
// Expertise Tabs JS End 

// Project Slider JS Start
document.addEventListener("DOMContentLoaded", function () {
    const slider = document.querySelector(".project-slider");
    const slides = slider ? Array.from(slider.querySelectorAll(".project-slide")) : [];
    const prevBtn = document.querySelector(".project-prev");
    const nextBtn = document.querySelector(".project-next");
    const currentCounter = document.querySelector(".current-project");
    const progressBar = document.querySelector(".project-progress-fill");

    if (!slider || !slides.length) return;

    let currentIndex = 0;
    const totalSlides = slides.length;

    function updateSlider(index) {
        currentIndex = (index + totalSlides) % totalSlides;

        const activeSlide = slides[currentIndex];

        slider.scrollTo({
            left: activeSlide.offsetLeft - slider.offsetLeft,
            behavior: "smooth"
        });

        slides.forEach(function (slide, slideIndex) {
            slide.classList.toggle("active", slideIndex === currentIndex);
        });

        if (currentCounter) {
            currentCounter.textContent = String(currentIndex + 1).padStart(2, "0");
        }

        if (progressBar) {
            progressBar.style.width = ((currentIndex + 1) / totalSlides) * 100 + "%";
        }
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", function () {
            updateSlider(currentIndex + 1);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", function () {
            updateSlider(currentIndex - 1);
        });
    }

    slider.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight") {
            event.preventDefault();
            updateSlider(currentIndex + 1);
        } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            updateSlider(currentIndex - 1);
        }
    });

    window.addEventListener("resize", function () {
        updateSlider(currentIndex);
    });

    updateSlider(0);
});
// Project Slider JS End

// Footer JS Start
document.addEventListener("DOMContentLoaded", function () {
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});
// Footer JS End

// Form Email JS Start
function showFormStatus(element, type, message) {
    element.className = "form-status" + (type ? " " + type : "");
    element.textContent = message;
}

// Sends a form to send-mail.php. Resolves to true when the email was sent.
async function sendInquiry(form, data, status) {
    const button = form.querySelector('button[type="submit"]');
    if (button.disabled) return false;

    button.disabled = true;
    showFormStatus(status, "sending", "Sending your message...");

    try {
        const response = await fetch("send-mail.php", {
            method: "POST",
            body: new URLSearchParams(data)
        });
        const result = await response.json();

        showFormStatus(status, result.success ? "success" : "error", result.message);
        return result.success;
    } catch (error) {
        showFormStatus(status, "error", "Sorry, your message could not be sent. Please try again later.");
        return false;
    } finally {
        button.disabled = false;
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");
    if (!contactForm) return;

    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const data = new FormData(contactForm);
        data.append("form_type", "contact");

        if (await sendInquiry(contactForm, data, document.getElementById("contactStatus"))) {
            contactForm.reset();
        }
    });
});
// Form Email JS End

// Popup JS Start
(function () {
    const popup = document.getElementById('projectPopup');
    if (!popup) return;

    const SESSION_KEY = 'projectInquiryPopupDismissed';

    const WHATSAPP_NUMBER = '91XXXXXXXXXX';

    const form = document.getElementById('projectInquiryForm');
    const step1 = document.getElementById('formStep1');
    const step2 = document.getElementById('formStep2');

    const progress = document.getElementById('progressBar');
    const stepNumber = document.getElementById('stepNumber');
    const stepDescription = document.getElementById('stepDescription');

    let selectedInterest = '';
    let selectedProject = '';

    function closePopup() {
        popup.classList.remove('visible');
        popup.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';

        sessionStorage.setItem(SESSION_KEY, 'true');
    }

    function openPopup(force = false) {
        if (!force && sessionStorage.getItem(SESSION_KEY)) return;

        popup.classList.add('visible');
        popup.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    document.querySelectorAll('.open-project-popup').forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openPopup(true);
        });
    });


    function showStep(number) {
        const isFirst = number === 1;

        step1.classList.toggle('active', isFirst);
        step2.classList.toggle('active', !isFirst);

        progress.style.width = isFirst ? '50%' : '100%';

        stepNumber.textContent = 'Step ' + number + ' of 2';
        stepDescription.textContent = isFirst
            ? 'Your details'
            : 'Your project';
    }


    if (!sessionStorage.getItem(SESSION_KEY)) {
        setTimeout(openPopup, 5000);
    }


    popup.querySelector('.popup-close')
        .addEventListener('click', closePopup);

    popup.querySelector('.popup-overlay')
        .addEventListener('click', closePopup);

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' &&
            popup.classList.contains('visible')) {
            closePopup();
        }
    });

    // Select service interests
    document.querySelectorAll('.interest-chip')
        .forEach(function (button) {
            button.addEventListener('click', function () {
                document.querySelectorAll('.interest-chip')
                    .forEach(function (item) {
                        item.classList.remove('selected');
                    });

                button.classList.add('selected');
                selectedInterest = button.dataset.value;
            });
        });


    document.querySelectorAll('.project-chip')
        .forEach(function (button) {
            button.addEventListener('click', function () {
                document.querySelectorAll('.project-chip')
                    .forEach(function (item) {
                        item.classList.remove('selected');
                    });

                button.classList.add('selected');
                selectedProject = button.dataset.value;
            });
        });

    // Step 1 validation
    document.getElementById('nextStep')
        .addEventListener('click', function () {

            const name = document.getElementById('clientName');
            const email = document.getElementById('clientEmail');

            if (!selectedInterest) {
                alert('Please select a service you are interested in.');
                return;
            }

            if (!name.reportValidity()) return;
            if (!email.reportValidity()) return;

            showStep(2);
        });

    // Enter on step 1 goes to step 2
    step1.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' && event.target.tagName === 'INPUT') {
            event.preventDefault();
            document.getElementById('nextStep').click();
        }
    });

    document.getElementById('backStep')
        .addEventListener('click', function () {
            showStep(1);
        });

    function getProjectDetails() {
        return {
            name: document.getElementById('clientName').value.trim(),
            email: document.getElementById('clientEmail').value.trim(),
            phone: document.getElementById('clientPhone').value.trim(),
            interest: selectedInterest,
            project: selectedProject,
            message: document.getElementById('projectMessage').value.trim()
        };
    }

    function buildMessage(data) {
        return [
            'New Project Inquiry',
            '',
            'Name: ' + data.name,
            'Email: ' + data.email,
            'Phone: ' + (data.phone || 'Not provided'),
            'Interested in: ' + data.interest,
            'Project type: ' + data.project,
            'Message: ' + (data.message || 'Not provided')
        ].join('\n');
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        if (!selectedProject) {
            alert('Please select what you need help with.');
            return;
        }

        if (!document.getElementById('privacyConsent').checked) {
            alert('Please accept the consent checkbox.');
            return;
        }

        const data = getProjectDetails();

        if (!data.name || !data.email) {
            showStep(1);
            alert('Please complete your contact details.');
            return;
        }

        const status = document.getElementById('popupStatus');
        data.form_type = 'popup';
        data.website = document.getElementById('popupWebsite').value;

        sendInquiry(form, data, status).then(function (sent) {
            if (!sent) return;

            sessionStorage.setItem(SESSION_KEY, 'true');
            form.reset();
            selectedInterest = '';
            selectedProject = '';
            form.querySelectorAll('.selected').forEach(function (item) {
                item.classList.remove('selected');
            });

            // Leave the thank-you message on screen before closing
            setTimeout(function () {
                closePopup();
                showStep(1);
                showFormStatus(status, '', '');
            }, 4000);
        });
    });

    document.getElementById('whatsappButton')
        .addEventListener('click', function () {

            if (!selectedProject) {
                alert('Please select what you need help with.');
                return;
            }

            if (!document.getElementById('privacyConsent').checked) {
                alert('Please accept the consent checkbox.');
                return;
            }

            const data = getProjectDetails();

            if (!data.name || !data.email) {
                showStep(1);
                alert('Please complete your contact details.');
                return;
            }

            if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
                alert('Please configure your WhatsApp number in the popup script first.');
                return;
            }

            const message = encodeURIComponent(buildMessage(data));
            const url = 'https://wa.me/' + WHATSAPP_NUMBER +
                '?text=' + message;

            sessionStorage.setItem(SESSION_KEY, 'true');
            closePopup();
            window.open(url, '_blank', 'noopener,noreferrer');
        });

})();
// Popup JS End



//   Peoject Modal JS Start

document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("projectModal");
    const modalContent = modal.querySelector(".project-modal-content");
    const openButtons = document.querySelectorAll(".project-view-link");
    const closeButtons = modal.querySelectorAll("[data-close-modal]");

    if (!modal) return;

    let lastFocusedElement = null;


    const projects = {

        booster: {
            title: "Booster",
            category: "DIGITAL EXPERIENCE · WEB DESIGN",
            description: "A bold digital experience designed to bring the brand's identity to life through a clean, engaging and responsive interface.",

            liveUrl: "https://booostr.co/",

            type: "Web Design & Development",
            industry: "Digital Experience",
            role: "Design & Development",
            technology: "HTML, CSS, JavaScript",

            mainImage: "https://placehold.co/1400x750/1c1114/fff4ef?text=Booster+Website",

            about: "The project focused on creating a distinctive online experience that communicates the brand's identity through thoughtful design, clear messaging and intuitive navigation.",

            goal: "Create a modern, responsive and engaging digital presence that communicates the brand effectively.",

            challenges: [
                {
                    title: "Inconsistent Experience",
                    description: "Creating a consistent visual experience across different sections and devices."
                },
                {
                    title: "User Engagement",
                    description: "Making information easier to discover through a clear content structure."
                },
                {
                    title: "Responsive Experience",
                    description: "Ensuring the experience works smoothly across desktop, tablet and mobile."
                },
                {
                    title: "Performance & Usability",
                    description: "Building an experience that feels smooth, intuitive and easy to navigate."
                }
            ],

            solutions: [
                {
                    title: "Strategic Design Approach",
                    description: "Created a clear visual direction with consistent typography, spacing and content hierarchy."
                },
                {
                    title: "Improved User Experience",
                    description: "Organized content and navigation to make important information easier to find."
                },
                {
                    title: "Responsive Development",
                    description: "Adapted layouts and interactions for different screen sizes and devices."
                },
                {
                    title: "Optimized Implementation",
                    description: "Focused on clean implementation, maintainability and smooth interactions."
                }
            ],

            results: [
                {
                    title: "Stronger Brand Identity",
                    description: "A consistent digital experience that communicates the brand's identity."
                },
                {
                    title: "Improved Usability",
                    description: "A clearer structure that helps visitors navigate the experience."
                },
                {
                    title: "Responsive Experience",
                    description: "An interface designed to work across multiple devices."
                },
                {
                    title: "Scalable Foundation",
                    description: "A flexible digital foundation ready for future improvements."
                }
            ],

            gallery: [
                "https://placehold.co/1400x700/1c1114/fff4ef?text=Booster+Homepage",
                "https://placehold.co/900x600/1c1114/fff4ef?text=Booster+Inner+Page",
                "https://placehold.co/900x600/1c1114/fff4ef?text=Booster+Mobile"
            ],

            services: [
                "Web Design",
                "Frontend Development",
                "Responsive Design",
                "UI/UX"
            ],

            stack: [
                "HTML",
                "CSS",
                "JavaScript",
                "Figma"
            ]
        },

        lorenai: {
            title: "Loren AI",
            category: "BRANDING · WEB DEVELOPMENT",
            description: "A thoughtful web experience combining clear communication, distinctive visuals and intuitive navigation.",
            liveUrl: "#",
            type: "Web Development",
            industry: "Technology",
            role: "Design & Development",
            technology: "HTML, CSS, JavaScript",
            mainImage: "https://placehold.co/1400x750/1c1114/fff4ef?text=Loren+AI",
            about: "A digital experience focused on communicating the brand's offering through a clear and engaging online presence.",
            goal: "Create a distinctive digital experience with intuitive navigation and responsive layouts.",
            challenges: [
                { title: "Brand Communication", description: "Presenting the brand's message in a clear and engaging way." },
                { title: "Visual Consistency", description: "Maintaining a consistent visual language across the website." }
            ],
            solutions: [
                { title: "Visual Direction", description: "Developed a cohesive visual approach aligned with the brand." },
                { title: "Responsive Development", description: "Created adaptable layouts for different devices." }
            ],
            results: [
                { title: "Clear Communication", description: "A more structured way to communicate the brand's offering." },
                { title: "Consistent Experience", description: "A unified visual experience across website sections." }
            ],
            gallery: [
                "https://placehold.co/1400x700/1c1114/fff4ef?text=Loren+AI+Homepage",
                "https://placehold.co/900x600/1c1114/fff4ef?text=Loren+AI+Desktop",
                "https://placehold.co/900x600/1c1114/fff4ef?text=Loren+AI+Mobile"
            ],
            services: ["Branding", "Web Design", "Frontend Development"],
            stack: ["HTML", "CSS", "JavaScript", "Figma"]
        }

    };




    function updateText(id, value) {
        const element = document.getElementById(id);

        if (element && value !== undefined) {
            element.textContent = value;
        }
    }



    function renderList(containerId, items, type) {

        const container = document.getElementById(containerId);

        if (!container || !items) return;

        container.innerHTML = "";

        items.forEach((item, index) => {

            const card = document.createElement("div");

            if (type === "challenge") {

                card.className = "challenge-card";

                const number = document.createElement("span");
                number.textContent = String(index + 1).padStart(2, "0");

                const heading = document.createElement("h4");
                heading.textContent = item.title;

                const paragraph = document.createElement("p");
                paragraph.textContent = item.description;

                card.append(number, heading, paragraph);

            } else if (type === "solution") {

                card.className = "solution-item";

                const number = document.createElement("span");
                number.className = "solution-number";
                number.textContent = String(index + 1).padStart(2, "0");

                const content = document.createElement("div");

                const heading = document.createElement("h4");
                heading.textContent = item.title;

                const paragraph = document.createElement("p");
                paragraph.textContent = item.description;

                content.append(heading, paragraph);

                const icon = document.createElement("span");
                icon.className = "solution-icon";
                icon.textContent = "↗";

                card.append(number, content, icon);

            } else if (type === "result") {

                card.className = "result-card";

                const number = document.createElement("span");
                number.textContent = String(index + 1).padStart(2, "0");

                const heading = document.createElement("h4");
                heading.textContent = item.title;

                const paragraph = document.createElement("p");
                paragraph.textContent = item.description;

                card.append(number, heading, paragraph);
            }

            container.appendChild(card);
        });
    }


    function renderTags(containerId, items) {

        const container = document.getElementById(containerId);

        if (!container || !items) return;

        container.innerHTML = "";

        items.forEach(item => {

            const tag = document.createElement("span");
            tag.textContent = item;

            container.appendChild(tag);
        });
    }




    function renderGallery(images) {

        const gallery = document.getElementById("modalGallery");

        gallery.innerHTML = "";

        images.forEach((image, index) => {

            const img = document.createElement("img");

            img.src = image;
            img.alt = "Project screenshot " + (index + 1);
            img.loading = "lazy";

            gallery.appendChild(img);
        });
    }




    function loadProject(project) {

        updateText("modalProjectTitle", project.title);
        updateText("modalCategory", project.category);
        updateText("modalDescription", project.description);

        updateText("modalType", project.type);
        updateText("modalIndustry", project.industry);
        updateText("modalRole", project.role);
        updateText("modalTech", project.technology);

        updateText("modalAbout", project.about);
        updateText("modalGoal", project.goal);

        // Live website
        const liveLink = document.getElementById("modalLiveLink");

        liveLink.href = project.liveUrl || "#";

        liveLink.style.display =
            project.liveUrl && project.liveUrl !== "#"
                ? "inline-flex"
                : "none";

        // Main image
        const mainImage = document.getElementById("modalMainImage");

        mainImage.src = project.mainImage;
        mainImage.alt = project.title + " website preview";

        // Challenges
        renderList("modalChallenges", project.challenges, "challenge");

        // Solutions
        renderList("modalSolutions", project.solutions, "solution");

        // Results
        renderList("modalResults", project.results, "result");

        // Gallery
        renderGallery(project.gallery);

        // Services and technology
        renderTags("modalServices", project.services);
        renderTags("modalStack", project.stack);

        // Reset scroll position
        modalContent.scrollTop = 0;
    }




    function openModal(projectKey, trigger) {

        const project = projects[projectKey];

        if (!project) {
            console.warn("Project not found:", projectKey);
            return;
        }

        lastFocusedElement = trigger || document.activeElement;

        loadProject(project);

        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        const closeButton = modal.querySelector(".modal-close");

        setTimeout(() => {
            closeButton.focus();
        }, 100);
    }



    function closeModal() {

        if (!modal.classList.contains("active")) return;

        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        if (lastFocusedElement) {
            lastFocusedElement.focus();
        }
    }



    openButtons.forEach((button, index) => {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            // Add data-project="booster" to your button.
            // If missing, the first project will open.
            const projectKey = button.dataset.project || "booster";

            openModal(projectKey, button);

        });

    });




    closeButtons.forEach(button => {

        button.addEventListener("click", closeModal);

    });



    document.addEventListener("keydown", function (event) {

        if (!modal.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeModal();
        }

        // Basic keyboard focus management
        if (event.key === "Tab") {

            const focusable = modal.querySelectorAll(
                'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
            );

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }

    });


    // =====================================
    // CONTACT CTA
    // =====================================

    const contactLink = document.getElementById("modalContactLink");

    contactLink.addEventListener("click", function () {
        closeModal();
    });

});

//   Peoject Modal JS End

