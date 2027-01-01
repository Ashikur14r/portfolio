/* =========================================================
   SETTINGS
========================================================= */

const GRIDFORGE_PROJECT = {
    name: "GridForge",
    full_name: "Ashikur14r/GridForge",
    description:
        "Open-source Python simulator & dashboard for backup-power scheduling in Bangladeshi small businesses. Benchmarks fixed-threshold, forecast-based, and stochastic MPC policies (diesel vs. battery) on PGCB/BPDB-informed load-shedding scenarios across cost, reliability, fuel, and battery wear.",
    language: "Python",
    categories: ["systems"],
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
    categories: ["web"],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
    repoUrl: "https://github.com/cpccu/Intellix",
    demoUrl: "https://intellix-psi.vercel.app",
    bannerUrl: "images/campusos-cover.jpg"
};

const DISCRETE_MATH_PROJECT = {
    name: "Discrete Math Final Preparation",
    description:
        "A CSE 2117 study app with topic notes, practice drills, a question bank, previous-paper solutions, quizzes, and diagrams.",
    language: "TypeScript",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    repoUrl: "https://github.com/Ashikur14r/Discreate-Math-Final-Preparation",
    demoUrl: "https://discreate-math-final-preparation.vercel.app",
    bannerUrl: "",
    full_name: "Ashikur14r/Discreate-Math-Final-Preparation"
};

const TRUSTCHAIN_PROJECT = {
    name: "TrustChain",
    description:
        "A full-stack device provenance and chain-of-custody platform for second-hand hardware. It links ownership transfers with tamper-evident SHA-256 hashes, supports stolen-device reports and disputes, and issues verifiable certificates with QR codes.",
    language: "TypeScript",
    categories: ["web", "systems"],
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
    categories: ["systems"],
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
    categories: ["systems"],
    technologies: ["Linux", "Bash", "System Monitoring"],
    repoUrl: "https://github.com/Ashikur14r/linux-system-monitor",
    demoUrl: "",
    bannerUrl: "",
    full_name: "Ashikur14r/linux-system-monitor"
};

const COACHING_OS_PROJECT = {
    name: "Coaching OS",
    description:
        "A Bangla-first management app for small coaching centers in Bangladesh. It helps staff record batch attendance, exam results and monthly fees, and keeps parents informed about student progress.",
    language: "TypeScript",
    categories: ["web"],
    technologies: ["Next.js 15", "React 19", "TypeScript", "Drizzle ORM", "PostgreSQL", "Tailwind CSS v4"],
    repoUrl: "https://github.com/Ashikur14r/Coaching-OS",
    full_name: "Ashikur14r/Coaching-OS"
};

const PORTFOLIO_PROJECT = {
    name: "Portfolio",
    description:
        "My personal portfolio for DevOps and cloud engineering, built with HTML, CSS and JavaScript. It brings together my projects, skills and training.",
    language: "JavaScript",
    categories: ["web"],
    technologies: ["HTML", "CSS", "JavaScript"],
    repoUrl: "https://github.com/Ashikur14r/portfolio",
    demoUrl: "https://ashikur14r.github.io/portfolio/",
    full_name: "Ashikur14r/portfolio"
};

const HEART_PROJECT = {
    name: "Heart",
    description:
        "An interactive heart artwork experience with glowing scenes and animated strokes. The project also includes a Python desktop animation that exports PNG snapshots and GIFs.",
    language: "Python",
    categories: ["web"],
    technologies: ["JavaScript", "HTML", "CSS", "Python", "Tkinter"],
    repoUrl: "https://github.com/Ashikur14r/Heart",
    full_name: "Ashikur14r/Heart"
};

const PROJECT_DESCRIPTION_OVERRIDES = {
    "ashikur14r/portfolio":
        "Personal portfolio website showcasing my DevOps and cloud engineering journey, skills, certifications, and hands-on projects. Built with HTML, CSS, and JavaScript.",
    "ashikur14r/ashikur14r":
        "GitHub profile README introducing my DevOps and cloud engineering journey, technical skills, certifications, learning progress, and career goals.",
    "ashikur14r/night-watch-api":
        "Real-time banking fraud rule API that compiles plain-English rules deterministically and evaluates events with per-session isolation, idempotency, and out-of-order recovery.",
    "ashikur14r/discreate-math-final-preparation":
        "A CSE 2117 study app with topic notes, practice drills, a question bank, previous-paper solutions, quizzes, and diagrams.",
    "ashikur14r/dld-midterm-preparation-":
        "Interactive Digital Logic Design midterm study guide covering number systems, complements, logic gates, Boolean algebra, SOP/POS, K-maps, and adders, with worked examples, exam questions, and interactive calculators and simulations.",
    "ashikur14r/strict-sample-landing-page":
        "Responsive landing-page recreation built with HTML and CSS, featuring a clean hero, feature highlights, image gallery, contact form, and footer.",
    "ashikur14r/guess-the-number-c":
        "Console number-guessing game written in C with random number generation, unlimited guesses, hints, and an attempt counter."
};

const PROJECT_CONTEXT_OVERRIDES = {
    "ashikur14r/night-watch-api": "RUET CSE Fest 2K27 AI Hackathon"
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

const PROJECT_BANNER_OVERRIDES = {
    "ashikur14r/gridforge": "images/gridforge-preview.png",
    "cpccu/intellix": "images/campusos-cover.jpg",
    "ashikur14r/heart": "images/heart-live.png",
    "ashikur14r/coaching-os": "images/coaching-cover.jpg",
    "ashikur14r/trustchain": "images/trustchain-architecture.svg",
    "ashikur14r/night-watch-api": "images/night-watch-architecture.svg",
    "ashikur14r/discreate-math-final-preparation": "images/discrete-math-preview.jpg",
    "ashikur14r/linux-system-monitor": "images/linux-system-monitor-preview.svg",
    "ashikur14r/portfolio": "images/portfolio-preview.jpg"
};

const PROJECT_NAME_OVERRIDES = {
    "ashikur14r/night-watch-api": "Night Watch",
    "ashikur14r/linux-system-monitor": "Linux System Monitor",
    "ashikur14r/discreate-math-final-preparation": "Discrete Math Final Preparation"
};

const PROJECT_TECHNOLOGY_OVERRIDES = {
    "ashikur14r/night-watch-api": ["Python", "FastAPI", "Uvicorn", "asyncio", "Render"],
    "ashikur14r/discreate-math-final-preparation": ["TypeScript", "React 19", "Vite", "Tailwind CSS v4"]
};

const PROJECT_DEMO_OVERRIDES = {
    // Use the public GitHub Pages deployment because the Vercel deployment
    // currently requires Vercel authentication for visitors.
    "ashikur14r/portfolio": "https://ashikur14r.github.io/portfolio/",
    "ashikur14r/coaching-os": "https://coaching-os-pi.vercel.app/",
    "ashikur14r/heart": "https://heart-amber-gamma.vercel.app/"
};

const FALLBACK_PROJECTS = [
    GRIDFORGE_PROJECT,
    FEATURED_PROJECT,
    TRUSTCHAIN_PROJECT,
    NIGHT_WATCH_PROJECT,
    LINUX_SYSTEM_MONITORING_PROJECT,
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

        let delay = isDeleting ? 48 : 68;

        if (!isDeleting && characterIndex === currentRole.length) {
            isDeleting = true;
            delay = 1500;
        } else if (isDeleting && characterIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 320;
        }

        window.setTimeout(typeNextCharacter, delay);
    }

    window.setTimeout(typeNextCharacter, 800);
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

    const banner = createProjectBanner(project);
    const content = document.createElement("div");
    content.className = "project-content";

    const title = document.createElement("h3");
    title.className = "project-title";
    const projectKey = project.full_name?.toLowerCase();
    title.textContent = PROJECT_NAME_OVERRIDES[projectKey]
        || project.name
        || "Untitled project";

    const projectContext = PROJECT_CONTEXT_OVERRIDES[projectKey]
        || project.context;

    if (projectContext) {
        const context = document.createElement("div");
        context.className = "project-context";

        const badge = document.createElement("span");
        badge.className = "project-context-badge";
        badge.textContent = "Hackathon Project";

        const event = document.createElement("span");
        event.className = "project-context-event";
        event.textContent = projectContext;

        context.append(badge, event);
        content.appendChild(context);
    }

    const description = document.createElement("p");
    description.className = "project-description";
    const repositoryName = project.full_name?.toLowerCase();
    description.textContent = PROJECT_DESCRIPTION_OVERRIDES[repositoryName]
        || project.description
        || "No description has been added yet.";

    if (PROJECT_TYPES[projectKey]) {
        const type = document.createElement("span");
        type.className = "project-type";
        type.textContent = PROJECT_TYPES[projectKey];
        content.appendChild(type);
    }
    content.append(title, description);

    const technologies = getProjectTechnologies(project);

    if (technologies.length > 0) {
        const technologyList = document.createElement("div");
        technologyList.className = "project-languages";

        const maxVisible = 4;
        technologies.slice(0, maxVisible).forEach(technology => {
            const tag = document.createElement("span");
            tag.className = "language-tag";
            tag.textContent = technology;
            technologyList.appendChild(tag);
        });

        if (technologies.length > maxVisible) {
            const moreTag = document.createElement("span");
            moreTag.className = "language-tag more-tag";
            moreTag.textContent = `+${technologies.length - maxVisible}`;
            moreTag.title = technologies.slice(maxVisible).join(", ");
            technologyList.appendChild(moreTag);
        }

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

    const projectKey = project.full_name?.toLowerCase();
    const bannerUrl = PROJECT_BANNER_OVERRIDES[projectKey]
        || getSafeHttpUrl(project.bannerUrl);

    if (bannerUrl) {
        const image = document.createElement("img");
        image.src = bannerUrl;
        image.alt = `${project.name || "Project"} banner`;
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

function getProjectTechnologies(project) {
    const projectKey = project.full_name?.toLowerCase();
    if (PROJECT_TECHNOLOGY_OVERRIDES[projectKey]) {
        return PROJECT_TECHNOLOGY_OVERRIDES[projectKey];
    }

    if (Array.isArray(project.technologies) && project.technologies.length > 0) {
        return project.technologies;
    }

    return project.language ? [project.language] : [];
}

function createProjectFooter(project) {
    const links = document.createElement("div");
    links.className = "project-links";

    const repositoryUrl = getSafeHttpUrl(project.html_url || project.repoUrl);
    const projectKey = project.full_name?.toLowerCase();
    const projectDisplayName = PROJECT_NAME_OVERRIDES[projectKey] || project.name || "project";
    const demoUrl = getSafeHttpUrl(
        PROJECT_DEMO_OVERRIDES[projectKey] || project.homepage || project.demoUrl
    );
    const architectureUrl = ["ashikur14r/trustchain", "ashikur14r/night-watch-api"].includes(projectKey)
        ? PROJECT_BANNER_OVERRIDES[projectKey]
        : "";

    if (architectureUrl) {
        links.appendChild(
            createProjectLink(
                architectureUrl,
                "fas fa-diagram-project",
                "View " + projectDisplayName + " architecture diagram"
            )
        );
    }

    if (repositoryUrl) {
        links.appendChild(
            createProjectLink(
                repositoryUrl,
                "fab fa-github",
                "View " + projectDisplayName + " on GitHub"
            )
        );
    }

    if (demoUrl) {
        links.appendChild(
            createProjectLink(
                demoUrl,
                "fas fa-external-link-alt",
                "Open " + projectDisplayName + " demo"
            )
        );
    }

    if (links.childElementCount === 0) {
        return null;
    }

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
    if (typeof value !== "string" || !value.trim()) {
        return "";
    }

    try {
        const url = new URL(value);

        if (url.protocol === "https:" || url.protocol === "http:") {
            return url.href;
        }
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
        php: "linear-gradient(135deg, #4b5ba0, #777bb4)",
        html: "linear-gradient(135deg, #c2410c, #e34c26)",
        css: "linear-gradient(135deg, #4338ca, #2965f1)",
        java: "linear-gradient(135deg, #007396, #c75b12)",
        "c++": "linear-gradient(135deg, #004482, #00599c)",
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
