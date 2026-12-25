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
            title: "Booostr",
            category: "SAAS PLATFORM · WEB DESIGN",
            description: "An all-in-one, $0/year software platform built to help booster clubs, PTOs, and small nonprofits manage contacts, finances, fundraising, and communications in one connected place.",
            liveUrl: "https://booostr.co/",
            type: "Web Platform & Marketing Site",
            industry: "Nonprofit & Community SaaS",
            role: "Design & Development",
            technology: "WordPress, Bootstrap 5, jQuery, Cloudflare, Stripe",
            mainImage: "./assets/images/booster-desktop.png",
            about: "Booostr replaces fragmented, expensive software subscriptions—like separate email, form, CRM, and e-commerce tools—with a single connected ecosystem tailored for booster clubs, PTOs, and membership organizations.",
            goal: "Clearly communicate Booostr's all-in-one value proposition, highlight zero-fee pricing and free migration, and drive nonprofit sign-ups.",
            challenges: [
                {
                    title: "Communicating Multi-Tool Value",
                    description: "Explaining how one platform replaces dozens of disconnected tools without overwhelming volunteer-led teams."
                },
                {
                    title: "Building Instant Trust",
                    description: "Reassuring budget-conscious nonprofits that there are no hidden fees, contracts, or complex setup hurdles."
                },
                {
                    title: "Clear Feature Discovery",
                    description: "Organizing CRM, fundraising, online sales, Point of Sale, and financial tools into a scannable layout."
                },
                {
                    title: "Cross-Device Accessibility",
                    description: "Ensuring busy club officers can explore the platform and get started seamlessly on desktop or mobile."
                }
            ],
            solutions: [
                {
                    title: "Before-and-After Storytelling",
                    description: "Contrasted fragmented manual workflows against Booostr's connected, automated platform."
                },
                {
                    title: "Tool-Replacement Breakdown",
                    description: "Showcased real cost savings and canceled subscriptions to make the $0/year model immediately tangible."
                },
                {
                    title: "Conversion-Focused Structure",
                    description: "Paired social proof, growth metrics, and clear 'Start for Free' calls to action across key sections."
                },
                {
                    title: "Responsive Frontend Execution",
                    description: "Built a clean, fast-loading interface that adapts smoothly across desktop, tablet, and mobile screens."
                }
            ],
            results: [
                {
                    title: "Clearer Value Proposition",
                    description: "Nonprofits immediately understand how Booostr consolidates their entire software stack."
                },
                {
                    title: "Higher Onboarding Confidence",
                    description: "Prominent free setup, migration, and live support messaging lowers friction for new sign-ups."
                },
                {
                    title: "Streamlined Navigation",
                    description: "Visitors can explore platform tools, the Nonprofit Index, and customer stories effortlessly."
                },
                {
                    title: "Scalable Digital Foundation",
                    description: "A structured web presence built to support ongoing feature launches and community growth."
                }
            ],
            gallery: [
                "./assets/images/booster-desktop.png",
                "./assets/images/booster-mobile.png"
            ],
            services: ["Web Design", "WordPress Development", "Responsive Design", "UI/UX"],
            stack: ["WordPress", "Bootstrap 5", "jQuery", "Cloudflare", "Stripe", "Yoast SEO", "Google Analytics 4", "Font Awesome"]
        },

        lorenai: {
            title: "Loren AI",
            category: "AI AUTOMATION · WEB DEVELOPMENT",
            description: "A modern web presence for an AI voice agent platform that answers calls, books appointments, and serves customers 24/7 through a done-for-you automation marketplace.",
            liveUrl: "https://ai-loren.com/",
            type: "SaaS & AI Platform Website",
            industry: "Artificial Intelligence & Automation",
            role: "Design & Development",
            technology: "React, Supabase, ElevenLabs, HighLevel, Stripe",
            mainImage: "./assets/images/lorenai-desktop.png",
            about: "Loren AI equips businesses with 24/7 AI voice agents and a marketplace of done-for-you automations under a single membership—eliminating missed calls and manual booking bottlenecks.",
            goal: "Present complex AI voice and automation capabilities in a clear, trustworthy, and conversion-ready web experience.",
            challenges: [
                {
                    title: "Demystifying AI Voice Agents",
                    description: "Explaining how automated voice agents handle real customer calls and appointment scheduling naturally."
                },
                {
                    title: "Marketplace Clarity",
                    description: "Showing how one membership unlocks a full suite of done-for-you AI tools without visual clutter."
                },
                {
                    title: "Distinctive Tech Identity",
                    description: "Standing out in a crowded AI market with sharp visuals and a cohesive brand language."
                },
                {
                    title: "Mobile Readability",
                    description: "Keeping product explanations and conversion paths crisp and intuitive on smaller screens."
                }
            ],
            solutions: [
                {
                    title: "Focused Visual Direction",
                    description: "Crafted a sleek, modern aesthetic aligned with cutting-edge voice AI and business automation."
                },
                {
                    title: "Benefit-Led Messaging",
                    description: "Structured sections around tangible business outcomes: 24/7 call handling, instant booking, and time saved."
                },
                {
                    title: "Intuitive Navigation",
                    description: "Organized platform features and membership details so prospects reach key information in fewer clicks."
                },
                {
                    title: "Responsive Implementation",
                    description: "Built fluid, performance-tuned layouts for seamless browsing across all devices."
                }
            ],
            results: [
                {
                    title: "Sharper Brand Positioning",
                    description: "A cohesive digital presence that positions Loren AI as a reliable business automation partner."
                },
                {
                    title: "Clearer Product Understanding",
                    description: "Visitors quickly grasp how AI voice agents and the automation marketplace work together."
                },
                {
                    title: "Consistent Cross-Device UX",
                    description: "Smooth layout transitions and readable typography across desktop and mobile."
                },
                {
                    title: "Growth-Ready Structure",
                    description: "A modular frontend ready to showcase new AI agents and marketplace additions."
                }
            ],
            gallery: [
                "./assets/images/lorenai-desktop.png",
                "./assets/images/lorenai-mobile.png"
            ],
            services: ["Branding", "Web Design", "Frontend Development", "UI/UX"],
            stack: ["React", "Supabase", "ElevenLabs", "HighLevel", "Stripe", "Cloudflare", "LeadConnector", "Vimeo"]
        },

        c1nfragrance: {
            title: "CN1 Fragrance",
            category: "E-COMMERCE · UI/UX DESIGN",
            description: "An affordable-luxury fragrance storefront showcasing designer-inspired perfumes with refined visual hierarchy and effortless product discovery.",
            liveUrl: "https://www.cn1fragrance.com/",
            type: "E-Commerce Storefront",
            industry: "Fragrance & Beauty",
            role: "UI/UX Design & Development",
            technology: "Shopify, jQuery, Klaviyo, Judge.me, RevenueHunt",
            mainImage: "./assets/images/c1n-fragrance-desktop.png",
            about: "CN1 Fragrance delivers high-quality perfumes inspired by luxury designer scents at accessible prices. The storefront needed to feel elevated and editorial while making scent exploration simple.",
            goal: "Deliver a luxury-inspired shopping experience that highlights fragrance notes, builds buyer confidence, and converts mobile and desktop shoppers.",
            challenges: [
                {
                    title: "Affordable Luxury Balance",
                    description: "Conveying high-end fragrance appeal while clearly communicating budget-friendly value."
                },
                {
                    title: "Scent Storytelling Online",
                    description: "Helping shoppers choose fragrances without smelling them by presenting notes and impressions clearly."
                },
                {
                    title: "Visual Hierarchy",
                    description: "Balancing rich product imagery with pricing, collections, and quick-shop actions."
                },
                {
                    title: "Mobile Shopping Experience",
                    description: "Ensuring fast browsing and frictionless checkout for mobile-first beauty shoppers."
                }
            ],
            solutions: [
                {
                    title: "Editorial Storefront Layout",
                    description: "Used clean typography, generous spacing, and sharp product framing to elevate brand perception."
                },
                {
                    title: "Scannable Product Pages",
                    description: "Structured fragrance profiles, scent notes, and purchase options for quick decision-making."
                },
                {
                    title: "Streamlined Collection Browsing",
                    description: "Simplified navigation so shoppers can explore inspired-by collections effortlessly."
                },
                {
                    title: "Responsive Optimization",
                    description: "Tuned image loading and touch-friendly controls for smooth mobile shopping."
                }
            ],
            results: [
                {
                    title: "Elevated Brand Perception",
                    description: "A polished storefront that reflects the luxury quality of the fragrance collection."
                },
                {
                    title: "Easier Scent Discovery",
                    description: "Clear product structure helps customers compare fragrances and find their match faster."
                },
                {
                    title: "Seamless Mobile UX",
                    description: "Consistent, responsive layouts that support browsing and checkout on any device."
                },
                {
                    title: "Stronger Conversion Path",
                    description: "Reduced friction from landing page to add-to-cart."
                }
            ],
            gallery: [
                "./assets/images/c1n-fragrance-desktop.png",
                "./assets/images/c1n-fragrance-mobile.png"
            ],
            services: ["UI/UX Design", "Shopify Development", "E-Commerce Optimization", "Responsive Design"],
            stack: ["Shopify", "jQuery", "Klaviyo", "Judge.me", "RevenueHunt", "Shopify Pay", "PayPal", "Google Tag Manager"]
        },

        pullpatch: {
            title: "Pull Patch",
            category: "E-COMMERCE · AI CUSTOMIZER",
            description: "A conversion-focused Shopify storefront featuring an interactive AI Patch Creator where shoppers prompt, preview, revise, and order custom 3\" × 2\" VELCRO®-compatible patches.",
            liveUrl: "https://pullpatch.com/collections/ai-generated/products/customizable-ai-patch-removable",
            type: "E-Commerce & Custom Product Flow",
            industry: "Custom Apparel & Accessories",
            role: "Web Design & Development",
            technology: "Shopify, Supabase, jQuery, Handlebars, Zepto Personalizer",
            mainImage: "./assets/images/pullpatch-desktop.png",
            about: "Pull Patch lets customers turn any idea into a rugged, 3\" × 2\" removable hook-and-loop patch. The AI Custom Patch experience brings a 'Think It. Type It. Patch It.' workflow directly into the product page.",
            goal: "Make AI-powered patch creation, live previewing, and backing selection intuitive so visitors move smoothly from prompt to checkout.",
            challenges: [
                {
                    title: "Interactive Customization UX",
                    description: "Guiding shoppers through prompting, previewing, revising, and approving an AI-generated patch design."
                },
                {
                    title: "Backing & Variant Clarity",
                    description: "Presenting optional loop backings (magnetic, sticker, iron-on, sew-on) without cluttering the buy box."
                },
                {
                    title: "Product Spec Communication",
                    description: "Clearly highlighting 3\" × 2\" sizing, merrow edges, and VELCRO® hook compatibility."
                },
                {
                    title: "Mobile Customizer Usability",
                    description: "Keeping the prompt-and-preview experience fast and thumb-friendly on mobile devices."
                }
            ],
            solutions: [
                {
                    title: "Guided Creation Flow",
                    description: "Structured the prompt, preview, and approval steps into a clean, linear customization journey."
                },
                {
                    title: "Clean Option Selectors",
                    description: "Organized optional backings and add-ons clearly to boost average order value without confusion."
                },
                {
                    title: "Conversion-First Layout",
                    description: "Placed live previews, pricing, reviews, and primary CTAs prominently above the fold."
                },
                {
                    title: "Consistent Brand Language",
                    description: "Maintained bold, playful typography and cohesive styling across custom and standard collections."
                }
            ],
            results: [
                {
                    title: "Frictionless Customization",
                    description: "Shoppers can generate, refine, and approve a one-of-a-kind patch in minutes."
                },
                {
                    title: "Clearer Upsell Experience",
                    description: "Optional magnetic, sticker, iron-on, and sew-on backings are easy to understand and add."
                },
                {
                    title: "Stronger Mobile Conversion",
                    description: "Responsive controls keep the customizer smooth on phones and tablets."
                },
                {
                    title: "Cohesive Storefront",
                    description: "A unified visual system that scales across thousands of patch designs."
                }
            ],
            gallery: [
                "./assets/images/pullpatch-desktop.png",
                "./assets/images/pullpatch-mobile.png"
            ],
            services: ["E-Commerce Design", "Shopify Development", "UX Optimization", "Responsive Design"],
            stack: ["Shopify", "Supabase", "jQuery", "Handlebars", "Slick JS", "Zepto Personalizer", "Klaviyo", "Upcart", "Judge.me"]
        },

        oneproperty: {
            title: "One Property Market",
            category: "AI REAL ESTATE · WEB PLATFORM",
            description: "An AI operating system for real estate teams—uniting AI voice agents, CRM, Deal Match, CUE valuations, and deal tools in one distinctive digital platform.",
            liveUrl: "https://1propertymarket.com/",
            type: "Web Platform & Brand Experience",
            industry: "Real Estate Technology (PropTech)",
            role: "Creative Direction & Development",
            technology: "React, Supabase, Cloudflare, Google Cloud, WebAuthn",
            mainImage: "./assets/images/oneproperty-desktop.png",
            about: "1PropertyMarket (1PM) positions itself as an AI-powered operating system for modern real estate teams, combining lead-handling voice agents, CRM workflows, Deal Match, and CUE property valuations.",
            goal: "Build a bold, authoritative digital presence that communicates the power of an all-in-one AI real estate platform and drives team onboarding.",
            challenges: [
                {
                    title: "Complex Platform Scope",
                    description: "Presenting AI voice agents, CRM, Deal Match, and CUE valuations as one cohesive system."
                },
                {
                    title: "PropTech Differentiation",
                    description: "Standing apart from traditional real estate sites with a forward-looking, high-impact visual identity."
                },
                {
                    title: "Information Density",
                    description: "Balancing deep product capabilities with clean, scannable storytelling for busy real estate teams."
                },
                {
                    title: "Responsive Polish",
                    description: "Delivering crisp typography and purposeful interactions across desktop and mobile."
                }
            ],
            solutions: [
                {
                    title: "Bold Creative Direction",
                    description: "Paired strong imagery and expressive typography to convey innovation and market authority."
                },
                {
                    title: "Modular Feature Showcase",
                    description: "Organized core tools—voice agents, CRM, Deal Match, and valuations—into digestible sections."
                },
                {
                    title: "Purposeful Interactions",
                    description: "Added smooth transitions and clear visual cues to guide visitors through the platform story."
                },
                {
                    title: "Cross-Device Architecture",
                    description: "Engineered responsive grids that keep complex product messaging legible on every screen."
                }
            ],
            results: [
                {
                    title: "Distinctive Market Identity",
                    description: "A memorable, modern PropTech brand presence built for growth."
                },
                {
                    title: "Clearer Platform Narrative",
                    description: "Real estate teams quickly see how 1PropertyMarket unifies their lead and deal workflows."
                },
                {
                    title: "Seamless Browsing",
                    description: "Fast, responsive performance across desktop, tablet, and mobile devices."
                },
                {
                    title: "Scalable Foundation",
                    description: "Structured to expand easily with new AI features, onboarding flows, and case studies."
                }
            ],
            gallery: [
                "./assets/images/oneproperty-desktop.png",
                "./assets/images/oneproperty-mobile.png"
            ],
            services: ["Creative Direction", "Web Design", "Frontend Development", "UI/UX"],
            stack: ["React", "Supabase", "Cloudflare", "Google Cloud", "WebAuthn", "Lead Fusion", "Facebook Pixel", "JSON-LD"]
        },

        growingwild: {
            title: "Growing Wild",
            category: "LOCAL E-COMMERCE · UI/UX DESIGN",
            description: "A warm, user-centred website for a beloved Manhattan Beach florist with over 30 years of heritage, highlighting custom floral design, weddings, events, and same-day local delivery.",
            liveUrl: "https://growingwildmanhattanbeach.com/",
            type: "Local Business & E-Commerce Website",
            industry: "Floral Design & Local Retail",
            role: "Product Design & UI/UX",
            technology: "Shopify, Zapiet, Omnisend, Gorgias, Cloudflare",
            mainImage: "./assets/images/growingwild-desktop.png",
            about: "Growing Wild has served Manhattan Beach for over 30 years with artisan floral arrangements, succulents, wedding and venue styling, and curated gifts. The site brings that boutique charm online.",
            goal: "Make browsing custom arrangements, booking wedding/event florals, and placing same-day local orders effortless for Manhattan Beach customers.",
            challenges: [
                {
                    title: "Capturing 30+ Years of Heritage",
                    description: "Reflecting the warmth, craftsmanship, and personal touch of a longtime neighborhood flower shop."
                },
                {
                    title: "Dual Customer Journeys",
                    description: "Serving both quick same-day bouquet buyers and couples/planners inquiring about wedding and event styling."
                },
                {
                    title: "Local Delivery Clarity",
                    description: "Clearly communicating the 1 PM same-day delivery cutoff, fresh daily blooms, and phone consultation options."
                },
                {
                    title: "Visual Balance",
                    description: "Letting vibrant floral photography shine while keeping navigation simple and accessible."
                }
            ],
            solutions: [
                {
                    title: "Warm, Story-Driven Layout",
                    description: "Paired inviting photography with customer reviews and clear service pathways."
                },
                {
                    title: "Dedicated Service Pathways",
                    description: "Separated Wedding Floral Design, Party & Event Flowers, and Custom Floral Orders for quick exploration."
                },
                {
                    title: "Helpful FAQ & Direct Contact",
                    description: "Surfaced same-day delivery details, custom order options, and direct phone support clearly."
                },
                {
                    title: "Accessible Responsive Design",
                    description: "Ensured smooth browsing and easy ordering for local shoppers on mobile devices."
                }
            ],
            results: [
                {
                    title: "Authentic Local Presence",
                    description: "A welcoming digital storefront that mirrors the boutique Manhattan Beach shop."
                },
                {
                    title: "Effortless Service Discovery",
                    description: "Visitors easily navigate between everyday arrangements, custom orders, and event styling."
                },
                {
                    title: "Higher Buyer Confidence",
                    description: "Verified customer reviews and clear FAQs answer key delivery and freshness questions upfront."
                },
                {
                    title: "Mobile-Friendly Ordering",
                    description: "A clean, accessible interface that works smoothly across all screen sizes."
                }
            ],
            gallery: [
                "./assets/images/growingwild-desktop.png",
                "./assets/images/growingwild-mobile.png"
            ],
            services: ["Product Design", "UI/UX Design", "Shopify Development", "Responsive Design"],
            stack: ["Shopify", "Zapiet", "Seal Subscriptions", "Omnisend", "Gorgias", "Hotjar", "Microsoft Clarity", "Cloudflare"]
        },

        booster2: {
            title: "Booostr",
            category: "WEB DEVELOPMENT · RESPONSIVE",
            description: "A responsive, performance-focused frontend build for Booostr's connected nonprofit platform—engineered for clean layouts, fast load times, and seamless cross-device usability.",
            liveUrl: "https://booostr.co/",
            type: "Responsive Web Development",
            industry: "Nonprofit & Community SaaS",
            role: "Frontend Development",
            technology: "WordPress, Bootstrap 5, jQuery, W3 Total Cache, Cloudflare",
            mainImage: "./assets/images/booster-desktop.png",
            about: "Built to support Booostr's growing suite of nonprofit tools and national Nonprofit Index, this responsive frontend focuses on speed, layout precision, and reliable cross-browser performance.",
            goal: "Deliver a lightweight, maintainable, and responsive web experience that performs consistently across desktop, tablet, and mobile.",
            challenges: [
                {
                    title: "Content-Rich Pages",
                    description: "Presenting tool comparisons, testimonials, and index listings cleanly without slowing down page loads."
                },
                {
                    title: "Responsive Precision",
                    description: "Maintaining balanced spacing and readable typography across wide desktop monitors and compact mobile screens."
                },
                {
                    title: "Cross-Browser Consistency",
                    description: "Ensuring interactive elements and layouts render reliably across all major browsers."
                },
                {
                    title: "Long-Term Maintainability",
                    description: "Structuring HTML, CSS, and JavaScript so new tools and landing sections can be added quickly."
                }
            ],
            solutions: [
                {
                    title: "Fluid Grid Architecture",
                    description: "Implemented responsive layouts that adapt smoothly to every viewport size."
                },
                {
                    title: "Performance Optimization",
                    description: "Kept markup semantic and assets lightweight for fast initial renders and snappy scrolling."
                },
                {
                    title: "Reusable UI Patterns",
                    description: "Created consistent card, CTA, and section components for uniform styling across pages."
                },
                {
                    title: "Accessible Frontend Code",
                    description: "Followed semantic HTML and keyboard-friendly interaction patterns."
                }
            ],
            results: [
                {
                    title: "Fast Load Performance",
                    description: "Clean frontend delivery keeps visitors engaged without lag."
                },
                {
                    title: "Consistent Cross-Device UX",
                    description: "Polished layouts across desktop, tablet, and mobile viewports."
                },
                {
                    title: "Search-Ready Structure",
                    description: "Semantic markup supports strong technical SEO and accessibility."
                },
                {
                    title: "Easy Scalability",
                    description: "A modular codebase ready for ongoing platform expansion."
                }
            ],
            gallery: [
                "./assets/images/booster-desktop.png",
                "./assets/images/booster-mobile.png"
            ],
            services: ["WordPress Development", "Frontend Development", "Responsive Design", "Performance Optimization"],
            stack: ["WordPress", "Bootstrap 5", "jQuery", "W3 Total Cache", "Redis Cache", "Cloudflare", "Contact Form 7"]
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

