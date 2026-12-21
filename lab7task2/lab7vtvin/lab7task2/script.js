// ЛР № 6, с. 11: получение элементов DOM по id.
const menuButton = document.getElementById('menu-toggle');
const navigation = document.getElementById('navigation');
const overlay = document.getElementById('demo-overlay');
const demoTitle = document.getElementById('demo-title');
const closeButton = document.getElementById('demo-close');
const okButton = document.getElementById('demo-ok');
let previousFocus = null;

// ЛР № 6, с. 18–19: именованные обработчики событий.
function toggleMenu() {
    if (navigation.classList.contains('open')) {
        closeMenu();
    } else {
        navigation.classList.add('open');
        menuButton.setAttribute('aria-expanded', 'true');
    }
}

function closeMenu() {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
}

function openDemo(link) {
    if (navigation.contains(link) && window.innerWidth <= 900) {
        previousFocus = menuButton;
    } else {
        previousFocus = link;
    }
    demoTitle.textContent = link.getAttribute('data-demo');
    overlay.hidden = false;
    closeButton.focus();
}

function closeDemo() {
    overlay.hidden = true;
    if (previousFocus !== null) {
        previousFocus.focus();
    }
}

// ЛР № 6, с. 21–23: делегирование, event.target.closest и preventDefault.
function handleLink(event) {
    let link = event.target.closest('a');

    if (link === null) {
        return;
    }

    if (navigation.contains(link)) {
        closeMenu();
    }

    if (link.hasAttribute('data-demo')) {
        event.preventDefault();
        openDemo(link);
    }
}

function handleOverlay(event) {
    if (event.target === overlay) {
        closeDemo();
    }
}

function handleKeyboard(event) {
    if (event.key === 'Escape') {
        if (!overlay.hidden) {
            closeDemo();
        } else {
            closeMenu();
        }
    }

    if (!overlay.hidden && event.key === 'Tab') {
        if (event.shiftKey && document.activeElement === closeButton) {
            event.preventDefault();
            okButton.focus();
        } else if (!event.shiftKey && document.activeElement === okButton) {
            event.preventDefault();
            closeButton.focus();
        }
    }
}

menuButton.addEventListener('click', toggleMenu);
document.addEventListener('click', handleLink);
closeButton.addEventListener('click', closeDemo);
okButton.addEventListener('click', closeDemo);
overlay.addEventListener('click', handleOverlay);
document.addEventListener('keydown', handleKeyboard);
