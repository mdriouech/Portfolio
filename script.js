(() => {
  "use strict";

  document.documentElement.classList.add("js-enabled");

  const config = window.PORTFOLIO_CONFIG || {};

  // Trusted inline SVG icons (created via DOMParser / template safely)
  const ICONS = {
    code: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
    server: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="7" rx="2"></rect><rect x="2" y="14" width="20" height="7" rx="2"></rect><line x1="6" y1="6.5" x2="6.01" y2="6.5"></line><line x1="6" y1="17.5" x2="6.01" y2="17.5"></line></svg>',
    terminal: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>',
    smartphone: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>',
    database: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>',
    arrowDown: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="17 14 12 19 7 14"></polyline></svg>',
    external: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>',
    github: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>',
    mail: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>'
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function svgIcon(name) {
    const span = document.createElement("span");
    span.style.display = "inline-flex";
    span.style.alignItems = "center";
    span.innerHTML = ICONS[name] || "";
    return span.firstElementChild;
  }

  function isSafeUrl(url) {
    if (!url || typeof url !== "string") return false;
    const trimmed = url.trim();
    if (!trimmed) return false;
    if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return true;
    if (trimmed.startsWith("src/") || trimmed.startsWith("./") || trimmed.startsWith("/")) return true;
    return false;
  }

  function getConfiguredEmail() {
    const email = (config.email || "").trim();
    if (!email || /example\.com$/i.test(email)) return "";
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : "";
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(helper);
    if (!ok) throw new Error("Copy failed");
  }

  /* ------------------------------------------------------------------------
     1. Identity & Links Hydration
     ------------------------------------------------------------------------ */
  function hydrateProfile() {
    const school = config.institutionFull
      ? `${config.institution} (${config.institutionFull})`
      : config.institution || "FPL";

    if (config.monogram) {
      const m = document.getElementById("brand-monogram");
      if (m) m.textContent = config.monogram;
    }

    if (config.name) {
      const heroName = document.getElementById("hero-name");
      const aboutName = document.getElementById("about-name");
      if (heroName) heroName.textContent = config.name;
      if (aboutName) aboutName.textContent = config.name;
    }

    if (config.handle) {
      const path = document.getElementById("profile-path");
      if (path) path.textContent = `~/${config.handle} — profile`;
    }

    if (config.photo) {
      const img = document.getElementById("hero-photo");
      if (img) {
        img.src = config.photo;
        img.alt = config.photoAlt || `Portrait of ${config.name || "developer"}`;
      }
    }

    if (config.availability) {
      const pill = document.getElementById("availability-pill");
      const text = document.getElementById("availability-text");
      if (text && config.availability.badge) text.textContent = config.availability.badge;
      if (pill) pill.hidden = config.availability.open === false;
    }

    const aboutSchool = document.getElementById("about-school");
    const contactSchool = document.getElementById("contact-school");
    const factEdu = document.getElementById("fact-education");
    if (aboutSchool) aboutSchool.textContent = school;
    if (contactSchool) contactSchool.textContent = school;
    if (factEdu) factEdu.textContent = `${config.institution || "FPL"} · ${config.role || "DevOps Student"}`;

    if (config.location) {
      const locRow = document.getElementById("contact-location-row");
      const locVal = document.getElementById("contact-location");
      if (locRow && locVal) {
        locVal.textContent = config.location;
        locRow.hidden = false;
      }
    }

    const footerBrand = document.getElementById("footer-brand");
    if (footerBrand) {
      const year = new Date().getFullYear();
      footerBrand.textContent = `© ${year} ${config.name || "Marouane Drioueche"} · ${config.role || "DevOps Student"} at ${config.institution || "FPL"}`;
    }

    // Optional CV download button
    const cvUrl = config.links && config.links.cv;
    const cvBtn = document.getElementById("hero-cv-btn");
    if (cvBtn && isSafeUrl(cvUrl)) {
      cvBtn.href = cvUrl.trim();
      cvBtn.hidden = false;
    }

    // Optional social links (Hero + Contact)
    const email = getConfiguredEmail();
    const github = config.links && isSafeUrl(config.links.github) ? config.links.github.trim() : "";
    const linkedin = config.links && isSafeUrl(config.links.linkedin) ? config.links.linkedin.trim() : "";

    const heroSocials = document.getElementById("hero-socials");
    const contactDetails = document.getElementById("contact-details");

    if (heroSocials) {
      const items = [];
      if (github) items.push({ label: "GitHub", href: github, icon: "github", external: true });
      if (linkedin) items.push({ label: "LinkedIn", href: linkedin, icon: "linkedin", external: true });
      if (email) items.push({ label: email, href: `mailto:${email}`, icon: "mail", external: false });

      if (items.length > 0) {
        heroSocials.hidden = false;
        items.forEach((item) => {
          const a = el("a", "social-pill");
          a.href = item.href;
          if (item.external) {
            a.target = "_blank";
            a.rel = "noopener noreferrer";
          }
          a.append(svgIcon(item.icon), el("span", "", item.label));
          heroSocials.appendChild(a);
        });
      }
    }

    if (contactDetails) {
      if (email) {
        const row = el("div", "contact-row");
        const link = el("a", "contact-row-main");
        link.href = `mailto:${email}`;
        link.append(svgIcon("mail"), el("span", "", email));

        const copyBtn = el("button", "copy-inline-btn", "Copy");
        copyBtn.type = "button";
        copyBtn.setAttribute("aria-label", "Copy email address");
        copyBtn.addEventListener("click", async () => {
          try {
            await copyToClipboard(email);
            copyBtn.textContent = "Copied";
            window.setTimeout(() => { copyBtn.textContent = "Copy"; }, 1800);
          } catch (_) {
            copyBtn.textContent = "Error";
          }
        });

        row.append(link, copyBtn);
        contactDetails.appendChild(row);
      }

      if (github) {
        const row = el("div", "contact-row");
        const link = el("a", "contact-row-main");
        link.href = github;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.append(svgIcon("github"), el("span", "", "GitHub Profile"), svgIcon("external"));
        row.appendChild(link);
        contactDetails.appendChild(row);
      }

      if (linkedin) {
        const row = el("div", "contact-row");
        const link = el("a", "contact-row-main");
        link.href = linkedin;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.append(svgIcon("linkedin"), el("span", "", "LinkedIn Profile"), svgIcon("external"));
        row.appendChild(link);
        contactDetails.appendChild(row);
      }
    }
  }

  /* ------------------------------------------------------------------------
     2. Theme Toggle (Dark default + Light mode persisted)
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme) {
      document.documentElement.dataset.theme = theme;
      const isLight = theme === "light";
      btn.setAttribute("aria-pressed", String(isLight));
      btn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
      if (themeMeta) themeMeta.setAttribute("content", isLight ? "#f6f8fb" : "#090d16");
    }

    const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    applyTheme(current);

    btn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      applyTheme(next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch (_) {}
    });
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const menuBtn = document.getElementById("menu-btn");
    const menu = document.getElementById("nav-menu");
    if (!menuBtn || !menu) return;

    function setOpen(open) {
      menu.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    }

    menuBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      setOpen(!menu.classList.contains("is-open"));
    });

    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("click", (event) => {
      if (menu.classList.contains("is-open") && !menu.contains(event.target) && !menuBtn.contains(event.target)) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        setOpen(false);
        menuBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Interactive Hero Terminal
     ------------------------------------------------------------------------ */
  function initTerminal() {
    const tabsWrap = document.getElementById("terminal-tabs");
    const output = document.getElementById("terminal-output");
    if (!tabsWrap || !output || !config.terminalTabs) return;

    const tabs = Array.from(tabsWrap.querySelectorAll('[role="tab"]'));

    function renderTab(tabKey) {
      const lines = config.terminalTabs[tabKey] || [];
      output.replaceChildren();
      lines.forEach((line) => {
        const span = el("span", "term-line");
        if (line.cmd) {
          span.append(
            el("span", "term-prompt", line.prompt || "$ "),
            el("span", "term-cmd", line.cmd)
          );
        } else {
          const cls = line.accent ? `term-out is-${line.accent}` : "term-out";
          span.append(el("span", cls, line.out || ""));
        }
        output.appendChild(span);
      });

      tabs.forEach((t) => {
        const active = t.dataset.tab === tabKey;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
        t.setAttribute("tabindex", active ? "0" : "-1");
      });
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => renderTab(tab.dataset.tab));
      tab.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const dir = event.key === "ArrowRight" ? 1 : -1;
        const next = tabs[(index + dir + tabs.length) % tabs.length];
        next.focus();
        renderTab(next.dataset.tab);
      });
    });

    renderTab("whoami");
  }

  /* ------------------------------------------------------------------------
     5. Skills Grid + Category Filter + Learning Track
     ------------------------------------------------------------------------ */
  function initSkills() {
    const grid = document.getElementById("skills-grid");
    const filterBar = document.getElementById("skill-filters");
    const learningList = document.getElementById("learning-list");

    const groups = config.skillGroups || [];
    if (grid) {
      function renderGroups(filterId) {
        const visible = filterId === "all"
          ? groups
          : groups.filter((group) => group.id === filterId);

        grid.replaceChildren();
        grid.classList.toggle("is-single", visible.length === 1);

        visible.forEach((group) => {
          const card = el("article", "card skill-card");

          const head = el("div", "skill-card-head");
          const iconWrap = el("span", "skill-icon");
          iconWrap.appendChild(svgIcon(group.icon));
          const titleBox = el("div");
          titleBox.append(el("h3", "", group.title), el("p", "", group.subtitle || ""));
          head.append(iconWrap, titleBox);

          const list = el("ul", "skill-items");
          (group.items || []).forEach((item) => {
            const li = el("li", "skill-item");
            li.append(
              el("span", "skill-name", item.name),
              el("span", "skill-level", item.level || "")
            );
            list.appendChild(li);
          });

          card.append(head, list);
          grid.appendChild(card);
        });
      }

      if (filterBar) {
        const buttons = Array.from(filterBar.querySelectorAll('[role="tab"]'));
        buttons.forEach((btn, idx) => {
          btn.addEventListener("click", () => {
            const filterId = btn.dataset.filter;
            buttons.forEach((b) => {
              const active = b === btn;
              b.classList.toggle("is-active", active);
              b.setAttribute("aria-selected", String(active));
              b.setAttribute("tabindex", active ? "0" : "-1");
            });
            renderGroups(filterId);
          });

          btn.addEventListener("keydown", (event) => {
            if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
            event.preventDefault();
            const dir = event.key === "ArrowRight" ? 1 : -1;
            const next = buttons[(idx + dir + buttons.length) % buttons.length];
            next.focus();
            next.click();
          });
        });
      }

      renderGroups("all");
    }

    if (learningList) {
      learningList.replaceChildren();
      (config.learningTrack || []).forEach((topic) => {
        const li = el("li", "learning-chip");
        li.append(document.createTextNode(topic.name), el("span", "", topic.status));
        learningList.appendChild(li);
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. Projects Rendering (with Architecture Diagram)
     ------------------------------------------------------------------------ */
  function initProjects() {
    const container = document.getElementById("projects-container");
    if (!container) return;

    const projects = config.projects || [];
    const featured = projects.filter((p) => p.featured);
    const secondary = projects.filter((p) => !p.featured);

    function buildProjectContent(project) {
      const box = el("div");

      const meta = el("div", "project-meta");
      const statusTone = /progress|building/i.test(project.status || "")
        ? "badge-amber"
        : /completed|shipped|live/i.test(project.status || "")
          ? "badge-emerald"
          : "badge-cyan";

      if (project.status) meta.appendChild(el("span", `badge ${statusTone}`, project.status));
      if (project.category) meta.appendChild(el("span", "mono-label project-category", project.category));

      box.append(
        meta,
        el("h3", "project-title", project.title),
        el("p", "project-summary", project.summary)
      );

      if (project.highlights && project.highlights.length) {
        const ul = el("ul", "project-highlights");
        project.highlights.forEach((point) => ul.appendChild(el("li", "", point)));
        box.appendChild(ul);
      }

      if (project.tags && project.tags.length) {
        const tags = el("ul", "tag-list");
        project.tags.forEach((tag) => tags.appendChild(el("li", "tag", tag)));
        box.appendChild(tags);
      }

      const hasRepo = isSafeUrl(project.repoUrl);
      const hasDemo = isSafeUrl(project.demoUrl);
      if (hasRepo || hasDemo) {
        const actions = el("div", "project-actions");
        if (hasRepo) {
          const repoLink = el("a", "btn btn-secondary");
          repoLink.href = project.repoUrl.trim();
          repoLink.target = "_blank";
          repoLink.rel = "noopener noreferrer";
          repoLink.append(svgIcon("github"), el("span", "", "Source Code"));
          actions.appendChild(repoLink);
        }
        if (hasDemo) {
          const demoLink = el("a", "btn btn-ghost");
          demoLink.href = project.demoUrl.trim();
          demoLink.target = "_blank";
          demoLink.rel = "noopener noreferrer";
          demoLink.append(el("span", "", "Live Demo"), svgIcon("external"));
          actions.appendChild(demoLink);
        }
        box.appendChild(actions);
      }

      return box;
    }

    function buildArchitecturePanel(project) {
      const panel = el("div", "arch-panel");
      const head = el("div", "arch-panel-head");
      head.append(
        el("span", "mono-label", "architecture.flow"),
        el("span", "badge badge-cyan", "3-Tier")
      );

      const flow = el("div", "arch-flow");
      (project.architecture || []).forEach((node, idx, arr) => {
        const row = el("div", "arch-node");
        const iconWrap = el("span", "arch-node-icon");
        iconWrap.appendChild(svgIcon(node.icon || "server"));

        const info = el("div");
        info.append(
          el("div", "arch-node-title", node.name),
          el("div", "arch-node-detail", node.detail)
        );

        row.append(iconWrap, info, el("span", "arch-node-layer", node.layer));
        flow.appendChild(row);

        if (idx < arr.length - 1) {
          const conn = el("div", "arch-connector");
          conn.setAttribute("aria-hidden", "true");
          conn.appendChild(svgIcon("arrowDown"));
          flow.appendChild(conn);
        }
      });

      panel.append(head, flow);
      if (project.envNote) {
        panel.appendChild(el("p", "arch-env", project.envNote));
      }
      return panel;
    }

    container.replaceChildren();

    featured.forEach((project) => {
      const article = el("article", "card project-card project-featured");
      article.appendChild(buildProjectContent(project));
      if (project.architecture && project.architecture.length) {
        article.appendChild(buildArchitecturePanel(project));
      }
      container.appendChild(article);
    });

    if (secondary.length) {
      const grid = el("div", "projects-grid-secondary");
      secondary.forEach((project) => {
        const article = el("article", "card project-card");
        article.appendChild(buildProjectContent(project));
        grid.appendChild(article);
      });
      container.appendChild(grid);
    }
  }

  /* ------------------------------------------------------------------------
     7. Journey Timeline
     ------------------------------------------------------------------------ */
  function initJourney() {
    const timeline = document.getElementById("journey-timeline");
    if (!timeline) return;

    timeline.replaceChildren();
    (config.journey || []).forEach((item) => {
      const li = el("li", "timeline-item");
      const dotTone = item.badgeTone === "emerald"
        ? "is-emerald"
        : item.badgeTone === "cyan"
          ? "is-cyan"
          : "";

      const dot = el("span", `timeline-dot ${dotTone}`.trim());
      dot.setAttribute("aria-hidden", "true");

      const card = el("div", "card timeline-card");
      const top = el("div", "timeline-top");
      const badgeClass = item.badgeTone === "emerald"
        ? "badge badge-emerald"
        : item.badgeTone === "cyan"
          ? "badge badge-cyan"
          : "badge";

      top.append(
        el("span", "mono-label timeline-period", item.period || ""),
        el("span", badgeClass, item.badge || "")
      );

      card.append(
        top,
        el("h3", "timeline-title", item.title || ""),
        el("div", "timeline-org", item.organization || ""),
        el("p", "timeline-desc", item.description || "")
      );

      li.append(dot, card);
      timeline.appendChild(li);
    });
  }

  /* ------------------------------------------------------------------------
     8. Scroll Spy & Reveal Animations
     ------------------------------------------------------------------------ */
  function initScrollEffects() {
    const navLinks = Array.from(document.querySelectorAll("#nav-menu .nav-link"));
    const sections = Array.from(document.querySelectorAll("main section[id]"));

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.hash === `#${entry.target.id}`);
            });
          });
        },
        { rootMargin: "-38% 0px -54% 0px" }
      );
      sections.forEach((section) => spy.observe(section));
    }

    const reveals = Array.from(document.querySelectorAll(".reveal"));
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      reveals.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((node) => revealObserver.observe(node));
  }

  /* ------------------------------------------------------------------------
     9. Accessible Contact Form (mailto + Clipboard fallback)
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    const copyBtn = document.getElementById("copy-msg-btn");
    const submitLabel = document.getElementById("submit-label");
    if (!form || !status) return;

    const nameInput = form.querySelector("#name");
    const emailInput = form.querySelector("#email");
    const companyInput = form.querySelector("#company");
    const messageInput = form.querySelector("#message");
    const configuredEmail = getConfiguredEmail();

    if (submitLabel && !configuredEmail) {
      submitLabel.textContent = "Prepare Message";
    }

    function setStatus(text, tone) {
      status.textContent = text;
      status.className = "form-status" + (tone ? ` is-${tone}` : "");
    }

    function validate() {
      let valid = true;
      const checks = [
        [nameInput, nameInput.value.trim().length > 0],
        [emailInput, emailInput.value.trim().length > 0 && emailInput.validity.valid],
        [messageInput, messageInput.value.trim().length > 0]
      ];
      checks.forEach(([input, ok]) => {
        input.setAttribute("aria-invalid", ok ? "false" : "true");
        if (!ok) valid = false;
      });
      if (!valid) {
        setStatus("Please fill in your name, a valid email address, and your message.", "error");
        const firstInvalid = checks.find(([, ok]) => !ok)[0];
        if (firstInvalid) firstInvalid.focus();
      }
      return valid;
    }

    [nameInput, emailInput, messageInput].forEach((input) => {
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") {
          input.setAttribute("aria-invalid", "false");
        }
      });
    });

    function formatPayload() {
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const company = companyInput.value.trim();
      const message = messageInput.value.trim();
      const subject = company
        ? `Internship / Opportunity — ${name} (${company})`
        : `Portfolio Inquiry — ${name}`;
      const bodyLines = [
        message,
        "",
        `— ${name}`,
        company ? `Role / Company: ${company}` : null,
        `Reply to: ${email}`
      ].filter((line) => line !== null);
      return { subject, body: bodyLines.join("\n") };
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        if (!validate()) return;
        const { subject, body } = formatPayload();
        try {
          await copyToClipboard(`Subject: ${subject}\n\n${body}`);
          setStatus("Formatted message copied to your clipboard.", "success");
        } catch (_) {
          setStatus("Could not copy automatically. Please select and copy your message.", "error");
        }
      });
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!validate()) return;

      const { subject, body } = formatPayload();
      if (configuredEmail) {
        const mailto = `mailto:${encodeURIComponent(configuredEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailto;
        setStatus("Opening your email app — click Send there to finish, or use Copy message.", "success");
      } else {
        try {
          await copyToClipboard(`Subject: ${subject}\n\n${body}`);
          setStatus(
            "Message copied to your clipboard. Direct email delivery isn't configured on this preview yet.",
            "info"
          );
        } catch (_) {
          setStatus("Direct email delivery isn't configured on this preview yet.", "info");
        }
      }
    });
  }

  hydrateProfile();
  initThemeToggle();
  initMobileMenu();
  initTerminal();
  initSkills();
  initProjects();
  initJourney();
  initScrollEffects();
  initContactForm();
})();
