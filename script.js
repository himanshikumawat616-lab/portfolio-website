
// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(event) {
        event.preventDefault();

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Welcome message in console
console.log("Welcome to my Portfolio!");

// Reveal sections while scrolling
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(section => {
    section.classList.add('reveal');
    observer.observe(section);
});

// Current year in footer
const footerText = document.querySelector('footer p');

if (footerText) {
    footerText.innerHTML =
        `© ${new Date().getFullYear()} My Portfolio | Made with love ♡`;
}

// Button hover interaction
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', () => {
        button.style.letterSpacing = '1px';
    });

    button.addEventListener('mouseleave', () => {
        button.style.letterSpacing = 'normal';
    });
});
