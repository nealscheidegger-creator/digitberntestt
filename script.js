// Haupt-JavaScript-Datei für Digit Bern
// Dieses Skript implementiert drei zentrale Funktionen:
// 1. Mobile Navigation via Hamburger-Menü
// 2. Popup-Modal für Portfolio-Karten
// 3. Formular-Validierung für das Kontaktformular

document.addEventListener('DOMContentLoaded', () => {
    initNavToggle();
    initPortfolioCards();
    initFormValidation();
});

/**
 * Erstellt ein Hamburger-Menü, das bei kleineren Viewports die Navigation ein- und ausblendet.
 */
function initNavToggle() {
    const headerContainer = document.querySelector('header .container');
    const nav = headerContainer ? headerContainer.querySelector('nav') : null;
    if (!headerContainer || !nav) return;
    // Erstelle den Toggle-Button nur einmal
    let toggle = headerContainer.querySelector('.nav-toggle');
    if (!toggle) {
        toggle = document.createElement('button');
        toggle.className = 'nav-toggle';
        toggle.setAttribute('aria-label', 'Menü öffnen');
        toggle.innerHTML = '&#9776;'; // Unicode für Hamburger-Symbol
        // Füge den Button vor der Navigation ein
        headerContainer.insertBefore(toggle, nav);
    }
    toggle.addEventListener('click', () => {
        nav.classList.toggle('open');
    });
}

/**
 * Initialisiert Klick-Handler für Portfolio-Karten.
 * Beim Klicken wird ein Modal-Fenster angezeigt, das Titel und Beschreibung des Projekts zeigt.
 */
function initPortfolioCards() {
    const cards = document.querySelectorAll('.project-card');
    if (!cards.length) return;

    // Stelle sicher, dass ein Modal-Element existiert oder erstelle es
    let modal = document.getElementById('portfolioModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'portfolioModal';
        modal.className = 'modal hidden';
        modal.innerHTML = `
            <div class="modal-content">
                <button class="modal-close" aria-label="Schließen">&times;</button>
                <h3 class="modal-title"></h3>
                <p class="modal-description"></p>
            </div>`;
        document.body.appendChild(modal);
    }
    const modalTitle = modal.querySelector('.modal-title');
    const modalDesc = modal.querySelector('.modal-description');
    const closeBtn = modal.querySelector('.modal-close');

    cards.forEach(card => {
        card.addEventListener('click', event => {
            // Wenn innerhalb der Karte ein Link (z.B. „Mehr erfahren“) geklickt wird, öffne nicht das Modal
            if (event.target.closest('a')) return;
            const titleEl = card.querySelector('h3');
            const descEl = card.querySelector('p');
            modalTitle.textContent = titleEl ? titleEl.textContent : '';
            modalDesc.textContent = descEl ? descEl.textContent : '';
            modal.classList.remove('hidden');
        });
    });
    // Modal schließen bei Klick auf das X
    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });
    // Modal schließen, wenn außerhalb des Inhalts geklickt wird
    modal.addEventListener('click', event => {
        if (event.target === modal) {
            modal.classList.add('hidden');
        }
    });
}

/**
 * Validiert das Kontaktformular: Prüft, ob Name, E‑Mail und Nachricht ausgefüllt sind
 * und ob die E‑Mail eine grundlegende Gültigkeitsprüfung besteht.
 */
function initFormValidation() {
    const forms = document.querySelectorAll('.contact-form');
    forms.forEach(form => {
        form.addEventListener('submit', event => {
            const nameField = form.querySelector('#name');
            const emailField = form.querySelector('#email');
            const messageField = form.querySelector('#message');
            if (!nameField || !emailField || !messageField) return;
            const name = nameField.value.trim();
            const email = emailField.value.trim();
            const message = messageField.value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!name || !email || !message) {
                alert('Bitte füllen Sie alle Felder aus.');
                event.preventDefault();
                return;
            }
            if (!emailPattern.test(email)) {
                alert('Bitte geben Sie eine gültige E‑Mail-Adresse ein.');
                event.preventDefault();
                return;
            }
        });
    });
}