const sections = Array.from(document.querySelectorAll('section'));
const navLinks = document.querySelectorAll('.nav-links a');
const nav = document.getElementById('mainNav');
const navToggle = document.querySelector('.nav-toggle');
const navLinksContainer = document.querySelector('.nav-links');
const navOverlay = document.getElementById('navOverlay');
const dotsWrap = document.getElementById('progressDots');

const dots = [];
if(dotsWrap){
    sections.forEach((s,i)=>{
        const d = document.createElement('span');
        d.dataset.index = i;
        dotsWrap.appendChild(d);
    });
    dots.push(...dotsWrap.querySelectorAll('span'));
}

if(navToggle && navLinksContainer && navOverlay){
    const closeNav = ()=>{
        navLinksContainer.classList.remove('open');
        navToggle.classList.remove('open');
        navOverlay.classList.remove('open');
        navToggle.setAttribute('aria-expanded','false');
    };

    navToggle.addEventListener('click', ()=>{
        const isOpen = navLinksContainer.classList.toggle('open');
        navToggle.classList.toggle('open', isOpen);
        navOverlay.classList.toggle('open', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    const scrollToSection = (targetSection) => {
        const navHeight = nav.getBoundingClientRect().height;
        const offset = window.pageYOffset + targetSection.getBoundingClientRect().top - navHeight;
        window.scrollTo({ top: Math.max(offset, 0), behavior: 'smooth' });
    };

    navOverlay.addEventListener('click', closeNav);
    navLinks.forEach(a=> a.addEventListener('click', (event)=>{
        event.preventDefault();
        navLinks.forEach(link=> link.classList.remove('active'));
        a.classList.add('active');

        const href = a.getAttribute('href');
        if(href && href.startsWith('#')){
            const targetId = href.slice(1);
            const targetSection = document.getElementById(targetId);
            if(targetSection) scrollToSection(targetSection);
        }

        setTimeout(closeNav, 300);
    }));
    window.addEventListener('resize', ()=>{
        if(window.innerWidth >= 768) closeNav();
    });
}

const navMap = { inicio:'inicio', pensamos:'pensamos', refugio:'pensamos', contexto:'somos', relevancia:'somos', somos:'somos', hacemos:'hacemos', atributos:'hacemos', marcas:'marcas', contacto:'marcas' };

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        const id = entry.target.id;
        const theme = entry.target.dataset.theme;

        if(id === 'inicio'){
            nav.classList.toggle('scrolled', !(entry.isIntersecting && entry.intersectionRatio > 0.5));
        }

        if(entry.isIntersecting && entry.intersectionRatio > 0.5){
            // nav.classList.toggle('theme-light', theme === 'light');
            // nav.classList.toggle('theme-dark', theme === 'dark');
            if(dotsWrap){
                dotsWrap.classList.toggle('theme-light', theme === 'light');
                dotsWrap.classList.toggle('theme-dark', theme === 'dark');
            }

            const target = navMap[id] || id;
            navLinks.forEach(a=> a.classList.toggle('active', a.dataset.target === target));

            const idx = sections.indexOf(entry.target);
            dots.forEach(d=> d.classList.toggle('active', Number(d.dataset.index) === idx));
        }
    });
}, { threshold:[0.5] });

sections.forEach(s=> observer.observe(s));

dots.forEach(d=>{
    d.addEventListener('click', ()=>{
    sections[Number(d.dataset.index)].scrollIntoView({behavior:'smooth'});
    });
});