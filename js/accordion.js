// JavaScript for accordion functionality.
// Only accordions inside an .accordion-container: Bootstrap 5 also uses .accordion and
// .accordion-header, for LibGuides' own collapsible boxes, and those must be left alone.
document.addEventListener('DOMContentLoaded', function() {
    const accordionHeaders = document.querySelectorAll('.accordion-container .accordion-header');
    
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

    // Open the accordion named in the URL, e.g. a link to #when-is-a-doi-assigned
    function openFromHash() {
        const accordion = document.getElementById(location.hash.slice(1));
        if (!accordion || !accordion.matches('.accordion-container .accordion')) return;
        accordion.classList.add('open');
        const header = accordion.querySelector('.accordion-header');
        if (header) header.setAttribute('aria-expanded', 'true');
    }

    openFromHash();
    window.addEventListener('hashchange', openFromHash);
});
