document.addEventListener('DOMContentLoaded', () => {

    // 1. Smooth Scrolling for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                // Adjust scroll position for sticky header
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Auto-select Service Logic from Cards
    const serviceButtons = document.querySelectorAll('.select-service-btn');
    const serviceDropdown = document.getElementById('serviceType');

    serviceButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const selectedService = e.target.getAttribute('data-service');

            // Set dropdown value
            if (serviceDropdown) {
                serviceDropdown.value = selectedService;
            }

            // Scroll to booking section smoothly
            const bookingSection = document.getElementById('booking');
            if (bookingSection) {
                const headerOffset = 80;
                const elementPosition = bookingSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Dynamic Date and Time Logic
    const dateInput = document.getElementById('prefDate');
    const timeDropdown = document.getElementById('prefTime');

    if (dateInput && timeDropdown) {
        // Set minimum date to today
        const today = new Date();
        const dd = String(today.getDate()).padStart(2, '0');
        const mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
        const yyyy = today.getFullYear();
        const todayString = yyyy + '-' + mm + '-' + dd;
        dateInput.setAttribute('min', todayString);

        // Standard time slots (10 AM to 6 PM)
        const allSlots = [
            "10:00 AM - 12:00 PM",
            "12:00 PM - 02:00 PM",
            "02:00 PM - 04:00 PM",
            "04:00 PM - 06:00 PM"
        ];

        // Slot cutoff hours (24h format)
        // If current hour > cutoff, slot is disabled for TODAY
        const slotCutoffs = [10, 12, 14, 16];

        dateInput.addEventListener('change', (e) => {
            const selectedDate = e.target.value;
            timeDropdown.innerHTML = '<option value="" disabled selected>Select a time slot...</option>';

            if (!selectedDate) return;

            const isToday = selectedDate === todayString;
            const currentHour = new Date().getHours();

            let availableSlotsCount = 0;

            allSlots.forEach((slot, index) => {
                const option = document.createElement('option');
                option.value = slot;
                option.textContent = slot;

                if (isToday && currentHour >= slotCutoffs[index]) {
                    // Disable past slots for today
                    option.disabled = true;
                    option.textContent += " (Unavailable)";
                } else {
                    availableSlotsCount++;
                }
                timeDropdown.appendChild(option);
            });

            if (isToday && availableSlotsCount === 0) {
                const option = document.createElement('option');
                option.disabled = true;
                option.textContent = "No slots left for today";
                timeDropdown.appendChild(option);
            }
        });
    }

    // 4. Handle Form Submission Mockup
    const bookingForm = document.getElementById('service-booking-form');
    const successMsg = document.getElementById('form-success-msg');

    // Coupon Code Validation
    const VALID_COUPONS = ['NEATFIX10', 'WELCOME10', 'FIRST10'];
    const couponInput = document.getElementById('couponCode');
    const couponBadge = document.getElementById('coupon-badge');
    let couponApplied = false;

    if (couponInput) {
        couponInput.addEventListener('input', () => {
            const code = couponInput.value.trim().toUpperCase();
            if (VALID_COUPONS.includes(code)) {
                couponBadge.style.display = 'inline';
                couponInput.style.borderColor = '#059669';
                couponApplied = true;
            } else {
                couponBadge.style.display = 'none';
                couponInput.style.borderColor = '';
                couponApplied = false;
            }
        });
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Show Success UI with coupon note
            const discountNote = couponApplied ? ' Your 10% discount has been applied.' : '';
            successMsg.innerHTML = `<i class="fa-solid fa-check-circle"></i> Booking Confirmed! We will contact you shortly.${discountNote}`;
            successMsg.classList.remove('hidden');
            bookingForm.reset();
            couponBadge.style.display = 'none';
            couponInput.style.borderColor = '';
            couponApplied = false;

            // Reset dropdowns
            timeDropdown.innerHTML = '<option value="" disabled selected>Select date first...</option>';

            // Hide message after 5 seconds
            setTimeout(() => {
                successMsg.classList.add('hidden');
            }, 5000);
        });
    }


    // 5. Generate Reviews Dynamically
    const reviewTrack1 = document.getElementById('review-track-1');
    const reviewTrack2 = document.getElementById('review-track-2');

    // Dataset of 12 realistic Indian reviews using localized generated images
    const reviewsData = [
        { name: "Rahul Sharma", handle: "@rahulsharma", review: "Using NeatFix has transformed how we handle appliance breakdowns. The speed and quality are unprecedented.", stars: 5, img: "indian_face_1.png" },
        { name: "Priya Patel", handle: "@priyapatel", review: "The booking process is flawless. The mechanic arrived within an hour and fixed our Fridge immediately.", stars: 5, img: "indian_face_2.png" },
        { name: "Amit Kumar", handle: "@amitkumar", review: "Finally, a repair service that actually understands customer value! Highly recommend.", stars: 4, img: "indian_face_3.png" },
        { name: "Neha Gupta", handle: "@nehagupta", review: "Very professional. Identified the AC gas leak in 5 minutes and resolved it same day.", stars: 5, img: "indian_face_4.png" },
        { name: "Sanjay Rao", handle: "@sanjayrao", review: "Reasonable pricing and a 90-day warranty giving us total peace of mind.", stars: 5, img: "indian_face_1.png" },
        { name: "Anjali Desai", handle: "@anjalidesai", review: "Our washing machine stopped spinning and NeatFix had it running perfectly by the evening.", stars: 4, img: "indian_face_2.png" },
        { name: "Vikram Singh", handle: "@vikramsingh", review: "Exceptional service. The technician was polite and cleaned up completely after the repair.", stars: 5, img: "indian_face_3.png" },
        { name: "Kavita Reddy", handle: "@kavitareddy", review: "I've tried many local mechanics but NeatFix is by far the most reliable.", stars: 5, img: "indian_face_4.png" },
        { name: "Arjun Nair", handle: "@arjunnair", review: "The water purifier was leaking. Fixed it quickly and even gave tips on maintenance.", stars: 5, img: "indian_face_1.png" },
        { name: "Meera Menon", handle: "@meeramenon", review: "Microwave button panel was dead. Replaced the board at a fraction of the cost of a new one.", stars: 4, img: "indian_face_2.png" },
        { name: "Karthik Iyer", handle: "@karthikiyer", review: "Customer support is incredibly fast. They tracked the technician to my door.", stars: 5, img: "indian_face_3.png" },
        { name: "Sneha Joshi", handle: "@snehajoshi", review: "Best appliance service in Bengaluru without a doubt.", stars: 5, img: "indian_face_4.png" }
    ];

    if (reviewTrack1 && reviewTrack2) {
        // Function to create review HTML
        const createReviewCard = (data) => {
            const starHTML = Array.from({ length: 5 }, (_, i) =>
                `<i class="${i < data.stars ? 'fa-solid' : 'fa-regular'} fa-star" style="color: #F59E0B; font-size: 0.42rem;"></i>`
            ).join('');

            return `
                <div class="testimonial-card">
                    <div class="testimonial-header-split">
                        <div class="testimonial-author-row">
                            <div class="testimonial-avatar">
                                <img src="${data.img}" alt="${data.name}">
                            </div>
                            <div class="testimonial-author-info" style="display: flex; flex-direction: column; justify-content: space-between; height: 3rem;">
                                <div>
                                    <h3 class="testimonial-name" style="color: var(--brand-blue); font-weight: 700; margin: 0; margin-top: 2.5px; line-height: 1.1; font-size: 1.05rem;">${data.name}</h3>
                                    <p class="testimonial-handle" style="color: rgba(47, 111, 237, 0.6); margin: 0; font-size: 0.75rem; line-height: 1.2;">${data.handle}</p>
                                </div>
                                <div class="testimonial-stars" style="margin: 0; line-height: 1; margin-bottom: 2.5px;">${starHTML}</div>
                            </div>
                        </div>
                    </div>
                    <div class="testimonial-body-split">
                        <p class="testimonial-text" style="color: #1f2937; font-weight: 500; margin: 0;">"${data.review}"</p>
                    </div>
                </div>
            `;
        };

        // Inject original set
        let reviewHTML = '';
        reviewsData.forEach(review => {
            reviewHTML += createReviewCard(review);
        });

        // Inject into parallel tracks for perfect CSS repeating
        reviewTrack1.innerHTML = reviewHTML;
        reviewTrack2.innerHTML = reviewHTML;
    }

    // 6. Generate Brands Dynamically
    const brandTrack1 = document.getElementById('brands-track-1');
    const brandTrack2 = document.getElementById('brands-track-2');

    const brandsData = [
        { name: "LG", url: "lg.png" },
        { name: "Samsung", url: "samsung.png" },
        { name: "Whirlpool", url: "whirlpool.png" },
        { name: "Bosch", url: "bosch.png" },
        { name: "IFB", url: "ifb.png" },
        { name: "Godrej", url: "godrej.png" },
        { name: "Haier", url: "haier.png" },
        { name: "Panasonic", url: "panasonic.png" },
        { name: "Voltas", url: "voltas.png" },
        { name: "Blue Star", url: "blue_star.png" },
        { name: "Kent", url: "kent.png" },
        { name: "Aquaguard", url: "aquaguard.png" },
        { name: "Daikin", url: "daikin.png" },
        { name: "Hitachi", url: "hitachi.jpg" },
        { name: "Sharp", url: "sharp.png" },
        { name: "Siemens", url: "siemens.png" },
        { name: "Carrier", url: "carrier.png" },
        { name: "Lloyd", url: "lloyd.png" }
    ];

    if (brandTrack1 && brandTrack2) {
        // Split array into two halves for the two rows
        const half = Math.ceil(brandsData.length / 2);
        const row1Brands = brandsData.slice(0, half);
        const row2Brands = brandsData.slice(half);

        const createBrandElements = (brandsArr) => {
            return brandsArr.map(brand => {
                // Use width percentage to control each logo's footprint cleanly
                // (transform:scale was causing visual overflow outside card bounds)
                const widthMap = {
                    'LG': 'style="transform: scale(0.9);"',
                    'Samsung': 'style="transform: scale(1.0);"',
                    'Haier': 'style="transform: scale(0.9);"',
                    'Panasonic': 'style="transform: scale(1.4);"',
                    'Voltas': 'style="transform: scale(1.0);"',
                    'Bosch': 'style="transform: scale(1.1);"',
                    'Whirlpool': 'style="transform: scale(1.4);"',
                    'Blue Star': 'style="transform: scale(1.1);"',
                    'IFB': 'style="transform: scale(1.1);"',
                    'Kent': 'style="transform: scale(1.2);"',
                    'Aquaguard': 'style="transform: scale(1.3);"',
                    'Daikin': 'style="transform: scale(1.1);"',
                    'Hitachi': 'style="transform: scale(1.0);"',
                    'Sharp': 'style="transform: scale(0.65);"',
                    'Godrej': 'style="transform: scale(0.85);"',
                    'Carrier': 'style="transform: scale(0.7);"',
                    'Lloyd': 'style="transform: scale(0.75);"',
                    'Siemens': 'style="transform: scale(0.85);"',
                };
                const extraImgStyle = widthMap[brand.name] || 'style="transform: scale(1.0);"';

                let brandNameHTML = `<span class="brand-card-name">${brand.name}</span>`;

                return `
                <div class="brand-card">
                    <div class="brand-logo-container">
                        <img src="${brand.url}" ${extraImgStyle} alt="${brand.name} logo" class="brand-logo-img">
                    </div>
                    ${brandNameHTML}
                </div>
                `;
            }).join('');
        };

        const row1HTML = createBrandElements(row1Brands);
        const row2HTML = createBrandElements(row2Brands);

        brandTrack1.innerHTML = row1HTML + row1HTML;
        brandTrack2.innerHTML = row2HTML + row2HTML;
    }

    // 7. Scroll Animations (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of element is visible
    };

    const fadeInObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Optional: only animate once
            }
        });
    }, observerOptions);

    // Grab specific elements to animate
    const sectionsToAnimate = document.querySelectorAll('.service-card, .booking-form-wrapper, .fade-in-section');

    sectionsToAnimate.forEach(section => {
        // Only add base class if it wasn't added in HTML
        if (!section.classList.contains('fade-in-section')) {
            section.classList.add('fade-in-section');
        }
        fadeInObserver.observe(section);
    });

    // Glowing Hover Effect for Services (Vanilla logic)
    const glowingCards = document.querySelectorAll('.service-card.glowing-wrapper');
    const inactiveZone = 0.7;
    const proximity = 64;

    document.body.addEventListener('pointermove', (e) => {
        glowingCards.forEach(card => {
            const glow = card.querySelector('.glowing-effect');
            if (!glow) return;

            const rect = card.getBoundingClientRect();
            const mouseX = e.clientX;
            const mouseY = e.clientY;

            const left = rect.left;
            const top = rect.top;
            const width = rect.width;
            const height = rect.height;

            const center = [left + width * 0.5, top + height * 0.5];
            const distanceFromCenter = Math.hypot(mouseX - center[0], mouseY - center[1]);
            const inactiveRadius = 0.5 * Math.min(width, height) * inactiveZone;

            if (distanceFromCenter < inactiveRadius) {
                glow.style.setProperty('--active', 0);
                return;
            }

            const isActive = mouseX > left - proximity && mouseX < left + width + proximity &&
                mouseY > top - proximity && mouseY < top + height + proximity;

            glow.style.setProperty('--active', isActive ? 1 : 0);

            if (!isActive) return;

            const currentAngle = parseFloat(glow.style.getPropertyValue('--start')) || 0;
            let targetAngle = (180 * Math.atan2(mouseY - center[1], mouseX - center[0])) / Math.PI + 90;
            const angleDiff = ((targetAngle - currentAngle + 180) % 360) - 180;
            const newAngle = currentAngle + angleDiff;

            glow.style.setProperty('--start', newAngle);
        });
    });
});
/* =========================================
   APPLE-STYLE NAVBAR MAGIC PILL SLIDER
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.desktop-nav .nav-item');
    const indicator = document.querySelector('.nav-active-indicator');
    const navContainer = document.querySelector('.desktop-nav');

    if (!indicator || !navContainer || navItems.length === 0) return;

    // Function to reposition the white pill exactly behind the currently active link
    function updateIndicator(activeElement) {
        if (!activeElement) return;

        // Measure exact DOM boundaries
        const navRect = navContainer.getBoundingClientRect();
        const itemRect = activeElement.getBoundingClientRect();

        // Compute offset natively regardless of current flex gaps
        const leftOffset = itemRect.left - navRect.left;

        // Slide the indicator morphologically
        indicator.style.width = `${itemRect.width}px`;
        indicator.style.left = `${leftOffset}px`;
    }

    // 1. Click Interaction
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Remove active from all
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add to newly clicked
            item.classList.add('active');
            // Animate indicator structure natively
            updateIndicator(item);
        });
    });

    // 2. Initial Setup
    const initialActive = document.querySelector('.desktop-nav .nav-item.active') || navItems[0];
    // Slightly delay initial paint so font widths are computed correctly by browser
    setTimeout(() => updateIndicator(initialActive), 100);

    // 3. Keep updating smoothly if the browser viewport changes geometry
    window.addEventListener('resize', () => {
        const currentActive = document.querySelector('.desktop-nav .nav-item.active');
        if (currentActive) updateIndicator(currentActive);
    });

    // 4. Hook into smooth scrolling intersection observer
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // The 1/3 viewport trigger ratio
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        // Only update the active pill if the newly scrolled section is actually in our navbar
        // This prevents the pill from stripping the active class and grey-ing out when over the Booking form or Footer
        const targetLink = Array.from(navItems).find(item => {
            const dest = item.getAttribute('href');
            return dest === `#${currentSectionId}` || (currentSectionId === 'brands' && dest === '#hero');
        });

        if (targetLink) {
            navItems.forEach(item => item.classList.remove('active'));
            targetLink.classList.add('active');
            updateIndicator(targetLink);
        }

        // Edge fallback - if scrolled to top
        if (window.scrollY < 200) {
            navItems.forEach(i => i.classList.remove('active'));
            const home = document.querySelector('.desktop-nav .nav-item[href="#hero"]');
            if (home) {
                home.classList.add('active');
                updateIndicator(home);
            }
        }
    });
});
// --- Horizontal Radial Scale-Focus Slider ---
document.addEventListener('DOMContentLoaded', () => {
    if (typeof gsap === 'undefined' || !document.querySelector('.hero-radial-slider')) return;

    // Register CustomEase if available, else standard fallback
    let easeOutCurve = "power3.inOut";
    if (typeof CustomEase !== 'undefined') {
        gsap.registerPlugin(CustomEase);
        CustomEase.create("antiGravity", "0.4, 0, 0.2, 1");
        easeOutCurve = "antiGravity";
    }

    const items = gsap.utils.toArray('.slider-item');
    if (items.length === 0) return;

    // Define the 5 positions for orbit:
    // Left Far, Left Mid, Center (Hero), Right Mid, Right Far
    const getPositions = () => {
        const isMobile = window.innerWidth <= 768;
        // Orbits widened to accommodate the massive center image
        const spreadMid = isMobile ? 180 : 250;
        const spreadFar = isMobile ? 320 : 400;

        // Deeply dropping the side images to form a tangential orbit underneath the center
        const yDropMid = isMobile ? 220 : 200;
        const yDropFar = isMobile ? 360 : 350;

        // Reducing scale so the central visual mass fits cleanly inside its CSS container block
        const scaleCenter = isMobile ? 3.5 : 3.0; // Desktop reduced from 3.8 to 3.0
        // User requested side images to be "even way smaller" 
        const scaleSide = isMobile ? 0.25 : 0.25;

        // Applying -50 to all X and Y metrics because items are natively anchored at left:50% top:50% in CSS
        // Added grayscale and blur filters per user request
        return [
            // 0: Left Hidden (Fades in without moving)
            { xPercent: -spreadMid - 50, yPercent: yDropMid - 50, scale: scaleSide, opacity: 0, zIndex: 1, filter: "blur(20px) grayscale(100%)" },
            // 1: Left Orbit
            { xPercent: -spreadMid - 50, yPercent: yDropMid - 50, scale: scaleSide, opacity: 0.8, zIndex: 2, filter: "blur(12px) grayscale(100%)" },
            // 2: Center (Hero) + glow
            { xPercent: -50, yPercent: -50, scale: scaleCenter, opacity: 1, zIndex: 5, filter: "blur(0px) grayscale(0%)", boxShadow: "0 0 50px rgba(47, 111, 237, 0.5)" },
            // 3: Right Orbit
            { xPercent: spreadMid - 50, yPercent: yDropMid - 50, scale: scaleSide, opacity: 0.8, zIndex: 2, filter: "blur(12px) grayscale(100%)" },
            // 4: Right Hidden (Fades out without moving)
            { xPercent: spreadMid - 50, yPercent: yDropMid - 50, scale: scaleSide, opacity: 0, zIndex: 1, filter: "blur(20px) grayscale(100%)" }
        ];
    };

    let currentIndexes = [0, 1, 2, 3, 4]; // Maps DOM element to position index

    // Initialize layout immediately
    let positions = getPositions();
    items.forEach((item, i) => {
        const pos = positions[currentIndexes[i]];
        gsap.set(item, {
            xPercent: pos.xPercent,
            yPercent: pos.yPercent,
            scale: pos.scale,
            opacity: pos.opacity,
            zIndex: pos.zIndex,
            filter: pos.filter,
            boxShadow: pos.boxShadow || "none"
        });
    });

    function cycleSlider() {
        // Shift values right: the one at pos 4 loops around to pos 0
        currentIndexes = currentIndexes.map(idx => (idx + 1) % 5);
        positions = getPositions(); // Recalculate based on current screen size

        items.forEach((item, i) => {
            const pos = positions[currentIndexes[i]];
            // Execute the anti-gravity fluid curve specified by user
            gsap.to(item, {
                xPercent: pos.xPercent,
                yPercent: pos.yPercent,
                scale: pos.scale,
                opacity: pos.opacity,
                zIndex: pos.zIndex,
                boxShadow: pos.boxShadow || "none",
                filter: pos.filter,
                duration: 1.4,
                ease: easeOutCurve
            });
        });
    }

    // Auto-play the orbit every 5 seconds
    setInterval(cycleSlider, 5000);
});

// Initialize Flatpickr for elegant Date selection
document.addEventListener('DOMContentLoaded', () => {
    if (typeof flatpickr !== 'undefined') {
        flatpickr("#prefDate", {
            minDate: "today",
            dateFormat: "Y-m-d",
            disableMobile: "true"
        });
    }
});

// Preloader Logic
document.addEventListener("DOMContentLoaded", () => {
    const loader = document.getElementById("loader");
    if (loader) {
        // Add initial preloader active state
        document.body.classList.add('preloader-active');

        // Wait for the exact 2.0s CSS animation to finish
        setTimeout(() => {
            // Trigger preloader fade out and content reveal
            loader.style.opacity = '0';
            document.body.classList.remove('preloader-active');

            // Wait for preloader fade out to complete before hiding it entirely
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500); // Wait 0.5s for opacity transition
        }, 2000);
    }
});

// Trust Stats Rapid Counting Animation
document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll('.counter');
    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const format = counter.getAttribute('data-format') === 'true';
            const duration = 1200; // Fast: 1.2s count
            const increment = target / (duration / 16);

            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = format ? Math.ceil(current).toLocaleString() : Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = format ? target.toLocaleString() : target;
                }
            };
            updateCounter();
        });
    };

    // Animate the counters immediately when the section scrolls into view
    const statsSection = document.querySelector('.trust-stats-row');
    if (statsSection && counters.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animateCounters();
                observer.disconnect();
            }
        }, { threshold: 0.2 }); // Trigger early to ensure fast display
        observer.observe(statsSection);
    }
});
