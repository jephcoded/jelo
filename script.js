// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Fullscreen Menu Toggle
    const menuBtn = document.getElementById('menuBtn');
    const closeBtn = document.getElementById('closeBtn');
    const fullscreenMenu = document.getElementById('fullscreenMenu');

    if (menuBtn && fullscreenMenu && closeBtn) {
        menuBtn.addEventListener('click', () => {
            console.log('Menu button clicked');
            fullscreenMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        closeBtn.addEventListener('click', () => {
            console.log('Close button clicked');
            fullscreenMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    } else {
        console.log('Menu elements not found:', { menuBtn, closeBtn, fullscreenMenu });
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close fullscreen menu if open
                if (fullscreenMenu && fullscreenMenu.classList.contains('active')) {
                    fullscreenMenu.classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        });
    });

    // Modal elements
    const appModal = document.getElementById('appModal');
    const modalClose = document.getElementById('modalClose');
    const floatingAppBtn = document.getElementById('floatingAppBtn');
    const navAppBtn = document.getElementById('navAppBtn');
    const menuAppBtn = document.getElementById('menuAppBtn');
    const heroDownloadBtn = document.querySelector('.btn-hero-download');

    // Open App Modal
    function openAppModal() {
        if (appModal) {
            appModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    // Close App Modal
    function closeAppModal() {
        if (appModal) {
            appModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    // Attach modal open events
    if (floatingAppBtn) {
        floatingAppBtn.addEventListener('click', openAppModal);
    }

    if (navAppBtn) {
        navAppBtn.addEventListener('click', openAppModal);
    }

    if (menuAppBtn) {
        menuAppBtn.addEventListener('click', () => {
            openAppModal();
            if (fullscreenMenu) {
                fullscreenMenu.classList.remove('active');
            }
            document.body.style.overflow = 'hidden';
        });
    }

    if (heroDownloadBtn) {
        heroDownloadBtn.addEventListener('click', openAppModal);
    }

    // Modal Close Button
    if (modalClose) {
        modalClose.addEventListener('click', closeAppModal);
    }

    // Click outside modal to close
    if (appModal) {
        appModal.addEventListener('click', (e) => {
            if (e.target === appModal || e.target.classList.contains('app-modal-overlay')) {
                closeAppModal();
            }
        });
    }

    // ESC key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && appModal && appModal.classList.contains('active')) {
            closeAppModal();
        }
    });

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (navbar) {
            if (currentScroll <= 0) {
                navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.15)';
            }
        }

        lastScroll = currentScroll;
    });

    // Floating Buttons - Show on Scroll
    const whatsappBtn = document.getElementById('whatsappBtn');
    let hasScrolled = false;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 400 && !hasScrolled) {
            if (floatingAppBtn) floatingAppBtn.classList.add('show');
            if (whatsappBtn) whatsappBtn.classList.add('show');
            hasScrolled = true;
        } else if (window.pageYOffset <= 400 && hasScrolled) {
            if (floatingAppBtn) floatingAppBtn.classList.remove('show');
            if (whatsappBtn) whatsappBtn.classList.remove('show');
            hasScrolled = false;
        }
    });

    // Intersection Observer for Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Animate elements on scroll
    document.querySelectorAll('.service-card, .step, .feature-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });

    console.log('Jeloga - Your Journey...OUR DRIVE 🚗');

    // Service Information Data
    const serviceInfo = {
        rideshare: {
            title: 'RideShare',
            description: 'Save money while traveling with Jeloga RideShare. Share your ride with others going in the same direction.',
            howItWorks: [
                'Open the Jeloga app and select RideShare',
                'Enter your pickup and destination locations',
                'Get matched with other riders heading the same way',
                'Split the fare and enjoy an affordable ride',
                'Rate your experience after the trip'
            ],
            features: ['Save up to 50% on fares', 'Meet new people', 'Eco-friendly travel', 'Safe and verified riders']
        },
        delivery: {
            title: 'Delivery',
            description: 'Send packages, documents, or food across town quickly and reliably with Jeloga Delivery.',
            howItWorks: [
                'Select Delivery in the app',
                'Enter pickup and dropoff locations',
                'Take a photo of your package',
                'Track your delivery in real-time',
                'Confirm successful delivery'
            ],
            features: ['Same-day delivery', 'Real-time tracking', 'Insured packages', 'Affordable rates']
        },
        decorator: {
            title: 'Decorator',
            description: 'Professional decoration services for events, homes, and offices. Transform any space beautifully.',
            howItWorks: [
                'Select Decorator service in the app',
                'Describe your decoration needs',
                'Get matched with a professional decorator',
                'Discuss design and confirm booking',
                'Decorator arrives at scheduled time'
            ],
            features: ['Event decoration', 'Home styling', 'Office makeovers', 'Affordable packages']
        },
        appliance: {
            title: 'Appliance Repair',
            description: 'Expert appliance repair for all your home appliances. Fast, reliable, and affordable service.',
            howItWorks: [
                'Select Appliance Repair in the app',
                'Describe the appliance issue',
                'Get matched with a certified technician',
                'Technician arrives with tools',
                'Pay after successful repair'
            ],
            features: ['Same-day service', 'Certified technicians', 'Warranty on repairs', 'All brands supported']
        },
        computer: {
            title: 'Computer & Laptop Repair',
            description: 'Professional computer and laptop repair services. We fix hardware and software issues quickly.',
            howItWorks: [
                'Book Computer Repair in the app',
                'Describe your tech problem',
                'Get matched with IT expert',
                'Technician diagnoses and repairs',
                'Data backup and security included'
            ],
            features: ['Hardware repairs', 'Software troubleshooting', 'Virus removal', 'Data recovery']
        },
        tv: {
            title: 'TV Technician',
            description: 'Professional TV installation, mounting, and repair services for all TV brands and sizes.',
            howItWorks: [
                'Select TV Technician in the app',
                'Specify TV brand and issue',
                'Get matched with TV specialist',
                'Technician brings necessary equipment',
                'Quality service guaranteed'
            ],
            features: ['Wall mounting', 'Repair all brands', 'Cable management', 'Home theater setup']
        },
        gas: {
            title: 'Gas Technician',
            description: 'Safe and certified gas appliance installation and repair. Your safety is our priority.',
            howItWorks: [
                'Book Gas Technician service',
                'Describe gas appliance issue',
                'Certified gas expert assigned',
                'Safety inspection included',
                'Professional installation or repair'
            ],
            features: ['Licensed professionals', 'Safety certified', 'All gas appliances', 'Emergency service']
        },
        cleaning: {
            title: 'Cleaning Services',
            description: 'Professional cleaning services for homes, offices, and commercial spaces. Spotless results guaranteed.',
            howItWorks: [
                'Select Cleaning Service in the app',
                'Choose cleaning package',
                'Schedule your preferred time',
                'Professional cleaners arrive',
                'Enjoy your clean space'
            ],
            features: ['Deep cleaning', 'Eco-friendly products', 'Flexible scheduling', 'Trained professionals']
        },
        tiler: {
            title: 'Tiler',
            description: 'Expert tiling services for floors, walls, bathrooms, and kitchens. Quality workmanship guaranteed.',
            howItWorks: [
                'Book Tiler service in the app',
                'Describe your tiling project',
                'Get matched with expert tiler',
                'Discuss materials and design',
                'Professional installation begins'
            ],
            features: ['Floor tiling', 'Wall tiling', 'Bathroom renovation', 'Kitchen backsplash']
        },
        construction: {
            title: 'Construction',
            description: 'Professional construction and renovation services for residential and commercial projects.',
            howItWorks: [
                'Select Construction service',
                'Describe your project scope',
                'Get matched with contractors',
                'Receive quote and timeline',
                'Construction work begins'
            ],
            features: ['New construction', 'Renovations', 'Extensions', 'Commercial projects']
        },
        removals: {
            title: 'Removals',
            description: 'Professional moving and removals service. Safe, efficient, and stress-free relocations.',
            howItWorks: [
                'Book Removals in the app',
                'List items to be moved',
                'Get matched with moving team',
                'Pack and load assistance',
                'Deliver to new location'
            ],
            features: ['Home relocations', 'Office moving', 'Packing service', 'Insured moves']
        },
        gardening: {
            title: 'Gardening',
            description: 'Professional gardening and landscaping services. Keep your outdoor space beautiful year-round.',
            howItWorks: [
                'Select Gardening service',
                'Describe garden maintenance needs',
                'Get matched with gardener',
                'Schedule regular or one-time service',
                'Enjoy your beautiful garden'
            ],
            features: ['Lawn maintenance', 'Landscaping', 'Tree trimming', 'Garden design']
        },
        carrepair: {
            title: 'Car Repair',
            description: 'Professional car repair and maintenance services. Keep your vehicle running smoothly.',
            howItWorks: [
                'Book Car Repair in the app',
                'Describe vehicle issue',
                'Get matched with mechanic',
                'Mechanic arrives with tools',
                'Professional repair on-site'
            ],
            features: ['Mobile mechanics', 'All car brands', 'Fair pricing', 'Quality parts']
        },
        locksmith: {
            title: 'Lock Smith',
            description: 'Professional locksmith services available 24/7. Emergency lockout assistance and security solutions.',
            howItWorks: [
                'Select Lock Smith service',
                'Describe your lock issue',
                'Get matched with locksmith',
                'Fast emergency response',
                'Professional lock service'
            ],
            features: ['24/7 emergency service', 'Lock installation', 'Key duplication', 'Security upgrades']
        },
        handyman: {
            title: 'Handyman Services',
            description: 'Select handyman service of your choice and download the app to enjoy our services. We provide professional handyman services to make your life easier.',
            features: [
                'Professional and verified service providers',
                'Wide range of home and office services',
                'Flexible scheduling',
                'Transparent pricing',
                'Quality guaranteed work',
                'Quick response time'
            ],
            howItWorks: [
                'Download the Jeloga app',
                'Browse available handyman services',
                'Select your desired service',
                'Choose a convenient time',
                'Get matched with a professional',
                'Enjoy quality service'
            ]
        }
    };

    // Service Modal Functionality
    const serviceModal = document.getElementById('serviceModal');
    const closeServiceModal = document.getElementById('closeServiceModal');
    const serviceModalBody = document.getElementById('serviceModalBody');
    const serviceCards = document.querySelectorAll('.service-card');

    // Add click event to all service cards
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            const serviceName = this.getAttribute('data-service');
            if (serviceName && serviceInfo[serviceName]) {
                showServiceModal(serviceName);
            }
        });
    });

    function showServiceModal(serviceName) {
        const info = serviceInfo[serviceName];
        if (!info) return;

        let howItWorksHTML = '';
        if (info.howItWorks) {
            howItWorksHTML = `
                <h3>How It Works</h3>
                <ul>
                    ${info.howItWorks.map(step => `<li>${step}</li>`).join('')}
                </ul>
            `;
        }

        let featuresHTML = '';
        if (info.features) {
            featuresHTML = `
                <h3>Features</h3>
                <ul>
                    ${info.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            `;
        }

        serviceModalBody.innerHTML = `
            <h2>${info.title}</h2>
            <p>${info.description}</p>
            ${howItWorksHTML}
            ${featuresHTML}
        `;

        serviceModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function hideServiceModal() {
        serviceModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // Close service modal
    if (closeServiceModal) {
        closeServiceModal.addEventListener('click', hideServiceModal);
    }

    // Click outside to close
    if (serviceModal) {
        serviceModal.addEventListener('click', (e) => {
            if (e.target === serviceModal || e.target.classList.contains('service-modal-overlay')) {
                hideServiceModal();
            }
        });
    }

    // ESC key to close service modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && serviceModal && serviceModal.classList.contains('active')) {
            hideServiceModal();
        }
    });
});
