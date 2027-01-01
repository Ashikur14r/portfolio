/* =========================================================
   INTERACTIVE & ANIMATION LAYER
   - Theme toggle (light / dark) with localStorage persistence
   - Responsive mobile navigation drawer
   - Theme-aware Hero network constellation canvas + data packets
   - Portrait 3D tilt
   - Scroll progress, header state, scrollspy, back-to-top
   - Fixed scroll reveals (matching current HTML selectors)
   - Animated highlight counters
   - Interactive animated DevOps terminal preview
   - Project filtering with live count badges + Quick View modal
========================================================= */

(function () {
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function isDark() {
        return document.documentElement.getAttribute("data-theme") === "dark";
    }

    /* ---------- 1. THEME TOGGLE ---------- */
    (function initThemeToggle() {
        const btn = document.getElementById("theme-toggle");
        if (!btn) return;

        function syncIcon() {
            const dark = isDark();
            btn.innerHTML = dark
                ? '<i class="fas fa-sun" aria-hidden="true"></i>'
                : '<i class="fas fa-moon" aria-hidden="true"></i>';
            btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
            btn.title = dark ? "Switch to light mode" : "Switch to dark mode";
        }

        syncIcon();
        btn.addEventListener("click", () => {
            const next = isDark() ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", next);
            try { localStorage.setItem("ashikur-theme", next); } catch (e) {}
            syncIcon();
            window.dispatchEvent(new CustomEvent("theme:changed", { detail: { theme: next } }));
        });
    })();

    /* ---------- 2. MOBILE NAVIGATION DRAWER ---------- */
    (function initMobileNav() {
        const menuBtn = document.getElementById("mobile-menu-btn");
        const nav = document.getElementById("primary-nav");
        if (!menuBtn || !nav) return;

        function setOpen(open) {
            nav.classList.toggle("is-open", open);
            menuBtn.setAttribute("aria-expanded", String(open));
            menuBtn.innerHTML = open
                ? '<i class="fas fa-times" aria-hidden="true"></i>'
                : '<i class="fas fa-bars" aria-hidden="true"></i>';
        }

        menuBtn.addEventListener("click", () => {
            setOpen(!nav.classList.contains("is-open"));
        });

        nav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => setOpen(false));
        });

        document.addEventListener("keydown", e => {
            if (e.key === "Escape" && nav.classList.contains("is-open")) {
                setOpen(false);
                menuBtn.focus();
            }
        });
    })();

    /* ---------- 3. HERO NETWORK CANVAS WITH DATA PACKETS ---------- */
    (function initNetworkCanvas() {
        const canvas = document.getElementById("network-canvas");
        const hero = document.querySelector(".hero");
        if (!canvas || !hero || !canvas.getContext) return;

        const ctx = canvas.getContext("2d");
        let width = 0;
        let height = 0;
        let nodes = [];
        let packets = [];
        let pointer = null;
        let heroVisible = true;

        function resize() {
            const rect = hero.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width;
            height = rect.height;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const count = Math.min(46, Math.max(18, Math.floor(width / 32)));
            nodes = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.42,
                vy: (Math.random() - 0.5) * 0.42,
                r: 1.5 + Math.random() * 1.5
            }));
            packets = [];
            if (reduceMotion) draw(true);
        }

        function spawnPacket(a, b) {
            if (packets.length >= 10 || Math.random() > 0.008) return;
            packets.push({ a, b, t: 0, speed: 0.015 + Math.random() * 0.018 });
        }

        function draw(staticOnly) {
            ctx.clearRect(0, 0, width, height);
            const dark = isDark();
            const lineRgb = dark ? "56, 189, 248" : "9, 105, 207";
            const accentRgb = dark ? "52, 211, 153" : "7, 139, 159";
            const lineAlphaScale = dark ? 0.22 : 0.14;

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
                    const dist = Math.hypot(a.x - b.x, a.y - b.y);
                    if (dist < 140) {
                        ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - dist / 140) * lineAlphaScale})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();

                        if (!staticOnly && dist > 60) spawnPacket(a, b);
                    }
                }

                if (pointer) {
                    const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
                    if (pd < 155) {
                        ctx.strokeStyle = `rgba(${accentRgb}, ${(1 - pd / 155) * 0.42})`;
                        ctx.lineWidth = 1.2;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(pointer.x, pointer.y);
                        ctx.stroke();
                    }
                }

                const nearPointer = pointer && Math.hypot(a.x - pointer.x, a.y - pointer.y) < 155;
                ctx.fillStyle = nearPointer
                    ? `rgba(${lineRgb}, ${dark ? 0.9 : 0.72})`
                    : `rgba(${accentRgb}, ${dark ? 0.55 : 0.38})`;
                ctx.beginPath();
                ctx.arc(a.x, a.y, nearPointer ? a.r + 0.9 : a.r, 0, Math.PI * 2);
                ctx.fill();
            }

            if (!staticOnly) {
                packets = packets.filter(p => {
                    p.t += p.speed;
                    if (p.t >= 1) return false;
                    const x = p.a.x + (p.b.x - p.a.x) * p.t;
                    const y = p.a.y + (p.b.y - p.a.y) * p.t;
                    ctx.fillStyle = `rgba(${accentRgb}, ${Math.sin(p.t * Math.PI) * 0.9})`;
                    ctx.beginPath();
                    ctx.arc(x, y, 2.3, 0, Math.PI * 2);
                    ctx.fill();
                    return true;
                });
            }
        }

        function tick() {
            if (heroVisible && !document.hidden) draw(false);
            window.requestAnimationFrame(tick);
        }

        hero.addEventListener("pointermove", e => {
            const rect = canvas.getBoundingClientRect();
            pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
        });
        hero.addEventListener("pointerleave", () => { pointer = null; });
        window.addEventListener("resize", resize, { passive: true });
        window.addEventListener("theme:changed", () => { if (reduceMotion) draw(true); });

        if ("IntersectionObserver" in window) {
            new IntersectionObserver(entries => {
                heroVisible = entries[0].isIntersecting;
            }).observe(hero);
        }

        resize();
        if (!reduceMotion) tick();
    })();

    /* ---------- 4. PORTRAIT 3D TILT ---------- */
    (function initPortraitTilt() {
        const stage = document.getElementById("hero-image-stage");
        const card = stage && stage.querySelector(".image-container");
        if (!stage || !card || reduceMotion) return;

        stage.addEventListener("pointermove", e => {
            if (e.pointerType === "touch") return;
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transition = "transform 0.14s ease-out";
            card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
        });

        stage.addEventListener("pointerleave", () => {
            card.style.transition = "transform 0.45s ease";
            card.style.transform = "";
            window.setTimeout(() => { card.style.transition = ""; }, 450);
        });
    })();

    /* ---------- 5. SCROLL PROGRESS, HEADER, BACK-TO-TOP, SCROLLSPY ---------- */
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

            const marker = scrollTop + 160;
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

    /* ---------- 6. SCROLL REVEALS (FIXED SELECTORS) ---------- */
    (function initReveals() {
        const selectors = [
            ".about-layout",
            ".highlight-card",
            ".skill-row",
            ".learning-details",
            ".terminal-card",
            ".cert-card",
            ".upcoming-item",
            ".projects-footer",
            ".contact-layout"
        ].join(", ");

        const targets = document.querySelectorAll(selectors);
        if (reduceMotion || !("IntersectionObserver" in window)) return;

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });

        targets.forEach((el, i) => {
            el.classList.add("reveal-item");
            el.style.transitionDelay = `${(i % 4) * 65}ms`;
            observer.observe(el);
        });
    })();

    /* ---------- 7. ANIMATED HIGHLIGHT COUNTERS ---------- */
    (function initCounters() {
        const counters = document.querySelectorAll(".highlight-number[data-count-to]");
        if (!counters.length || reduceMotion || !("IntersectionObserver" in window)) return;

        function animate(el) {
            const target = Number(el.dataset.countTo || 0);
            const suffix = el.dataset.suffix || "";
            const duration = 900;
            const start = performance.now();

            function step(now) {
                const progress = Math.min(1, (now - start) / duration);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = `${Math.round(target * eased)}${suffix}`;
                if (progress < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
        }

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animate(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });

        counters.forEach(el => observer.observe(el));
    })();

    /* ---------- 8. INTERACTIVE ANIMATED DEVOPS TERMINAL ---------- */
    (function initDevOpsTerminal() {
        const terminal = document.getElementById("devops-terminal");
        const output = document.getElementById("terminal-output");
        const tabs = Array.from(document.querySelectorAll("[data-terminal-tab]"));
        if (!terminal || !output || !tabs.length) return;

        const SCENARIOS = {
            monitor: [
                { type: "cmd", text: "$ ./monitor.sh --summary" },
                { type: "ok",  text: "HOST    : ubuntu-lab-01 (x86_64)  •  Kernel 6.8.0" },
                { type: "out", text: "UPTIME  : 14d 06h 22m   •  LOAD AVG: 0.18, 0.21, 0.19" },
                { type: "out", text: "CPU     : 4 cores       •  USAGE   : 12.4% [███░░░░░░░]" },
                { type: "out", text: "MEMORY  : 1.9G / 8.0G   •  SWAP    : 0B / 2.0G" },
                { type: "out", text: "DISK /  : 18G / 60G (30%) — healthy" },
                { type: "ok",  text: "✓ Snapshot collected cleanly in 0.14s" }
            ],
            aws: [
                { type: "cmd", text: "$ aws-lab status --region ap-southeast-1" },
                { type: "out", text: "VPC     : 10.0.0.0/16   (public + private subnets)" },
                { type: "out", text: "EC2     : web-tier (t3.micro)     • SG: 80, 443, 22" },
                { type: "out", text: "RDS     : postgres-db (private)   • SG: 5432 <- web" },
                { type: "out", text: "ALB     : health check /health    • 2/2 targets OK" },
                { type: "ok",  text: "✓ Networking labs complete • AWS track in progress" }
            ],
            gridforge: [
                { type: "cmd", text: "$ pytest tests/ -q && gridforge eval --run run_b160db1a" },
                { type: "ok",  text: "PASSED  : unit, invariant, leakage & integrity tests" },
                { type: "out", text: "SCENARIO: 135 unseen held-out PGCB 24h blocks" },
                { type: "out", text: "P3 vs P2: -189.21 BDT  (95% CI [-237.15, -130.96])" },
                { type: "out", text: "P3 vs P1b: +32.74 BDT  (honest null on mean)" },
                { type: "ok",  text: "✓ 0 solver failures • live at gridforge-flax.vercel.app" }
            ]
        };

        let timerId = null;
        let currentTab = "monitor";
        let started = false;

        function clearTimer() {
            if (timerId) {
                window.clearTimeout(timerId);
                timerId = null;
            }
        }

        function escapeHtml(str) {
            return str
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;");
        }

        function renderLine(line, text) {
            const cls = line.type === "cmd" ? "t-cmd" : (line.type === "ok" ? "t-ok" : "t-out");
            return `<span class="${cls}">${escapeHtml(text)}</span>`;
        }

        function renderStatic(key) {
            const lines = SCENARIOS[key] || SCENARIOS.monitor;
            output.innerHTML = lines.map(l => renderLine(l, l.text)).join("\n") + '\n<span class="t-cmd">$ <span class="t-cursor"></span></span>';
        }

        function play(key) {
            clearTimer();
            currentTab = key;
            if (reduceMotion) {
                renderStatic(key);
                return;
            }

            const lines = SCENARIOS[key] || SCENARIOS.monitor;
            let lineIdx = 0;
            let charIdx = 0;
            let completed = [];

            function step() {
                if (lineIdx >= lines.length) {
                    output.innerHTML = completed.join("\n") + '\n<span class="t-cmd">$ <span class="t-cursor"></span></span>';
                    return;
                }

                const line = lines[lineIdx];
                if (line.type === "cmd") {
                    charIdx++;
                    const slice = line.text.slice(0, charIdx);
                    output.innerHTML = [...completed, renderLine(line, slice) + '<span class="t-cursor"></span>'].join("\n");
                    if (charIdx < line.text.length) {
                        timerId = window.setTimeout(step, 26);
                    } else {
                        completed.push(renderLine(line, line.text));
                        lineIdx++;
                        charIdx = 0;
                        timerId = window.setTimeout(step, 220);
                    }
                } else {
                    completed.push(renderLine(line, line.text));
                    output.innerHTML = completed.join("\n") + '\n<span class="t-cursor"></span>';
                    lineIdx++;
                    timerId = window.setTimeout(step, 170);
                }
            }

            step();
        }

        tabs.forEach(tab => {
            tab.addEventListener("click", () => {
                tabs.forEach(t => {
                    const active = t === tab;
                    t.classList.toggle("active", active);
                    t.setAttribute("aria-selected", String(active));
                });
                play(tab.dataset.terminalTab);
            });
        });

        if ("IntersectionObserver" in window && !reduceMotion) {
            const obs = new IntersectionObserver(entries => {
                if (entries[0].isIntersecting && !started) {
                    started = true;
                    play(currentTab);
                    obs.disconnect();
                }
            }, { threshold: 0.25 });
            obs.observe(terminal);
        } else {
            renderStatic(currentTab);
        }
    })();

    /* ---------- 9. PROJECT FILTERS + COUNTS + QUICK VIEW MODAL ---------- */
    (function initProjectsInteractive() {
        const container = document.getElementById("projects-container");
        const modal = document.getElementById("project-modal");
        if (!container) return;

        let activeFilter = "all";
        let lastFocused = null;

        function classify(project) {
            const tech = (
                (project.technologies || []).join(" ") + " " +
                (project.language || "") + " " +
                (project.name || "")
            ).toLowerCase();

            const systemTerms = [
                "linux", "bash", "shell", "python", "fastapi", "docker",
                "uvicorn", "asyncio", "monitoring", "simulation", "mpc", "ci/cd"
            ];
            const webTerms = ["next.js", "react", "javascript", "html", "typescript", "dashboard"];

            const categories = [];
            if (systemTerms.some(term => tech.includes(term))) categories.push("systems");
            if (webTerms.some(term => tech.includes(term))) categories.push("web");
            return categories.length ? categories : ["web"];
        }

        function updateFilterCounts() {
            const cards = Array.from(container.querySelectorAll(".project-card"));
            const counts = { all: cards.length, web: 0, systems: 0 };
            cards.forEach(card => {
                const cats = (card.dataset.category || "").split(" ");
                if (cats.includes("web")) counts.web++;
                if (cats.includes("systems")) counts.systems++;
            });

            Object.keys(counts).forEach(key => {
                const badge = document.querySelector(`[data-count-for="${key}"]`);
                if (badge) badge.textContent = String(counts[key]);
            });
        }

        function applyProjectFilter(filter) {
            activeFilter = filter;
            container.querySelectorAll(".project-card").forEach(card => {
                const show = filter === "all" || (card.dataset.category || "").split(" ").includes(filter);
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
            const contextEl = card?.querySelector(".project-context")?.textContent || "";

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
                    bannerBox.innerHTML = '<i class="fas fa-code-branch placeholder-icon" aria-hidden="true"></i>';
                }, { once: true });
                bannerBox.appendChild(img);
            } else {
                if (cardBanner?.style.background) bannerBox.style.background = cardBanner.style.background;
                const icon = document.createElement("i");
                icon.className = "fas fa-code-branch placeholder-icon";
                icon.setAttribute("aria-hidden", "true");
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
                a.innerHTML = `${linkLabel(icon)} <i class="fas fa-arrow-up-right-from-square" style="font-size:11px" aria-hidden="true"></i>`;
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
                    btn.innerHTML = '<i class="fas fa-expand" aria-hidden="true"></i> Quick view';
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

            updateFilterCounts();
            applyProjectFilter(activeFilter);
        }

        container.addEventListener("projects:rendered", enhanceCards);
        enhanceCards();
    })();
})();
