
// Toggle Icon Navbar
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-x'); // Toggle close icon (using font awesome class if available, or just rely on CSS transformations)
    navbar.classList.toggle('active');
}

// Scroll Sections Active Link
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });

    // Sticky Header
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    // Remove toggle icon and navbar when click navbar link (scroll)
    menuIcon.classList.remove('fa-x');
    navbar.classList.remove('active');
};

// Custom Cursor
// Custom Cursor (Magnifying Effect)
const cursor = document.querySelector('.cursor');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Add magnifying effect on hover over text elements only (excluding clickable items)
const hoverElements = document.querySelectorAll('p, h1, h2, h3, h4, span:not(.skill-tag)');

hoverElements.forEach(el => {
    // Check if the element is not inside a clickable container (like a link or button)
    if (!el.closest('a') && !el.closest('.btn')) {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('active');
            el.classList.add('text-hover-effect');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('active');
            el.classList.remove('text-hover-effect');
        });
    }
});
