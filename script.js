const cards = Array.from(document.querySelectorAll(".card"));
const cardsContainer = document.querySelector("#cards");

// --- Computador: brilho segue o mouse (como já era) ---
cardsContainer.addEventListener("mousemove", (e) => {
    for (const card of cards) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
    }
});

// --- Celular: não tem mouse, então o brilho segue a rolagem / o dedo ---
const isTouch = window.matchMedia("(hover: none)").matches || "ontouchstart" in window;

function activateCard(card) {
    // Só um card aceso por vez: o que está no meio da tela
    for (const c of cards) {
        if (c === card) {
            c.classList.add("active");
            // Brilho no centro do card, igual ao do mouse no PC
            const rect = c.getBoundingClientRect();
            c.style.setProperty("--mouse-x", `${rect.width / 2}px`);
            c.style.setProperty("--mouse-y", `${rect.height / 2}px`);
        } else {
            c.classList.remove("active");
        }
    }
}

if (isTouch) {
    // Quando um card chega no meio da tela ao rolar, ele acende
    // com a cor dele: Instagram rosa, Google branco, WhatsApp verde
    const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                activateCard(entry.target);
            }
        }
    }, {
        // Só vale a faixa do meio da tela
        rootMargin: "-35% 0px -35% 0px",
        threshold: 0
    });

    cards.forEach((card) => observer.observe(card));

    // Se tocar / arrastar o dedo em cima de um card, acende ele na hora
    // e o brilho segue o dedo, igual ao mouse no computador
    function handleTouch(e) {
        const touch = e.touches[0];
        if (!touch) return;
        for (const card of cards) {
            const rect = card.getBoundingClientRect();
            if (
                touch.clientX >= rect.left && touch.clientX <= rect.right &&
                touch.clientY >= rect.top && touch.clientY <= rect.bottom
            ) {
                card.style.setProperty("--mouse-x", `${touch.clientX - rect.left}px`);
                card.style.setProperty("--mouse-y", `${touch.clientY - rect.top}px`);
                card.classList.add("active");
            }
        }
    }

    cardsContainer.addEventListener("touchstart", handleTouch, { passive: true });
    cardsContainer.addEventListener("touchmove", handleTouch, { passive: true });
}
