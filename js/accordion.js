// JavaScript for accordion functionality
document.addEventListener('DOMContentLoaded', function() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const accordion = this.closest('.accordion');
            const isCurrentlyOpen = accordion.classList.contains('open');
            
            // Toggle the current accordion
            if (isCurrentlyOpen) {
                accordion.classList.remove('open');
                this.setAttribute('aria-expanded', 'false');
            } else {
                accordion.classList.add('open');
                this.setAttribute('aria-expanded', 'true');
            }
        });
    });
});
