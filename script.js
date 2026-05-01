// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {

    // 1. Preloader
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 1000);
    });

    // 2. Sticky Header
    const header = document.getElementById('header');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
            backToTop.style.display = 'flex';
        } else {
            header.classList.remove('scrolled');
            backToTop.style.display = 'none';
        }
    });

    // 3. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.style.display = 'flex';
        setTimeout(() => {
            mobileMenu.classList.add('active');
        }, 10);
    });

    const closeMobileMenu = () => {
        mobileMenu.classList.remove('active');
        setTimeout(() => {
            mobileMenu.style.display = 'none';
        }, 300);
    };

    closeMenuBtn.addEventListener('click', closeMobileMenu);
    mobileLinks.forEach(link => link.addEventListener('click', closeMobileMenu));

    // 4. Bike Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const bikeCards = document.querySelectorAll('.bike-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            bikeCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || filter === category) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // 5. EMI Calculator
    const calcBtn = document.getElementById('calc-btn');
    const emiOutput = document.getElementById('emi-output');
    const totalInterestOutput = document.getElementById('total-interest');

    const calculateEMI = () => {
        const principal = parseFloat(document.getElementById('loan-amount').value);
        const rate = parseFloat(document.getElementById('interest-rate').value) / 12 / 100;
        const years = parseFloat(document.getElementById('tenure').value);
        const months = years * 12;

        if (principal && rate && months) {
            const emi = (principal * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1);
            const totalPayment = emi * months;
            const totalInterest = totalPayment - principal;

            emiOutput.innerText = `₹ ${Math.round(emi).toLocaleString('en-IN')}`;
            totalInterestOutput.innerText = `₹ ${Math.round(totalInterest).toLocaleString('en-IN')}`;
        }
    };

    calcBtn.addEventListener('click', calculateEMI);

    // 6. Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const fadeUpElements = document.querySelectorAll('.fade-up, .bike-card, .stat-item, .contact-info-card, .contact-form');
    fadeUpElements.forEach(el => observer.observe(el));

    // 7. Form Submissions
    const enquiryForm = document.getElementById('enquiry-form');
    const modalForm = document.getElementById('modal-form');

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        const originalText = btn.innerText;
        
        btn.innerText = 'Sending...';
        btn.disabled = true;

        setTimeout(() => {
            alert('Thank you for your enquiry! Our team will contact you shortly.');
            btn.innerText = originalText;
            btn.disabled = false;
            e.target.reset();
            if(e.target.id === 'modal-form') closeModal();
        }, 1500);
    };

    enquiryForm.addEventListener('submit', handleFormSubmit);
    modalForm.addEventListener('submit', handleFormSubmit);

    // 8. Back to Top
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

});

// Global functions for modal (accessible via onclick in HTML)
const openModal = () => {
    const modal = document.getElementById('testRideModal');
    modal.style.display = 'flex';
};

const closeModal = () => {
    const modal = document.getElementById('testRideModal');
    modal.style.display = 'none';
};

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('testRideModal');
    if (event.target == modal) {
        closeModal();
    }
}
