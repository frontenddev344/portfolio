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

// Popup JS Start
    (function () {
      const popup = document.getElementById('projectPopup');
      if (!popup) return;

      const SESSION_KEY = 'projectInquiryPopupDismissed';

      // CHANGE THESE TWO VALUES BEFORE USING THE FORM
      const CONTACT_EMAIL = 'your-email@example.com';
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

      function openPopup() {
        if (sessionStorage.getItem(SESSION_KEY)) return;

        popup.classList.add('visible');
        popup.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      }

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

      // Show popup after 5 seconds
      if (!sessionStorage.getItem(SESSION_KEY)) {
        setTimeout(openPopup, 5000);
      }

      // Close popup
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

      // Select project type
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

      // Back to step 1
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

      // Submit through email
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

        if (CONTACT_EMAIL === 'your-email@example.com') {
          alert('Please configure your contact email in the popup script first.');
          return;
        }

        const subject = encodeURIComponent('New Project Inquiry - ' + data.name);
        const body = encodeURIComponent(buildMessage(data));

        sessionStorage.setItem(SESSION_KEY, 'true');

        window.location.href =
          'mailto:' + CONTACT_EMAIL +
          '?subject=' + subject +
          '&body=' + body;

        closePopup();
      });

      // WhatsApp alternative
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