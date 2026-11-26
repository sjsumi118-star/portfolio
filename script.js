let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

if (menuIcon && navbar) {
    menuIcon.onclick = () => {
        menuIcon.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    };
}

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
            });
            let activeLink = document.querySelector('header nav a[href*=' + id + ']');
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });

    if (menuIcon && navbar) {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    }
};

let contactForm = document.querySelector('#contactForm');
let formStatus = document.querySelector('#formStatus');

if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let name = document.querySelector('#nameInput').value.trim();
        formStatus.textContent = `Thank you, ${name}! Your message has been noted.`;
        contactForm.reset();
    });
}
let heroBtn = document.querySelector('.home-content .btn');

if (heroBtn) {
    heroBtn.addEventListener('click', () => {
        let existingMsg = document.querySelector('#welcome-note');
        if (!existingMsg) {
            let note = document.createElement('p');
            note.id = 'welcome-note';
            note.textContent = "Welcome! Exploring Sadiya Jahan's academic projects...";
            note.style.marginTop = '1.2rem';
            note.style.fontSize = '1.5rem';
            note.style.color = '#0ef';
            heroBtn.insertAdjacentElement('afterend', note);
        }
    });
}