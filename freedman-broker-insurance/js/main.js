document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle icon between hamburger and close
            if (navLinks.classList.contains('active')) {
                mobileMenuBtn.innerHTML = '&#10005;'; // Close icon
            } else {
                mobileMenuBtn.innerHTML = '&#9776;'; // Hamburger icon
            }
        });
    }

    // --- Sticky Header Shadow on Scroll ---
    const header = document.querySelector('header');

    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 10) {
                header.style.boxShadow = '0 4px 10px rgba(0, 3, 20, 0.1)';
            } else {
                header.style.boxShadow = '0 4px 6px rgba(0, 3, 20, 0.05)';
            }
        });
    }

    // --- Basic Form Validation ---
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;
            const requiredInputs = form.querySelectorAll('[required]');

            requiredInputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'red';

                    // Remove red border on input
                    input.addEventListener('input', function() {
                        this.style.borderColor = '';
                    }, { once: true });
                }
            });

            if (isValid) {
                // In a real application, submit the form via AJAX here
                const btn = form.querySelector('button[type="submit"]');
                const originalText = btn.textContent;

                btn.textContent = 'Sending...';
                btn.disabled = true;

                setTimeout(() => {
                    form.reset();
                    btn.textContent = 'Message Sent Successfully!';
                    btn.style.backgroundColor = '#28a745';
                    btn.style.borderColor = '#28a745';

                    setTimeout(() => {
                        btn.textContent = originalText;
                        btn.disabled = false;
                        btn.style.backgroundColor = '';
                        btn.style.borderColor = '';
                    }, 3000);
                }, 1500);
            }
        });
    });
});
