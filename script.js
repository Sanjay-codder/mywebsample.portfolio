document.addEventListener('DOMContentLoaded', () => {
    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Check if the link is the "View Resume" button (which has a target="_blank")
            if (this.classList.contains('cta-button') || this.target === '_blank') {
                return; // Let the browser handle external/new-tab links normally
            }
            
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Optional: Add a subtle animation/fade-in on scroll (more complex but great for polish)
    // You would use Intersection Observer API for this in a real-world scenario.
    // For simplicity, we'll keep the script focused on smooth scrolling.
});