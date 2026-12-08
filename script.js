
'use strict';

const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');

function closeMenu() {
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Menu openen');
    nav.classList.remove('open');
}

menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') === 'true';

    if (open) {
        closeMenu();
        return;
    }

    menu.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-label', 'Menu sluiten');
    nav.classList.add('open');
});

nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', e => {
    if (
        e.key === 'Escape' &&
        menu.getAttribute('aria-expanded') === 'true'
    ) {
        closeMenu();
        menu.focus();
    }
});

window.matchMedia('(min-width: 781px)')
    .addEventListener('change', closeMenu);

const form = document.querySelector('#contact-form');

form.addEventListener('submit', e => {
    e.preventDefault();

    if (!form.reportValidity()) {
        return;
    }

    const status = document.querySelector('#form-status');

    status.hidden = false;
    status.textContent = 'De test is geslaagd. Er is geen bericht verzonden of opgeslagen; het formulier is nog niet gekoppeld aan een e-maildienst.';
});

document.querySelector('#year').textContent = new Date().getFullYear();
