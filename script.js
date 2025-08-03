// This file is ready for future interactivity.
// For now, it ensures the page structure is in place for JavaScript enhancements.

document.addEventListener('DOMContentLoaded', () => {
    console.log('Welcome to Buy More!');

    // Example of a future interaction: smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});

