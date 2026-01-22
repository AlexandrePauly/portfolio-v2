document.querySelectorAll('.scroll-arrow').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault(); // empêche le "saut brutal"
        const targetId = link.getAttribute('href').substring(1);
        const target = document.getElementById(targetId);

        if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});