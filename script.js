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

const setYear = () => {
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
};
setYear();

// ---------- Idioma (ES / EN) ----------
// Los textos están en i18n/es.json e i18n/en.json.
// Cada elemento traducible lleva data-i18n="clave" (su contenido)
// o data-i18n-alt / data-i18n-aria-label / data-i18n-href (un atributo).

const LANGS = ['es', 'en'];
const cache = {};

const loadLang = async (lang) => {
    if (!cache[lang]) {
        const res = await fetch(`i18n/${lang}.json`);
        cache[lang] = await res.json();
    }
    return cache[lang];
};

const applyLang = async (lang) => {
    let t;
    try {
        t = await loadLang(lang);
    } catch (err) {
        console.warn('No se pudo cargar el idioma', lang, err);
        return;
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const value = t[el.dataset.i18n];
        if (value !== undefined) el.innerHTML = value;
    });

    ['alt', 'aria-label', 'href'].forEach((attr) => {
        document.querySelectorAll(`[data-i18n-${attr}]`).forEach((el) => {
            const value = t[el.getAttribute(`data-i18n-${attr}`)];
            if (value !== undefined) el.setAttribute(attr, value);
        });
    });

    document.documentElement.lang = lang;
    if (t['meta.title']) document.title = t['meta.title'];
    const desc = document.querySelector('meta[name="description"]');
    if (desc && t['meta.description']) desc.setAttribute('content', t['meta.description']);

    document.querySelectorAll('.lang-btn').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });

    setYear();
    try { localStorage.setItem('lang', lang); } catch (err) { /* sin almacenamiento */ }
};

const initialLang = () => {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    if (LANGS.includes(fromUrl)) return fromUrl;
    try {
        const saved = localStorage.getItem('lang');
        if (LANGS.includes(saved)) return saved;
    } catch (err) { /* sin almacenamiento */ }
    return (navigator.language || 'es').toLowerCase().startsWith('en') ? 'en' : 'es';
};

document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

const startLang = initialLang();
if (startLang !== 'es') applyLang(startLang);
