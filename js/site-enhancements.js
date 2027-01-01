(() => {
    const root = document.documentElement;
    const theme = document.getElementById("preview-theme-toggle");
    const menu = document.getElementById("preview-menu-toggle");
    const nav = document.getElementById("primary-nav");

    function syncTheme() {
        const dark = root.dataset.theme === "dark";
        theme.querySelector("span").textContent = dark ? "☀" : "☾";
        theme.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    }
    theme.addEventListener("click", () => {
        root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
        try { localStorage.setItem("portfolio-theme", root.dataset.theme); } catch (_) {}
        syncTheme();
        window.dispatchEvent(new CustomEvent("theme:changed", { detail: { theme: root.dataset.theme } }));
    });
    syncTheme();

    function setMenu(open) {
        nav.classList.toggle("is-open", open);
        menu.setAttribute("aria-expanded", String(open));
        menu.querySelector("span").textContent = open ? "×" : "☰";
    }
    menu.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && nav.classList.contains("is-open")) {
            setMenu(false);
            menu.focus();
        }
    });
    document.addEventListener("click", event => {
        if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
    });
    window.matchMedia("(min-width: 769px)").addEventListener("change", event => {
        if (event.matches) setMenu(false);
    });

    const projects = document.getElementById("projects-container");
    function updateCounts() {
        const cards = [...projects.querySelectorAll(".project-card")];
        const counts = { all: cards.length, web: 0, systems: 0 };
        cards.forEach(card => {
            const categories = (card.dataset.category || "").split(" ");
            if (categories.includes("web")) counts.web++;
            if (categories.includes("systems")) counts.systems++;
        });
        document.querySelectorAll("[data-preview-count]").forEach(badge => {
            badge.textContent = counts[badge.dataset.previewCount];
        });
        document.getElementById("preview-project-count").textContent = counts.all;
    }
    projects.addEventListener("projects:rendered", updateCounts);
    document.addEventListener("DOMContentLoaded", updateCounts);
    updateCounts();
    document.querySelectorAll("[data-project-filter]").forEach(button => {
        button.addEventListener("click", () => {
            document.querySelectorAll("[data-project-filter]").forEach(item => {
                item.setAttribute("aria-pressed", String(item === button));
            });
        });
    });

    const contact = document.getElementById("contact");
    const footer = document.querySelector(".footer");
    const backToTop = document.getElementById("back-to-top");
    if (backToTop && "IntersectionObserver" in window) {
        const visibleBottom = new Set();
        const bottomObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) visibleBottom.add(entry.target);
                else visibleBottom.delete(entry.target);
            });
            backToTop.classList.toggle("near-contact", visibleBottom.size > 0);
        });
        if (contact) bottomObserver.observe(contact);
        if (footer) bottomObserver.observe(footer);
    }
})();
