// Menu mobile: abre/fecha o menu em telas pequenas.
let menuAberto = false;
const menuContent = document.querySelector('.content');
const menuToggle = menuContent.querySelector('.menu-toggle');

menuToggle.addEventListener('click', () => {
    menuAberto = !menuAberto;
    document.body.style.overflow = menuAberto ? 'hidden' : 'initial';
    menuContent.classList.toggle('on', menuAberto);
    menuToggle.setAttribute('aria-expanded', String(menuAberto));
    menuToggle.setAttribute('aria-label', menuAberto ? 'Fechar menu' : 'Abrir menu');
});

// Fecha o menu ao clicar em um link (mobile).
menuContent.querySelectorAll('.list-menu a').forEach((link) => {
    link.addEventListener('click', () => {
        if (!menuAberto) return;
        menuAberto = false;
        document.body.style.overflow = 'initial';
        menuContent.classList.remove('on');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menu');
    });
});
