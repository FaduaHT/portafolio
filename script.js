// ---------- Enlace activo en el menú según la sección visible ----------

const sections = document.querySelectorAll('main .section');
const navLinks = document.querySelectorAll('.nav-link');

const setActive = (id) => {
    navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
};

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(entry.target.id);
        });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
);

sections.forEach((section) => observer.observe(section));

// ---------- Flores pixel art (dibujadas a mano, celda a celda) ----------

const PALETTE = {
    '.': 'transparent',
    p: '#E58AA6', // rosa claro
    P: '#C2416D', // rosa
    d: '#8E1530', // burdeos
    y: '#F2C14E', // amarillo
    g: '#3E7D4F', // tallo
};

const PATTERNS = {
    rose: [
        '...pp.pp...',
        '..pPPpPPp..',
        '.pPPdPdPPp.',
        '.pPdPyPdPp.',
        '..pPyyyPp..',
        '.pPdPyPdPp.',
        '.pPPdPdPPp.',
        '..pPPpPPp..',
        '...pp.pp...',
        '.....g.....',
        '....ggg....',
    ],
    bud: [
        '...........',
        '....ppp....',
        '...pPPPp...',
        '..pPPyPPp..',
        '..pPyyyPp..',
        '..pPPyPPp..',
        '...pPPPp...',
        '....ppp....',
        '.....g.....',
        '....gg.....',
        '.....g.....',
    ],
};

document.querySelectorAll('.pixel-flower').forEach((el) => {
    const rows = PATTERNS[el.dataset.pattern] || PATTERNS.rose;
    el.style.setProperty('--cols', rows[0].length);
    el.style.setProperty('--px', `${el.dataset.px || 6}px`);

    const fragment = document.createDocumentFragment();
    rows.join('').split('').forEach((ch) => {
        const cell = document.createElement('span');
        cell.style.background = PALETTE[ch] || 'transparent';
        fragment.appendChild(cell);
    });
    el.appendChild(fragment);
});

// ---------- Año del pie ----------

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
