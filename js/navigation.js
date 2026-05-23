// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const mainNav = document.getElementById('main-nav');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            if (mainNav.classList.contains('mobile-nav')) {
                mainNav.classList.remove('mobile-nav');
                this.innerHTML = '<i class="fas fa-bars"></i>';
            } else {
                mainNav.classList.add('mobile-nav');
                this.innerHTML = '<i class="fas fa-times"></i>';
            }
        });
    }
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.getElementById('header');
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('#main-nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (mainNav.classList.contains('mobile-nav')) {
                mainNav.classList.remove('mobile-nav');
                if (mobileToggle) {
                    mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
                }
            }
        });
    });
});