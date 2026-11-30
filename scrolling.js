const mainwrap = document.querySelector('.main-wrapper');

function updateScrollfade(sf) {
    if (!sf.classList.contains('scrollfade')) return;
    sf.classList.toggle('scrollfade-attop', sf.scrollTop <= 0);
    sf.classList.toggle('scrollfade-atbottom', sf.scrollTop+sf.clientHeight >= sf.scrollHeight-1);
}

for (const sf of document.getElementsByClassName('scrollfade')) {
    updateScrollfade(sf);
    sf.addEventListener('scroll', () => updateScrollfade(sf));
    window.addEventListener('resize', () => updateScrollfade(sf));
}

mainwrap.addEventListener('scroll', () => updateScrollfade(mainwrap));
window.addEventListener('resize', () => updateScrollfade(mainwrap));
