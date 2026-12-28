document.documentElement.classList.add("js-enabled");

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (event) => {
    if (!siteNav.contains(event.target) && !navToggle.contains(event.target)) {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const objects = [
  "To acquire, purchase, lease, or otherwise obtain any movable or immovable property, assets, licenses, or rights required for the business.",
  "To hire, employ, train, or engage consultants, professionals, and staff necessary for carrying out the business activities.",
  "To enter into agreements, contracts, collaborations, or partnerships with individuals, companies, or organizations in India or abroad.",
  "To open, operate, and maintain bank accounts and to borrow or raise funds as required for business purposes.",
  "To market, promote, license, or sell software products and services.",
  "To do all such other lawful acts as may be necessary or incidental to the attainment of the above objects.",
  "To design, develop, test, deploy, maintain, and upgrade software applications, including mobile and web-based applications.",
  "To create and manage social networking platforms, digital content sharing systems, and online communities.",
  "To develop and maintain backend infrastructure, cloud-based systems, databases, and server-side applications.",
  "To provide IT consulting, technical advisory, and technology strategy services to clients.",
  "To develop, implement, and provide blockchain-based solutions, smart contracts, and decentralized applications (DApps).",
  "To offer software-as-a-service (SaaS), platform-as-a-service (PaaS), and other digital service models.",
  "To integrate third-party APIs, payment gateways, and external systems into applications and platforms.",
  "To undertake research and development in software technologies, blockchain, and emerging digital solutions.",
  "To acquire, hold, and manage intellectual property rights including copyrights, patents, trademarks, and proprietary software.",
  "To license, sell, distribute, or otherwise commercialize software products, platforms, and technology solutions.",
  "To enter into contracts, agreements, collaborations, joint ventures, or partnerships with individuals or entities in India or abroad.",
  "To hire, employ, train, and retain developers, engineers, designers, consultants, and other professionals.",
  "To establish offices, development centers, and branches in India or outside India.",
  "To procure, lease, or otherwise acquire hardware, software tools, cloud services, and other infrastructure required for operations.",
  "To ensure cybersecurity, data protection, encryption, and secure storage of digital information.",
  "To provide maintenance, technical support, troubleshooting, and upgrade services for software and platforms.",
  "To market, promote, advertise, and brand the company's products and services through digital and other channels.",
  "To open, operate, and maintain bank accounts and payment systems for business transactions.",
  "To raise or borrow funds through loans, investments, venture capital, or other financial instruments.",
  "To invest surplus funds in such manner as may be deemed appropriate by the company.",
  "To outsource or subcontract any part of the development, operations, or services of the company.",
  "To comply with all applicable laws, regulations, and standards including IT, data protection, and blockchain-related laws.",
  "To undertake training programs, workshops, and educational initiatives related to software and technology.",
  "To insure the assets, employees, and operations of the company against risks.",
  "To do all such other lawful acts, deeds, and things as are incidental or conducive to the attainment of the above objects."
];

function fillList(targetId, start, end) {
  const target = document.getElementById(targetId);
  if (!target) return;
  const fragment = document.createDocumentFragment();
  objects.slice(start, end).forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    fragment.appendChild(li);
  });
  target.appendChild(fragment);
}

fillList("objects-list-1", 0, 7);
fillList("objects-list-2", 7, 20);
fillList("objects-list-3", 20, 31);

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll(
  ".section, .contact-section, .info-card, .service-card, .details-card, .objects-shell details"
);
revealTargets.forEach((element) => element.classList.add("reveal"));

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
  revealTargets.forEach((element) => observer.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("visible"));
}


/* =========================================================
   GROOVZY PREMIUM INTERACTIONS
   ========================================================= */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Cursor glow follows the mouse on desktop only.
  const cursorGlow = document.querySelector(".cursor-glow");
  if (cursorGlow && !reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    window.addEventListener("pointermove", (event) => {
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
    }, { passive: true });
  }

  // Subtle 3D tilt and local light for cards.
  const tiltCards = document.querySelectorAll(".service-card, .info-card, .details-card");
  if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    tiltCards.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const rotateY = ((x / rect.width) - 0.5) * 7;
        const rotateX = ((y / rect.height) - 0.5) * -7;

        card.style.setProperty("--pointer-x", `${(x / rect.width) * 100}%`);
        card.style.setProperty("--pointer-y", `${(y / rect.height) * 100}%`);
        card.style.transform =
          `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
      });

      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  // Back-to-top button.
  const backTop = document.getElementById("backTop");
  if (backTop) {
    const updateBackTop = () => {
      backTop.classList.toggle("show", window.scrollY > 450);
    };
    window.addEventListener("scroll", updateBackTop, { passive: true });
    updateBackTop();

    backTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth"
      });
    });
  }
})();


/* =========================================================
   SIGNATURE INTERACTIONS: particles, progress, active section
   ========================================================= */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Scroll progress bar.
  const progress = document.getElementById("scrollProgress");
  const updateProgress = () => {
    if (!progress) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const percent = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    progress.style.width = `${Math.min(100, Math.max(0, percent))}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  // Highlight the navigation link for the section currently in view.
  const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Lightweight connected particle network. Automatically scales down on small screens.
  const canvas = document.getElementById("particleCanvas");
  if (!canvas || reduceMotion) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const isSmall = window.matchMedia("(max-width: 700px)").matches;
  const count = isSmall ? 24 : 48;
  const points = [];
  const pointer = { x: -1000, y: -1000 };
  let width = 0;
  let height = 0;
  let raf = 0;

  const resizeCanvas = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const seedPoints = () => {
    points.length = 0;
    for (let i = 0; i < count; i++) {
      points.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - .5) * .22,
        vy: (Math.random() - .5) * .22,
        r: Math.random() * 1.5 + .6
      });
    }
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -10 || p.x > width + 10) p.vx *= -1;
      if (p.y < -10 || p.y > height + 10) p.vy *= -1;

      const dx = pointer.x - p.x;
      const dy = pointer.y - p.y;
      const distanceToPointer = Math.hypot(dx, dy);
      if (distanceToPointer < 115) {
        p.x -= dx * .0007;
        p.y -= dy * .0007;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(116, 220, 244, .52)";
      ctx.fill();

      for (let j = i + 1; j < points.length; j++) {
        const q = points[j];
        const distance = Math.hypot(p.x - q.x, p.y - q.y);
        if (distance < 115) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(65, 180, 220, ${.12 * (1 - distance / 115)})`;
          ctx.lineWidth = .7;
          ctx.stroke();
        }
      }
    }
    raf = requestAnimationFrame(draw);
  };

  window.addEventListener("pointermove", event => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  }, { passive: true });
  window.addEventListener("pointerleave", () => {
    pointer.x = -1000;
    pointer.y = -1000;
  });
  window.addEventListener("resize", () => {
    cancelAnimationFrame(raf);
    resizeCanvas();
    seedPoints();
  }, { passive: true });

  resizeCanvas();
  seedPoints();
  draw();
})();


/* Offline support: service workers require HTTPS or localhost. */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.warn("Offline support could not be enabled:", error);
    });
  });
}
