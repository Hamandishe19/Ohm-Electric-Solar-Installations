// Main JavaScript for all pages
document.addEventListener('DOMContentLoaded', function() {
    // Initialize FAQ functionality if on contact page
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');
            
            question.addEventListener('click', function() {
                // Close other open FAQ items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.querySelector('.faq-answer').classList.remove('active');
                        otherItem.querySelector('.faq-question i').classList.remove('fa-chevron-up');
                        otherItem.querySelector('.faq-question i').classList.add('fa-chevron-down');
                    }
                });
                
                // Toggle current FAQ item
                answer.classList.toggle('active');
                const icon = question.querySelector('i');
                if (answer.classList.contains('active')) {
                    icon.classList.remove('fa-chevron-down');
                    icon.classList.add('fa-chevron-up');
                } else {
                    icon.classList.remove('fa-chevron-up');
                    icon.classList.add('fa-chevron-down');
                }
            });
        });
    }
    
    // Add WhatsApp message functionality
    const whatsappBtn = document.querySelector('.btn-whatsapp');
    if (whatsappBtn && !whatsappBtn.getAttribute('href').includes('text=')) {
        // If WhatsApp button doesn't have a pre-filled message, add one
        const defaultMessage = "Hi, I'm interested in your electrical services. Can you provide more information?";
        const phoneNumber = "+263773688790"; // Replace with actual number
        whatsappBtn.setAttribute('href', `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`);
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Only process if it's an on-page anchor (not a different page)
            if (targetId.startsWith('#') && targetId.length > 1) {
                e.preventDefault();
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});