/* =========================================================
   CURATED PORTFOLIO PROJECTS & TYPING ANIMATION
========================================================= */

const GRIDFORGE_PROJECT = {
    name: "GridForge",
    full_name: "Ashikur14r/GridForge",
    description:
        "Open-source Python simulator & interactive dashboard for backup-power scheduling in Bangladeshi small businesses. Benchmarks fixed-threshold, forecast-based, and stochastic MPC policies (diesel vs. battery) on PGCB/BPDB-informed load-shedding scenarios with sensitivity analysis and reproducible CI checks.",
    language: "Python",
    technologies: ["Python", "Stochastic MPC", "Simulation", "CI/CD", "Vercel"],
    repoUrl: "https://github.com/Ashikur14r/GridForge",
    demoUrl: "https://gridforge-flax.vercel.app",
    bannerUrl: "images/gridforge-preview.png"
};

const FEATURED_PROJECT = {
    name: "CampusOS",
    full_name: "cpccu/Intellix",
    context: "CPCCU AI Web App Hackathon",
    description:
        "A responsive student portal that brings campus clubs and events, academic resources, helpdesk support, and lost-and-found reports into one place. Students can search and filter content, explore campus listings, and try demo workflows in Guest Mode.",
    language: "TypeScript",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
    repoUrl: "https://github.com/cpccu/Intellix",
    demoUrl: "https://intellix-psi.vercel.app",
    bannerUrl: "images/campusos-cover.jpg"
};

const TRUSTCHAIN_PROJECT = {
    name: "TrustChain",
    description:
        "A full-stack device provenance and chain-of-custody platform for second-hand hardware. It links ownership transfers with tamper-evident SHA-256 hashes, supports stolen-device reports and disputes, and issues verifiable certificates with QR codes.",
    language: "TypeScript",
    technologies: ["Next.js 15", "React 19", "TypeScript", "Prisma", "SQLite", "PostgreSQL", "Tailwind CSS v4", "Docker"],
    repoUrl: "https://github.com/Ashikur14r/trustchain",
    demoUrl: "https://trustchain-rb9n.onrender.com",
    bannerUrl: "images/trustchain-architecture.svg",
    full_name: "Ashikur14r/trustchain"
};

const NIGHT_WATCH_PROJECT = {
    name: "Night Watch",
    description:
        "A real-time banking fraud rule API that compiles plain-English rules deterministically and evaluates events with per-session isolation, idempotency, and out-of-order recovery.",
    language: "Python",
    technologies: ["Python", "FastAPI", "Uvicorn", "asyncio", "Render"],
    context: "RUET CSE Fest 2K27 AI Hackathon",
    repoUrl: "https://github.com/Ashikur14r/night-watch-api",
    bannerUrl: "images/night-watch-architecture.svg",
    full_name: "Ashikur14r/night-watch-api"
};

const LINUX_SYSTEM_MONITORING_PROJECT = {
    name: "Linux System Monitor",
    description:
        "A lightweight Bash tool that reports Linux host details, CPU cores, load average, RAM, swap, disk usage, and uptime.",
    language: "Shell",
    technologies: ["Linux", "Bash", "System Monitoring"],
    repoUrl: "https://github.com/Ashikur14r/linux-system-monitor",
    demoUrl: "",
    bannerUrl: "images/linux-system-monitor-preview.svg",
    full_name: "Ashikur14r/linux-system-monitor"
};

const COACHING_OS_PROJECT = {
    name: "Coaching OS",
    description:
        "A Bangla-first management app for small coaching centers in Bangladesh. It helps staff record batch attendance, exam results and monthly fees, and keeps parents informed about student progress.",
    language: "TypeScript",
    technologies: ["Next.js 15", "React 19", "TypeScript", "Drizzle ORM", "PostgreSQL", "Tailwind CSS v4"],
    repoUrl: "https://github.com/Ashikur14r/Coaching-OS",
    demoUrl: "https://coaching-os-pi.vercel.app/",
    bannerUrl: "images/coaching-cover.jpg",
    full_name: "Ashikur14r/Coaching-OS"
};

const PORTFOLIO_PROJECT = {
    name: "Portfolio",
    description:
        "My personal portfolio for DevOps and cloud engineering, built with HTML, CSS and JavaScript. It brings together my projects, skills and training.",
    language: "JavaScript",
    technologies: ["HTML", "CSS", "JavaScript"],
    repoUrl: "https://github.com/Ashikur14r/portfolio",
    demoUrl: "https://ashikur14r.github.io/portfolio/",
    bannerUrl: "images/portfolio-preview.jpg",
    full_name: "Ashikur14r/portfolio"
};

const HEART_PROJECT = {
    name: "Heart",
    description:
        "An interactive heart artwork experience with glowing scenes and animated strokes. The project also includes a Python desktop animation that exports PNG snapshots and GIFs.",
    language: "Python",
    technologies: ["JavaScript", "HTML", "CSS", "Python", "Tkinter"],
    repoUrl: "https://github.com/Ashikur14r/Heart",
    demoUrl: "https://heart-amber-gamma.vercel.app/",
    bannerUrl: "images/heart-live.png",
    full_name: "Ashikur14r/Heart"
};

const PROJECT_TYPES = {
    "ashikur14r/gridforge": "Simulation & Dashboard",
    "cpccu/intellix": "Full-stack web app",
    "ashikur14r/trustchain": "Full-stack web app",
    "ashikur14r/night-watch-api": "API",
    "ashikur14r/linux-system-monitor": "Command-line tool",
    "ashikur14r/coaching-os": "Full-stack web app",
    "ashikur14r/portfolio": "Portfolio website",
    "ashikur14r/heart": "Interactive artwork"
};

const FALLBACK_PROJECTS = [
    GRIDFORGE_PROJECT,
    TRUSTCHAIN_PROJECT,
    NIGHT_WATCH_PROJECT,
    LINUX_SYSTEM_MONITORING_PROJECT,
    FEATURED_PROJECT,
    COACHING_OS_PROJECT,
    PORTFOLIO_PROJECT,
    HEART_PROJECT
];

/* =========================================================
   TYPING ANIMATION
========================================================= */

function startTypingAnimation() {
    const typingElement = document.getElementById("typing-text");
    if (!typingElement) return;

    const roles = [
        "Aspiring DevOps Engineer",
        "Cloud Engineering Learner",
        "Python & Systems Builder",
        "SRE Learner",
        "Automation Enthusiast"
    ];

    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        typingElement.textContent = roles[0];
        return;
    }

    let roleIndex = 0;
    let characterIndex = roles[0].length;
    let isDeleting = true;

    function typeNextCharacter() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            characterIndex--;
        } else {
            characterIndex++;
        }

        typingElement.textContent = currentRole.slice(0, characterIndex);

        let delay = isDeleting ? 46 : 68;

        if (!isDeleting && characterIndex === currentRole.length) {
            isDeleting = true;
            delay = 1600;
        } else if (isDeleting && characterIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 320;
        }

        window.setTimeout(typeNextCharacter, delay);
    }

    window.setTimeout(typeNextCharacter, 1400);
}

/* =========================================================
   PROJECT CARD RENDERING
========================================================= */

function renderProjects(container, projects) {
    window.currentRenderedProjects = projects;
    const cards = projects.map((project, index) => {
        const card = createProjectCard(project);
        card.dataset.projectIndex = String(index);
        return card;
    });
    container.replaceChildren(...cards);
    container.dispatchEvent(new CustomEvent("projects:rendered"));
}

function createProjectCard(project) {
    const card = document.createElement("article");
    card.className = "project-card";

    const projectKey = project.full_name?.toLowerCase();
    const banner = createProjectBanner(project);
    const content = document.createElement("div");
    content.className = "project-content";

    if (project.context) {
        const context = document.createElement("div");
        context.className = "project-context";

        const badge = document.createElement("span");
        badge.className = "project-context-badge";
        badge.textContent = "Hackathon Project";

        const event = document.createElement("span");
        event.className = "project-context-event";
        event.textContent = project.context;

        context.append(badge, event);
        content.appendChild(context);
    }

    if (PROJECT_TYPES[projectKey]) {
        const type = document.createElement("span");
        type.className = "project-type";
        type.textContent = PROJECT_TYPES[projectKey];
        content.appendChild(type);
    }

    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = project.name || "Untitled project";

    const description = document.createElement("p");
    description.className = "project-description";
    description.textContent = project.description || "No description has been added yet.";

    content.append(title, description);

    const technologies = Array.isArray(project.technologies) && project.technologies.length > 0
        ? project.technologies
        : (project.language ? [project.language] : []);

    if (technologies.length > 0) {
        const technologyList = document.createElement("div");
        technologyList.className = "project-languages";

        technologies.forEach(technology => {
            const tag = document.createElement("span");
            tag.className = "language-tag";
            tag.textContent = technology;
            technologyList.appendChild(tag);
        });

        content.appendChild(technologyList);
    }

    const footer = createProjectFooter(project);
    if (footer) {
        content.appendChild(footer);
    }

    card.append(banner, content);
    return card;
}

function createProjectBanner(project) {
    const banner = document.createElement("div");
    banner.className = "project-banner";
    banner.style.background = getBannerGradient(project.language);

    const bannerUrl = project.bannerUrl || "";
    if (bannerUrl) {
        const image = document.createElement("img");
        image.src = bannerUrl;
        image.alt = `${project.name || "Project"} preview`;
        image.loading = "lazy";

        image.addEventListener("error", () => {
            image.remove();
            addBannerIcon(banner);
        }, { once: true });

        banner.appendChild(image);
    } else {
        addBannerIcon(banner);
    }

    return banner;
}

function addBannerIcon(banner) {
    const icon = document.createElement("i");
    icon.className = "fas fa-code-branch";
    icon.setAttribute("aria-hidden", "true");
    banner.appendChild(icon);
}

function createProjectFooter(project) {
    const links = document.createElement("div");
    links.className = "project-links";

    const projectKey = project.full_name?.toLowerCase();
    const displayName = project.name || "project";
    const repositoryUrl = getSafeHttpUrl(project.repoUrl);
    const demoUrl = getSafeHttpUrl(project.demoUrl);
    const architectureUrl = ["ashikur14r/trustchain", "ashikur14r/night-watch-api"].includes(projectKey)
        ? project.bannerUrl
        : "";

    if (architectureUrl) {
        links.appendChild(
            createProjectLink(architectureUrl, "fas fa-diagram-project", `View ${displayName} architecture diagram`)
        );
    }
    if (repositoryUrl) {
        links.appendChild(
            createProjectLink(repositoryUrl, "fab fa-github", `View ${displayName} on GitHub`)
        );
    }
    if (demoUrl) {
        links.appendChild(
            createProjectLink(demoUrl, "fas fa-external-link-alt", `Open ${displayName} live demo`)
        );
    }

    if (links.childElementCount === 0) return null;

    const footer = document.createElement("div");
    footer.className = "project-footer";
    footer.appendChild(links);
    return footer;
}

function createProjectLink(url, iconClass, label) {
    const link = document.createElement("a");
    link.className = "project-link";
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.title = label;
    link.setAttribute("aria-label", label);

    const icon = document.createElement("i");
    icon.className = iconClass;
    icon.setAttribute("aria-hidden", "true");

    link.appendChild(icon);
    return link;
}

function getSafeHttpUrl(value) {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
        const url = new URL(value);
        if (url.protocol === "https:" || url.protocol === "http:") return url.href;
    } catch {
        // Ignore invalid URLs.
    }
    return "";
}

function getBannerGradient(language) {
    const gradients = {
        javascript: "linear-gradient(135deg, #b7791f, #d69e2e)",
        typescript: "linear-gradient(135deg, #235a97, #3178c6)",
        python: "linear-gradient(135deg, #306998, #3776ab)",
        shell: "linear-gradient(135deg, #347a24, #4eaa25)"
    };
    const key = typeof language === "string" ? language.toLowerCase() : "";
    return gradients[key] || "linear-gradient(135deg, #0066cc, #058b9f)";
}

/* =========================================================
   INITIALIZE
========================================================= */

function initializePortfolio() {
    startTypingAnimation();
    const container = document.getElementById("projects-container");
    if (container) renderProjects(container, FALLBACK_PROJECTS);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializePortfolio);
} else {
    initializePortfolio();
}
