
/* Responsive Navigation */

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
        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }
    });

    mobileBreakpoint.addEventListener("change", function (event) {
        if (!event.matches) {
            closeMenu();
        }
    });
});


/* Skills Category Tabs */

document.addEventListener("DOMContentLoaded", function () {
    const skillTabs = document.querySelectorAll(".skill-tab");
    const stackItems = document.querySelectorAll(".stack-item");

    if (!skillTabs.length || !stackItems.length) return;

    function activateSkillCategory(category) {
        skillTabs.forEach(function (tab) {
            const isActive = tab.dataset.category === category;

            tab.classList.toggle("active", isActive);
            tab.setAttribute("aria-pressed", String(isActive));
        });

        stackItems.forEach(function (item) {
            const categories = (item.dataset.categories || "").split(/\s+/);
            const isMatch = categories.includes(category);

            item.hidden = !isMatch;
        });
    }

    skillTabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
            activateSkillCategory(this.dataset.category);
        });
    });

    activateSkillCategory("frontend");
});


/* Project Slider */

document.addEventListener("DOMContentLoaded", function () {
    const slider = document.querySelector(".project-slider");
    const prevBtn = document.querySelector(".project-prev");
    const nextBtn = document.querySelector(".project-next");

    const thumbnails = Array.from(
        document.querySelectorAll(".project-thumb")
    );

    const thumbnailContainer = document.querySelector(".project-thumbnails");

    if (!slider) return;

    const originalSlides = Array.from(
        slider.querySelectorAll(".project-slide")
    );

    const totalSlides = originalSlides.length;

    if (!totalSlides || thumbnails.length !== totalSlides) return;

    let currentIndex = 0;
    let scrollTimer;

    /* Create Cloned Slides */

    const firstClone = originalSlides[0].cloneNode(true);
    const lastClone = originalSlides[totalSlides - 1].cloneNode(true);

    firstClone.classList.add("project-clone");
    lastClone.classList.add("project-clone");

    firstClone.setAttribute("aria-hidden", "true");
    lastClone.setAttribute("aria-hidden", "true");

    slider.appendChild(firstClone);
    slider.insertBefore(lastClone, originalSlides[0]);

    const allSlides = Array.from(
        slider.querySelectorAll(".project-slide")
    );

    /* Set Slide Position */

    function setPosition(position, smooth = true) {
        const slide = allSlides[position];

        if (!slide) return;

        const target =
            slider.scrollLeft +
            slide.getBoundingClientRect().left -
            slider.getBoundingClientRect().left;

        if (smooth) {
            slider.scrollTo({
                left: target,
                behavior: "smooth"
            });
        } else {
            slider.style.scrollBehavior = "auto";
            slider.scrollLeft = target;

            requestAnimationFrame(function () {
                slider.style.scrollBehavior = "smooth";
            });
        }
    }

    /* Update Thumbnails */

    function updateThumbnails() {
        thumbnails.forEach(function (thumb, index) {
            const active = index === currentIndex;

            thumb.classList.toggle("active", active);

            if (active) {
                thumb.setAttribute("aria-current", "true");
            } else {
                thumb.removeAttribute("aria-current");
            }
        });

        scrollActiveThumbnail();
    }

    /* Scroll Active Thumbnail Into View */

    function scrollActiveThumbnail() {
        if (!thumbnailContainer) return;

        const activeThumb = thumbnails[currentIndex];

        if (!activeThumb) return;

        const target =
            activeThumb.offsetLeft -
            (thumbnailContainer.clientWidth - activeThumb.offsetWidth) / 2;

        thumbnailContainer.scrollTo({
            left: Math.max(
                0,
                Math.min(
                    target,
                    thumbnailContainer.scrollWidth -
                    thumbnailContainer.clientWidth
                )
            ),
            behavior: "smooth"
        });
    }

    /* Navigate Between Projects */

    function goToSlide(index) {
        const nextIndex = (index + totalSlides) % totalSlides;

        let physicalPosition;

        if (currentIndex === totalSlides - 1 && index > currentIndex) {
            physicalPosition = totalSlides + 1;
        } else if (currentIndex === 0 && index < currentIndex) {
            physicalPosition = 0;
        } else {
            physicalPosition = nextIndex + 1;
        }

        currentIndex = nextIndex;

        updateThumbnails();
        setPosition(physicalPosition, true);
    }

    /* Previous Button */

    if (prevBtn) {
        prevBtn.addEventListener("click", function () {
            goToSlide(currentIndex - 1);
        });
    }

    /* Next Button */

    if (nextBtn) {
        nextBtn.addEventListener("click", function () {
            goToSlide(currentIndex + 1);
        });
    }

    /* Thumbnail Click */

    thumbnails.forEach(function (thumb, index) {
        thumb.addEventListener("click", function () {
            currentIndex = index;

            updateThumbnails();
            setPosition(index + 1, true);
        });
    });

    /* Detect Active Slide During Scroll */

    function detectActiveSlide() {
        const sliderCenter =
            slider.getBoundingClientRect().left +
            slider.clientWidth / 2;

        let closestIndex = 0;
        let smallestDistance = Infinity;

        allSlides.forEach(function (slide, index) {
            const rect = slide.getBoundingClientRect();
            const center = rect.left + rect.width / 2;
            const distance = Math.abs(sliderCenter - center);

            if (distance < smallestDistance) {
                smallestDistance = distance;
                closestIndex = index;
            }
        });

        if (closestIndex === 0) {
            currentIndex = totalSlides - 1;

            updateThumbnails();
            setPosition(totalSlides, false);

            return;
        }

        if (closestIndex === totalSlides + 1) {
            currentIndex = 0;

            updateThumbnails();
            setPosition(1, false);

            return;
        }

        currentIndex = closestIndex - 1;

        updateThumbnails();
    }

    slider.addEventListener("scroll", function () {
        clearTimeout(scrollTimer);

        scrollTimer = setTimeout(function () {
            detectActiveSlide();
        }, 150);
    }, { passive: true });

    /* Keyboard Navigation */

    slider.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight") {
            event.preventDefault();
            goToSlide(currentIndex + 1);
        }

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            goToSlide(currentIndex - 1);
        }
    });

    /* Window Resize */

    window.addEventListener("resize", function () {
        setPosition(currentIndex + 1, false);
    });

    /* Initialize Slider */

    setPosition(1, false);
    updateThumbnails();
});



/* Expertise Category Tabs */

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

            const isActive = panel.id === "panel-" + category;

            panel.hidden = !isActive;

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

            if (event.key === "ArrowRight") {
                nextIndex = (currentIndex + 1) % tabs.length;
            }

            if (event.key === "ArrowLeft") {
                nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
            }

            if (event.key === "Home") {
                nextIndex = 0;
            }

            if (event.key === "End") {
                nextIndex = tabs.length - 1;
            }

            if (nextIndex !== currentIndex) {
                event.preventDefault();

                tabs[nextIndex].focus();

                activateExpertiseCategory(
                    tabs[nextIndex].dataset.category
                );
            }

        });

    });

    // Default active category
    activateExpertiseCategory("frontend");

});





document.addEventListener("DOMContentLoaded", function () {
    const slider = document.querySelector(".project-slider");
    const slides = document.querySelectorAll(".project-slide");
    const prevBtn = document.querySelector(".project-prev");
    const nextBtn = document.querySelector(".project-next");
    const indexButtons = document.querySelectorAll(".project-index-item");
    const currentCounter = document.querySelector(".current-project");
    const progressBar = document.querySelector(".project-progress-fill");

    if (!slider || !slides.length) return;

    let currentIndex = 0;
    const totalSlides = slides.length;

    function updateSlider(index) {
        // Keep index within available slides
        currentIndex = (index + totalSlides) % totalSlides;

        const activeSlide = slides[currentIndex];

        // Move slider to active project
        slider.scrollTo({
            left: activeSlide.offsetLeft - slider.offsetLeft,
            behavior: "smooth"
        });

        // Update active slide
        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentIndex);
        });

        // Update project index buttons
        indexButtons.forEach((button, i) => {
            button.classList.toggle("active", i === currentIndex);
            button.setAttribute(
                "aria-current",
                i === currentIndex ? "true" : "false"
            );
        });

        // Update counter
        if (currentCounter) {
            currentCounter.textContent = String(currentIndex + 1).padStart(2, "0");
        }

        // Update progress bar
        if (progressBar) {
            progressBar.style.width =
                ((currentIndex + 1) / totalSlides) * 100 + "%";
        }
    }

    // Next project
    if (nextBtn) {
        nextBtn.addEventListener("click", function () {
            updateSlider(currentIndex + 1);
        });
    }

    // Previous project
    if (prevBtn) {
        prevBtn.addEventListener("click", function () {
            updateSlider(currentIndex - 1);
        });
    }

    // Click project number
    indexButtons.forEach((button, index) => {
        button.addEventListener("click", function () {
            updateSlider(index);
        });
    });

    // Keyboard navigation
    document.addEventListener("keydown", function (event) {
        const projectsSection = document.querySelector(".projects-section");

        if (!projectsSection || !projectsSection.contains(document.activeElement)) {
            return;
        }

        if (event.key === "ArrowRight") {
            updateSlider(currentIndex + 1);
        } else if (event.key === "ArrowLeft") {
            updateSlider(currentIndex - 1);
        }
    });

    // Update slider on window resize
    window.addEventListener("resize", function () {
        updateSlider(currentIndex);
    });

    // Initialize
    updateSlider(0);
});





document.addEventListener("DOMContentLoaded", function () {
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});
