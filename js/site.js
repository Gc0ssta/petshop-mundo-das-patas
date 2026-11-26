/* Comportamentos compartilhados: menu Bootstrap, carrossel e relógio local. */
(() => {
    "use strict";

    if (window.bootstrap) {
        document.documentElement.classList.remove("no-js");
        const carousel = document.getElementById("destaques");
        if (carousel) {
            new bootstrap.Carousel(carousel, {
                interval: false,
                keyboard: true,
                touch: true,
                wrap: true
            });
        }
    }

    const clock = document.getElementById("relogio");
    if (!clock) return;

    const formatter = new Intl.DateTimeFormat("pt-BR", {
        day: "2-digit", month: "short",
        hour: "2-digit", minute: "2-digit", second: "2-digit"
    });
    let timer;

    function updateClock() {
        const now = new Date();
        clock.textContent = formatter.format(now);
        clock.dateTime = now.toISOString();
    }

    function startClock() {
        window.clearInterval(timer);
        updateClock();
        timer = window.setInterval(updateClock, 1000);
    }

    startClock();
    window.addEventListener("pageshow", startClock);
    window.addEventListener("pagehide", () => window.clearInterval(timer));
    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) updateClock();
    });
})();
