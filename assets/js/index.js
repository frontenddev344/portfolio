
/* =========================================
   RESPONSIVE NAVIGATION
========================================= */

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

    // Toggle menu
    menuToggle.addEventListener("click", function (event) {

        if (!mobileBreakpoint.matches) return;

        event.stopPropagation();

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.innerHTML = isOpen ? "&times;" : "☰";

    });

    // Close after clicking navigation links
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    // Close when clicking outside
    document.addEventListener("click", function (event) {

        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }

    });

    // Reset when switching to desktop
    mobileBreakpoint.addEventListener("change", function (event) {

        if (!event.matches) {
            closeMenu();
        }

    });

});


/* =========================================
   SKILLS CATEGORY HIGHLIGHT INTERACTION
========================================= */

const skillTabs = document.querySelectorAll(".skill-tab");
const stackItems = document.querySelectorAll(".stack-item");
const skillsSection = document.querySelector(".skills-section");

let activeCategory = null;

function activateSkillCategory(category) {

    activeCategory = category;

    skillTabs.forEach((tab) => {

        const isActive = tab.dataset.category === category;

        tab.classList.toggle("active", isActive);
        tab.setAttribute("aria-pressed", String(isActive));

    });

    stackItems.forEach((item) => {

        const categories = (item.dataset.categories || "").split(" ");
        const isMatch = categories.includes(category);

        item.classList.toggle("highlighted", isMatch);
        item.classList.toggle("dimmed", !isMatch);

    });

}

function resetSkillHighlights() {

    activeCategory = null;

    skillTabs.forEach((tab) => {

        tab.classList.remove("active");
        tab.setAttribute("aria-pressed", "false");

    });

    stackItems.forEach((item) => {

        item.classList.remove("highlighted", "dimmed");

    });

}


// Desktop hover only
skillTabs.forEach((tab) => {

    const category = tab.dataset.category;

    tab.addEventListener("mouseenter", () => {

        if (
            window.matchMedia("(hover: hover) and (pointer: fine)").matches
        ) {
            activateSkillCategory(category);
        }

    });

    // Click interaction (desktop and mobile)
    tab.addEventListener("click", () => {

        if (activeCategory === category) {
            resetSkillHighlights();
        } else {
            activateSkillCategory(category);
        }

    });

});


// Reset when leaving section (desktop only)
if (skillsSection) {

    skillsSection.addEventListener("mouseleave", () => {

        if (
            window.matchMedia("(hover: hover) and (pointer: fine)").matches
        ) {
            resetSkillHighlights();
        }

    });

}


// Reset when clicking outside
document.addEventListener("click", (event) => {

    if (skillsSection && !skillsSection.contains(event.target)) {
        resetSkillHighlights();
    }

});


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

    /* CREATE CLONED SLIDES */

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

    /* SLIDE POSITION */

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

            requestAnimationFrame(() => {
                slider.style.scrollBehavior = "smooth";
            });
        }
    }

    /* UPDATE THUMBNAILS */

    function updateThumbnails() {

        thumbnails.forEach((thumb, index) => {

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

    /* THUMBNAIL AUTO SCROLL */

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

    /* NAVIGATE TO PROJECT */

    function goToSlide(index) {

        const nextIndex =
            (index + totalSlides) % totalSlides;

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

    /* PREVIOUS BUTTON */

    if (prevBtn) {
        prevBtn.addEventListener("click", function () {
            goToSlide(currentIndex - 1);
        });
    }

    /* NEXT BUTTON */

    if (nextBtn) {
        nextBtn.addEventListener("click", function () {
            goToSlide(currentIndex + 1);
        });
    }

    /* THUMBNAIL CLICK */

    thumbnails.forEach((thumb, index) => {

        thumb.addEventListener("click", function () {

            currentIndex = index;

            updateThumbnails();
            setPosition(index + 1, true);

        });

    });

    /* MANUAL SCROLL / SWIPE */

    function detectActiveSlide() {

        const sliderCenter =
            slider.getBoundingClientRect().left +
            slider.clientWidth / 2;

        let closestIndex = 0;
        let smallestDistance = Infinity;

        allSlides.forEach((slide, index) => {

            const rect = slide.getBoundingClientRect();
            const center = rect.left + rect.width / 2;
            const distance = Math.abs(sliderCenter - center);

            if (distance < smallestDistance) {
                smallestDistance = distance;
                closestIndex = index;
            }

        });

        /* Reached cloned last slide */

        if (closestIndex === 0) {

            currentIndex = totalSlides - 1;

            updateThumbnails();
            setPosition(totalSlides, false);

            return;
        }

        /* Reached cloned first slide */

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

    /* KEYBOARD NAVIGATION */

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

    /* WINDOW RESIZE */

    window.addEventListener("resize", function () {

        setPosition(currentIndex + 1, false);

    });

    /* INITIAL POSITION */

    setPosition(1, false);
    updateThumbnails();

});
