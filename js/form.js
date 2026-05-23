// Contact Form Handling with PHP Backend
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        // Update this to your PHP script URL
        const PHP_ENDPOINT = 'contact-form.php';
        
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                service: document.getElementById('service').value,
                message: document.getElementById('message').value
            };
            
            // Simple validation
            if (!formData.name || !formData.email || !formData.message) {
                showError('Please fill in all required fields.');
                return;
            }
            
            // Validate email format
            if (!isValidEmail(formData.email)) {
                showError('Please enter a valid email address.');
                return;
            }
            
            // Show loading state
            const submitBtn = document.getElementById('submitBtn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            try {
                // Send to PHP backend
                const response = await fetch(PHP_ENDPOINT, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formData)
                });
                
                const data = await response.json();
                
                if (response.ok && data.success) {
                    // Show success message
                    showSuccess();
                    
                    // Reset form
                    contactForm.reset();
                } else {
                    showError(data.error || 'Submission failed. Please try again later.');
                }
            } catch (error) {
                console.error('Error submitting form:', error);
                showError('Network error. Please check your connection and try again.');
            } finally {
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
        
        // Helper functions (same as before)
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }
        
        function showSuccess() {
            const successMessage = document.getElementById('successMessage');
            const errorMessage = document.getElementById('errorMessage');
            
            successMessage.style.display = 'block';
            errorMessage.style.display = 'none';
            
            // Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Hide success message after 8 seconds
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 8000);
        }
        
        function showError(errorText) {
            const errorMessage = document.getElementById('errorMessage');
            const successMessage = document.getElementById('successMessage');
            
            // Update error message text
            const errorParagraph = errorMessage.querySelector('p');
            if (errorParagraph && errorText) {
                errorParagraph.textContent = errorText;
            }
            
            errorMessage.style.display = 'block';
            successMessage.style.display = 'none';
            
            // Scroll to error message
            errorMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Hide error message after 5 seconds
            setTimeout(() => {
                errorMessage.style.display = 'none';
            }, 5000);
        }
    }
});