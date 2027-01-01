/* =========================================================
   INTERACTIVE LAYER FOR EXISTING PORTFOLIO
   - Hero network constellation canvas
   - Portrait 3D tilt
   - Scroll progress, header state, scrollspy, back-to-top
   - Staggered scroll reveals
   - Interactive skill category highlighting
   - Project filtering + accessible Quick View modal
========================================================= */

(function () {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- 1. HERO NETWORK CANVAS ---------- */
    (function initNetworkCanvas() {
        const canvas = document.getElementById("network-canvas");
        const hero = document.querySelector(".hero");
        if (!canvas || !hero || !canvas.getContext) return;

        const ctx = canvas.getContext("2d");
        let width = 0;
        let height = 0;
        let nodes = [];
        let pointer = null;
        let heroVisible = true;
        let rafId = null;

        function resize() {
            const rect = hero.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width;
            height = rect.height;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const count = Math.min(44, Math.max(20, Math.floor(width / 34)));
            nodes = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.38,
                vy: (Math.random() - 0.5) * 0.38,
                r: 1.6 + Math.random() * 1.4
            }));
            if (reduceMotion) draw(true);
        }

        function draw(staticOnly) {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < nodes.length; i++) {
                const a = nodes[i];
                if (!staticOnly) {
                    a.x += a.vx;
                    a.y += a.vy;
                    if (a.x < -10) a.x = width + 10;
                    if (a.x > width + 10) a.x = -10;
                    if (a.y < -10) a.y = height + 10;
                    if (a.y > height + 10) a.y = -10;
                }

                for (let j = i + 1; j < nodes.length; j++) {
                    const b = nodes[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 135) {
                        ctx.strokeStyle = `rgba(0, 102, 204, ${(1 - dist / 135) * 0.14})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }

                if (pointer) {
                    const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
                    if (pd < 150) {
                        ctx.strokeStyle = `rgba(5, 139, 159, ${(1 - pd / 150) * 0.34})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(pointer.x, pointer.y);
                        ctx.stroke();
                    }
                }

                ctx.fillStyle = pointer && Math.hypot(a.x - pointer.x, a.y - pointer.y) < 150
                    ? "rgba(0, 102, 204, 0.65)"
                    : "rgba(5, 139, 159, 0.35)";
                ctx.beginPath();
                ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function tick() {
            if (heroVisible && !document.hidden) draw(false);
            rafId = window.requestAnimationFrame(tick);
        }

        hero.addEventListener("pointermove", e => {
            const rect = canvas.getBoundingClientRect();
            pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
        });
        hero.addEventListener("pointerleave", () => { pointer = null; });

        window.addEventListener("resize", resize, { passive: true });
        if ("IntersectionObserver" in window) {
            new IntersectionObserver(entries => {
                heroVisible = entries[0].isIntersecting;
            }).observe(hero);
        }

        resize();
        if (!reduceMotion) tick();
        else if (rafId) cancelAnimationFrame(rafId);
    })();

    /* ---------- 2. PORTRAIT 3D TILT ---------- */
    (function initPortraitTilt() {
        const stage = document.getElementById("hero-image-stage");
        const card = stage && stage.querySelector(".image-container");
        if (!stage || !card || reduceMotion) return;

        stage.addEventListener("pointermove", e => {
            if (e.pointerType === "touch") return;
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transition = "transform 0.15s ease-out";
            card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
        });

        stage.addEventListener("pointerleave", () => {
            card.style.transition = "transform 0.45s ease";
            card.style.transform = "";
            window.setTimeout(() => {
                card.style.transition = "";
            }, 450);
        });
    })();

    /* ---------- 3. SCROLL PROGRESS, HEADER, BACK-TO-TOP, SCROLLSPY ---------- */
    (function initScrollUI() {
        const progress = document.getElementById("scroll-progress");
        const header = document.querySelector(".header");
        const backBtn = document.getElementById("back-to-top");
        const navLinks = Array.from(document.querySelectorAll(".navbar a[href^='#']"));
        const sections = navLinks
            .map(a => document.querySelector(a.getAttribute("href")))
            .filter(Boolean);

        function update() {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            if (progress) progress.style.width = `${max > 0 ? (scrollTop / max) * 100 : 0}%`;
            if (header) header.classList.toggle("is-scrolled", scrollTop > 20);
            if (backBtn) backBtn.classList.toggle("visible", scrollTop > 520);

            const marker = scrollTop + 150;
            let currentId = "home";
            sections.forEach(sec => {
                if (sec.offsetTop <= marker) currentId = sec.id;
            });
            navLinks.forEach(a => {
                a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
            });
        }

        window.addEventListener("scroll", update, { passive: true });
        update();

        if (backBtn) {
            backBtn.addEventListener("click", () => {
                window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
            });
        }
    })();

    /* ---------- 4. SCROLL REVEALS ---------- */
    (function initReveals() {
        const targets = document.querySelectorAll(
            ".about-wrapper, .skill-card, .cert-card, .upcoming-section, .upcoming-project-card, .projects-footer, .contact-content"
        );
        if (reduceMotion || !("IntersectionObserver" in window)) return;

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        targets.forEach((el, i) => {
            el.classList.add("reveal-item");
            el.style.transitionDelay = `${(i % 3) * 80}ms`;
            observer.observe(el);
        });
    })();

    /* ---------- 5. SKILL HIGHLIGHT FILTERS ---------- */
    (function initSkillFilters() {
        const buttons = document.querySelectorAll("[data-skill-filter]");
        const grid = document.querySelector(".skills-grid");
        const status = document.getElementById("skill-filter-status");
        if (!buttons.length || !grid) return;

        buttons.forEach(btn => {
            btn.addEventListener("click", () => {
                buttons.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");

                const filter = btn.dataset.skillFilter;
                const allTags = grid.querySelectorAll(".tag");
                allTags.forEach(tag => tag.classList.remove("tag-match"));

                if (filter === "all") {
                    grid.classList.remove("has-filter");
                    if (status) status.textContent = "";
                    return;
                }

                let count = 0;
                allTags.forEach(tag => {
                    if (tag.classList.contains(filter)) {
                        tag.classList.add("tag-match");
                        count++;
                    }
                });
                grid.classList.add("has-filter");
                if (status) {
                    status.textContent = `Highlighting ${count} ${btn.textContent.trim()} tags across your roadmap. Click “All skills” to reset.`;
                }
            });
        });
    })();

    /* ---------- 6. PROJECT FILTERS + QUICK VIEW MODAL ---------- */
    (function initProjectsInteractive() {
        const container = document.getElementById("projects-container");
        const modal = document.getElementById("project-modal");
        if (!container) return;

        let activeFilter = "all";
        let lastFocused = null;

        function classify(project) {
            const tech = ((project.technologies || []).join(" ") + " " + (project.language || "") + " " + (project.name || "")).toLowerCase();
            const systemTerms = ["linux", "bash", "shell", "fastapi", "docker", "uvicorn", "asyncio", "monitoring"];
            const webTerms = ["next.js", "react", "javascript", "html", "typescript"];
            const categories = [];
            if (systemTerms.some(term => tech.includes(term))) categories.push("systems");
            if (webTerms.some(term => tech.includes(term))) categories.push("web");
            return categories.length ? categories : ["web"];
        }

        function applyProjectFilter(filter) {
            activeFilter = filter;
            container.querySelectorAll(".project-card").forEach(card => {
                const show = filter === "all" || card.dataset.category.split(" ").includes(filter);
                card.style.display = show ? "" : "none";
            });
        }

        document.querySelectorAll("[data-project-filter]").forEach(btn => {
            btn.addEventListener("click", () => {
                document.querySelectorAll("[data-project-filter]").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                applyProjectFilter(btn.dataset.projectFilter);
            });
        });

        function linkLabel(iconClass) {
            if (iconClass.includes("fa-github")) return "GitHub";
            if (iconClass.includes("fa-diagram-project")) return "Architecture";
            return "Live demo";
        }

        function openModal(index, trigger) {
            const projects = window.currentRenderedProjects || [];
            const project = projects[index];
            if (!project || !modal) return;

            lastFocused = trigger || document.activeElement;
            const card = container.querySelector(`.project-card[data-project-index="${index}"]`);
            const cardTitle = card?.querySelector(".project-title")?.textContent || project.name;
            const cardDesc = card?.querySelector(".project-description")?.textContent || project.description || "";
            const contextNode = card?.querySelector(".project-context");
            const contextEl = contextNode ? [...contextNode.children].map(item => item.textContent.trim()).join(" · ") : "";

            document.getElementById("modal-project-title").textContent = cardTitle;
            document.getElementById("modal-project-desc").textContent = cardDesc;
            document.getElementById("modal-context").textContent = contextEl;

            const bannerBox = document.getElementById("modal-banner");
            bannerBox.innerHTML = "";
            const cardBanner = card?.querySelector(".project-banner");
            const cardImg = cardBanner?.querySelector("img");
            if (cardImg) {
                const img = document.createElement("img");
                img.src = cardImg.getAttribute("src") || cardImg.src;
                img.alt = `${cardTitle} preview`;
                img.addEventListener("error", () => {
                    bannerBox.innerHTML = '<i class="fas fa-code-branch placeholder-icon"></i>';
                }, { once: true });
                bannerBox.appendChild(img);
            } else {
                if (cardBanner?.style.background) bannerBox.style.background = cardBanner.style.background;
                const icon = document.createElement("i");
                icon.className = "fas fa-code-branch placeholder-icon";
                bannerBox.appendChild(icon);
            }

            const tagsBox = document.getElementById("modal-tags");
            tagsBox.innerHTML = "";
            (project.technologies || (project.language ? [project.language] : [])).forEach(tech => {
                const span = document.createElement("span");
                span.textContent = tech;
                tagsBox.appendChild(span);
            });

            const actionsBox = document.getElementById("modal-actions");
            actionsBox.innerHTML = "";
            card?.querySelectorAll(".project-footer a.project-link").forEach(anchor => {
                const icon = anchor.querySelector("i")?.className || "";
                const a = document.createElement("a");
                a.href = anchor.href;
                a.target = "_blank";
                a.rel = "noopener noreferrer";
                const isDemo = icon.includes("fa-external-link-alt");
                if (!isDemo) a.className = "secondary";
                a.innerHTML = `${linkLabel(icon)} <i class="fas fa-arrow-up-right-from-square" style="font-size:11px"></i>`;
                actionsBox.appendChild(a);
            });

            modal.hidden = false;
            document.body.style.overflow = "hidden";
            modal.querySelector(".modal-close")?.focus();
        }

        function closeModal() {
            if (!modal || modal.hidden) return;
            modal.hidden = true;
            document.body.style.overflow = "";
            if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
        }

        modal?.addEventListener("click", e => {
            if (e.target.closest("[data-close-modal]")) closeModal();
        });

        document.addEventListener("keydown", e => {
            if (!modal || modal.hidden) return;
            if (e.key === "Escape") closeModal();
            if (e.key === "Tab") {
                const focusables = modal.querySelectorAll("button, a[href]");
                if (!focusables.length) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });

        function enhanceCards() {
            container.querySelectorAll(".project-card").forEach(card => {
                const index = Number(card.dataset.projectIndex || 0);
                const project = (window.currentRenderedProjects || [])[index] || {};
                card.dataset.category = classify(project).join(" ");

                if (!card.querySelector(".project-quick-btn")) {
                    let footer = card.querySelector(".project-footer");
                    if (!footer) {
                        footer = document.createElement("div");
                        footer.className = "project-footer";
                        card.querySelector(".project-content")?.appendChild(footer);
                    }
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = "project-quick-btn";
                    btn.innerHTML = '<i class="fas fa-expand"></i> Quick view';
                    btn.addEventListener("click", e => {
                        e.stopPropagation();
                        openModal(index, btn);
                    });
                    footer.prepend(btn);
                }

                if (!card.dataset.modalBound) {
                    card.dataset.modalBound = "true";
                    card.addEventListener("click", e => {
                        if (e.target.closest("a")) return;
                        openModal(index, card.querySelector(".project-quick-btn") || card);
                    });
                }
            });
            applyProjectFilter(activeFilter);
        }

        container.addEventListener("projects:rendered", enhanceCards);
        enhanceCards();
    })();
})();
