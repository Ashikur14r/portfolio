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
    document.querySelectorAll("[data-project-filter]").forEach(button => {
        button.addEventListener("click", () => {
            document.querySelectorAll("[data-project-filter]").forEach(item => {
                item.setAttribute("aria-pressed", String(item === button));
            });
        });
    });

    const monitorViews = {
        cpu: "SYSTEM SNAPSHOT\nCPU cores     4\nLoad average  0.42, 0.38, 0.31\nMemory        3.1 GiB / 7.6 GiB",
        disk: "STORAGE & UPTIME\nRoot disk     42% used\nSwap          0.0 GiB / 2.0 GiB\nUptime        2 days, 4 hours"
    };
    document.querySelectorAll("[data-monitor-view]").forEach(button => {
        button.addEventListener("click", () => {
            document.getElementById("monitor-output").textContent = monitorViews[button.dataset.monitorView];
            document.querySelectorAll("[data-monitor-view]").forEach(item => {
                item.setAttribute("aria-pressed", String(item === button));
            });
        });
    });

    const contact = document.getElementById("contact");
    const backToTop = document.getElementById("back-to-top");
    if (contact && backToTop && "IntersectionObserver" in window) {
        new IntersectionObserver(([entry]) => {
            backToTop.classList.toggle("near-contact", entry.isIntersecting);
        }).observe(contact);
    }
})();
