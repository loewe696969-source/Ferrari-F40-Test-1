document.addEventListener('DOMContentLoaded', () => {

    // Optionen für den Observer
    const observerOptions = {
        root: null, // Nutzt den Viewport als Referenz
        rootMargin: '0px',
        threshold: 0.15 // 15% des Elements müssen sichtbar sein, bevor Animation startet
    };

    // Die Funktion, die ausgeführt wird, wenn Elemente sichtbar werden
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Füge die Klasse hinzu
                entry.target.classList.add('visible');

                // Optional: Beobachtung beenden, damit die Animation nur einmal läuft
                observer.unobserve(entry.target);
            }
        });
    };

    // Erstellen des Observers
    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Alle Elemente mit der Klasse .fade-in suchen und beobachten
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // Smooth Scroll für den "Zurück nach oben" Button
    const backToTopBtn = document.querySelector('a[href="#top"]');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});