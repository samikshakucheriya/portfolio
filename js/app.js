/**
 * ============================================================================
 * SAMIKSHA KUCHERIYA — PORTFOLIO APPLICATION SCRIPT
 * ============================================================================
 * Renders dynamic sections from js/data.js (plus optional local browser preview
 * overrides), powers modals, filters, smooth navigation, scroll reveals,
 * and subtle desktop cursor lighting.
 * ============================================================================
 */

(function () {
  "use strict";

  const STORAGE_KEY = "samiksha_portfolio_overrides_v1";
  const BASE_DATA = window.PORTFOLIO_DATA;

  let state = loadState();
  let activePrFilter = "all";

  // --------------------------------------------------------------------------
  // Helpers
  // --------------------------------------------------------------------------
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isSafeHttpUrl(url) {
    if (!url || typeof url !== "string") return false;
    const trimmed = url.trim();
    if (typeof URL === "function") {
      try {
        const parsed = new URL(trimmed);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        return false;
      }
    }
    return /^https?:\/\/[^\s]+$/i.test(trimmed);
  }

  function isSafeAssetPath(src) {
    if (!src || typeof src !== "string") return false;
    const trimmed = src.trim();
    if (!trimmed) return false;
    if (/^(javascript|data:text\/html|vbscript):/i.test(trimmed)) return false;
    return true;
  }

  function loadState() {
    const base = deepClone(BASE_DATA);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const saved = JSON.parse(raw);
      return {
        ...base,
        profile: { ...base.profile, ...(saved.profile || {}) },
        saiContributions: {
          ...base.saiContributions,
          ...(saved.saiContributions || {}),
          pullRequests: Array.isArray(saved?.saiContributions?.pullRequests)
            ? saved.saiContributions.pullRequests
            : base.saiContributions.pullRequests,
        },
        projects: Array.isArray(saved?.projects) ? saved.projects : base.projects,
        achievements: Array.isArray(saved?.achievements) ? saved.achievements : base.achievements,
      };
    } catch {
      return base;
    }
  }

  function persistState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          profile: {
            linkedinUrl: state.profile.linkedinUrl,
            portraitSrc: state.profile.portraitSrc,
          },
          saiContributions: state.saiContributions,
          projects: state.projects,
          achievements: state.achievements,
        })
      );
    } catch {
      // Ignore storage quota / privacy mode errors cleanly
    }
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  function hasLinkedGitWork() {
    const realPrs = state.saiContributions.pullRequests.filter(
      (pr) => !pr.isPlaceholder && (isSafeHttpUrl(pr.prLink) || pr.prTitle.trim())
    );
    const realProjects = state.projects.filter(
      (proj) => !proj.isPlaceholder && isSafeHttpUrl(proj.githubUrl)
    );
    return realPrs.length > 0 || realProjects.length > 0 || isSafeHttpUrl(state.saiContributions.repositoryUrl);
  }

  function getLinkedSkillDestination(skill) {
    if (skill.linkedFilter === "git" && hasLinkedGitWork()) {
      return { href: "#contributions", label: "Linked to S&AI Contributions & Projects" };
    }
    const matchingProject = state.projects.find(
      (p) =>
        !p.isPlaceholder &&
        Array.isArray(p.technologies) &&
        p.technologies.some((t) => t.toLowerCase().includes((skill.linkedFilter || "").toLowerCase()))
    );
    if (matchingProject) {
      return { href: "#projects", label: `Used in ${matchingProject.title}` };
    }
    return null;
  }

  // --------------------------------------------------------------------------
  // Render: Hero Profile Card
  // --------------------------------------------------------------------------
  function renderProfileCard() {
    const { profile } = state;
    const frame = document.getElementById("hero-portrait-frame");
    if (!frame) return;

    if (isSafeAssetPath(profile.portraitSrc)) {
      frame.innerHTML = `<img src="${escapeHtml(profile.portraitSrc)}" alt="${escapeHtml(profile.portraitAlt)}" loading="eager" />`;
    } else {
      frame.innerHTML = `
        <div class="portrait-placeholder">
          <svg viewBox="0 0 360 340" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <radialGradient id="card-aura" cx="56%" cy="34%" r="60%">
                <stop offset="0%" stop-color="#FF987B" stop-opacity="0.72" />
                <stop offset="48%" stop-color="#FF4B1F" stop-opacity="0.48" />
                <stop offset="100%" stop-color="#0B0707" stop-opacity="0.96" />
              </radialGradient>
              <linearGradient id="head-sil" x1="180" y1="68" x2="180" y2="335" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#140909" />
                <stop offset="100%" stop-color="#060607" />
              </linearGradient>
            </defs>
            <rect width="360" height="340" fill="url(#card-aura)" />
            <circle cx="184" cy="128" r="50" fill="url(#head-sil)" />
            <path d="M96 340C106 246 138 205 184 205C230 205 262 246 272 340H96Z" fill="url(#head-sil)" />
          </svg>
          <span class="portrait-placeholder-badge">Editable Portrait Placeholder</span>
        </div>
      `;
    }

    const nameEl = document.getElementById("card-name");
    const roleEl = document.getElementById("card-role");
    const statusEl = document.getElementById("card-status-text");
    const locEl = document.getElementById("card-location");
    const emailLink = document.getElementById("card-email-link");
    const emailText = document.getElementById("card-email-text");
    const ghLink = document.getElementById("card-github-link");
    const availEl = document.getElementById("card-availability");

    if (nameEl) nameEl.textContent = profile.name;
    if (roleEl) roleEl.textContent = profile.role;
    if (statusEl) statusEl.textContent = profile.status;
    if (locEl) locEl.textContent = profile.location;
    if (emailLink) emailLink.href = `mailto:${profile.email}`;
    if (emailText) emailText.textContent = profile.email;
    if (ghLink) ghLink.href = profile.githubUrl;
    if (availEl) availEl.textContent = profile.availability;
  }

  // --------------------------------------------------------------------------
  // Render: Skills Section
  // --------------------------------------------------------------------------
  function renderSkills() {
    const container = document.getElementById("skills-container");
    if (!container) return;

    const showGit = hasLinkedGitWork();

    container.innerHTML = state.skills
      .map((group) => {
        const visibleItems = group.items.filter((item) => !item.requiresLinkedWork || showGit);
        if (visibleItems.length === 0) return "";

        const cardsHtml = visibleItems
          .map((item) => {
            const linked = getLinkedSkillDestination(item);
            return `
              <article class="skill-card">
                <div class="skill-card-top">
                  <h3 class="skill-name">${escapeHtml(item.name)}</h3>
                  <span class="skill-stage-pill">${escapeHtml(item.tag)}</span>
                </div>
                <p class="skill-level-line">${escapeHtml(item.level)}</p>
                <p class="skill-desc">${escapeHtml(item.description)}</p>
                ${
                  linked
                    ? `<a href="${escapeHtml(linked.href)}" class="skill-linked-ref">
                        <span>${escapeHtml(linked.label)}</span>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                          <path d="M7 17L17 7M17 7H8M17 7V16" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                      </a>`
                    : ""
                }
              </article>
            `;
          })
          .join("");

        return `
          <div class="skill-group">
            <div class="skill-group-header">
              <div class="skill-group-title-wrap">
                <span class="skill-group-code">${escapeHtml(group.code)}</span>
                <h3 class="skill-group-title">${escapeHtml(group.category)}</h3>
              </div>
            </div>
            <div class="skill-cards-grid">${cardsHtml}</div>
          </div>
        `;
      })
      .join("");
  }

  // --------------------------------------------------------------------------
  // Render: S&AI Open-Source Contributions Dashboard
  // --------------------------------------------------------------------------
  function renderContributions() {
    const repoSlot = document.getElementById("sai-repo-link-slot");
    const statsEl = document.getElementById("pr-stats");
    const gridEl = document.getElementById("pr-cards-grid");
    if (!repoSlot || !statsEl || !gridEl) return;

    const { repositoryUrl, repositoryPlaceholder, pullRequests } = state.saiContributions;

    if (isSafeHttpUrl(repositoryUrl)) {
      repoSlot.innerHTML = `
        <a href="${escapeHtml(repositoryUrl)}" target="_blank" rel="noopener noreferrer" class="repo-link-live">
          <span>${escapeHtml(repositoryUrl)}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M7 17L17 7M17 7H8M17 7V16" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      `;
    } else {
      repoSlot.innerHTML = `
        <button type="button" class="repo-placeholder-btn" data-open-studio="links">
          <span>${escapeHtml(repositoryPlaceholder)}</span>
        </button>
      `;
    }

    const realPrs = pullRequests.filter((p) => !p.isPlaceholder);
    const mergedCount = realPrs.filter((p) => (p.status || "").toLowerCase() === "merged").length;
    const openCount = realPrs.filter((p) => (p.status || "").toLowerCase() === "open").length;
    const closedCount = realPrs.filter((p) => (p.status || "").toLowerCase() === "closed").length;

    statsEl.innerHTML = `
      <span class="stat-chip"><strong>${mergedCount}</strong> Merged</span>
      <span class="stat-chip"><strong>${openCount}</strong> Open</span>
      <span class="stat-chip"><strong>${closedCount}</strong> Closed</span>
    `;

    const filtered = pullRequests.filter((pr) => {
      if (activePrFilter === "all") return true;
      return !pr.isPlaceholder && (pr.status || "").toLowerCase() === activePrFilter;
    });

    if (filtered.length === 0) {
      const isEmptyAll = pullRequests.length === 0 && activePrFilter === "all";
      gridEl.innerHTML = `
        <div class="pr-card is-placeholder">
          <div class="pr-card-head">
            <span class="pr-task-badge">${
              isEmptyAll ? "AWAITING FIRST PR" : `FILTER: ${escapeHtml(activePrFilter.toUpperCase())}`
            }</span>
            <span class="pr-status-badge pending">0 Entries</span>
          </div>
          <p class="pr-field-value placeholder-text">
            ${
              isEmptyAll
                ? "No pull requests logged yet. Add your first S&AI PR (Task ID, Title, Changes, Technical Reason, Link, and Status) once submitted."
                : `No ${escapeHtml(activePrFilter)} pull requests recorded yet.`
            }
          </p>
        </div>
      `;
      return;
    }

    gridEl.innerHTML = filtered
      .map((pr, index) => {
        const isPlaceholder = Boolean(pr.isPlaceholder);
        const statusNorm = (pr.status || "").toLowerCase();
        const badgeClass = ["merged", "open", "closed"].includes(statusNorm) ? statusNorm : "pending";
        const statusLabel = isPlaceholder
          ? "Editable Slot"
          : statusNorm
          ? statusNorm.toUpperCase()
          : "PENDING";

        return `
          <article class="pr-card ${isPlaceholder ? "is-placeholder" : ""}">
            <div class="pr-card-head">
              <span class="pr-task-badge">TASK ID: ${
                pr.taskId ? escapeHtml(pr.taskId) : `[ Slot ${index + 1} ]`
              }</span>
              <span class="pr-status-badge ${badgeClass}">${escapeHtml(statusLabel)}</span>
            </div>

            <div class="pr-fields">
              <div class="pr-field-row">
                <span class="pr-field-label">PR TITLE:</span>
                <p class="pr-field-value ${!pr.prTitle ? "placeholder-text" : ""}">
                  ${pr.prTitle ? escapeHtml(pr.prTitle) : "[ Pull request title — awaiting entry ]"}
                </p>
              </div>
              <div class="pr-field-row">
                <span class="pr-field-label">WHAT I CHANGED:</span>
                <p class="pr-field-value ${!pr.whatIChanged ? "placeholder-text" : ""}">
                  ${pr.whatIChanged ? escapeHtml(pr.whatIChanged) : "[ Describe the files or code changes you made ]"}
                </p>
              </div>
              <div class="pr-field-row">
                <span class="pr-field-label">TECHNICAL REASON:</span>
                <p class="pr-field-value ${!pr.technicalReason ? "placeholder-text" : ""}">
                  ${pr.technicalReason ? escapeHtml(pr.technicalReason) : "[ Explain the technical reasoning behind the change ]"}
                </p>
              </div>
            </div>

            <div class="pr-card-footer">
              <span class="pr-field-label">PR LINK:</span>
              ${
                isSafeHttpUrl(pr.prLink)
                  ? `<a href="${escapeHtml(pr.prLink)}" target="_blank" rel="noopener noreferrer" class="pr-link-btn">
                      <span>View Pull Request</span>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <path d="M7 17L17 7M17 7H8M17 7V16" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>
                    </a>`
                  : `<button type="button" class="pr-link-btn" data-open-studio="prs">
                      <span>[ Add GitHub PR Link ]</span>
                    </button>`
              }
            </div>
          </article>
        `;
      })
      .join("");
  }

  // --------------------------------------------------------------------------
  // Render: Projects Section
  // --------------------------------------------------------------------------
  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    grid.classList.toggle("is-single", state.projects.length === 1);

    grid.innerHTML = state.projects
      .map((proj, index) => {
        const isPlaceholder = Boolean(proj.isPlaceholder);
        const numberLabel = String(index + 1).padStart(2, "0");
        const titleText = isPlaceholder
          ? proj.emptyHeadline || "Something is brewing."
          : proj.title || `Project ${numberLabel}`;

        const previewHtml =
          !isPlaceholder && isSafeAssetPath(proj.previewImage)
            ? `<img src="${escapeHtml(proj.previewImage)}" alt="${escapeHtml(titleText)} preview" loading="lazy" />`
            : `
              <div class="project-empty-visual">
                <div class="project-empty-grid" aria-hidden="true"></div>
                <span class="project-loading-pill">
                  <span class="loading-dots" aria-hidden="true"></span>
                  <span>${escapeHtml(isPlaceholder ? proj.emptySubline || "Project loading..." : "Visual Preview")}</span>
                </span>
                <p class="project-empty-headline">${escapeHtml(titleText)}</p>
              </div>
            `;

        const techTags =
          Array.isArray(proj.technologies) && proj.technologies.length > 0
            ? proj.technologies.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")
            : "";

        return `
          <article class="project-card">
            <div class="project-preview">${previewHtml}</div>

            <div class="project-body">
              <div class="project-meta-top">
                <span class="project-index">PROJECT // ${numberLabel}</span>
                <span class="pr-status-badge ${isPlaceholder ? "pending" : "open"}">
                  ${isPlaceholder ? "In Incubation" : "Live Build"}
                </span>
              </div>

              <h3 class="project-title">${escapeHtml(titleText)}</h3>
              <p class="project-summary">
                ${escapeHtml(proj.problemStatement || "Open blueprint for full project details.")}
              </p>

              <div class="project-blueprint-list">
                <div class="blueprint-item">
                  <span>Solution</span>
                  <span>${proj.mySolution ? escapeHtml(proj.mySolution.slice(0, 62)) + (proj.mySolution.length > 62 ? "…" : "") : "—"}</span>
                </div>
                <div class="blueprint-item">
                  <span>Contribution</span>
                  <span>${proj.myContribution ? escapeHtml(proj.myContribution.slice(0, 62)) + (proj.myContribution.length > 62 ? "…" : "") : "—"}</span>
                </div>
              </div>

              ${techTags ? `<div class="project-tech-tags">${techTags}</div>` : ""}

              <div class="project-actions">
                <button type="button" class="btn-inspect" data-inspect-project="${escapeHtml(proj.id)}">
                  <span>Inspect Blueprint</span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="M7 17L17 7M17 7H8M17 7V16" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </button>

                <div class="project-ext-links">
                  ${
                    isSafeHttpUrl(proj.githubUrl)
                      ? `<a href="${escapeHtml(proj.githubUrl)}" target="_blank" rel="noopener noreferrer" class="ext-link-pill">GitHub Repo</a>`
                      : ""
                  }
                  ${
                    isSafeHttpUrl(proj.docsUrl)
                      ? `<a href="${escapeHtml(proj.docsUrl)}" target="_blank" rel="noopener noreferrer" class="ext-link-pill">Live Demo ↗</a>`
                      : ""
                  }
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // --------------------------------------------------------------------------
  // Render: Education & Achievements
  // --------------------------------------------------------------------------
  function renderJourney() {
    const timelineEl = document.getElementById("education-timeline");
    const achEl = document.getElementById("achievements-grid");
    if (timelineEl) {
      timelineEl.innerHTML = state.education
        .map(
          (item) => `
          <article class="timeline-item ${item.current ? "is-current" : ""}">
            <span class="timeline-badge">${escapeHtml(item.badge)}</span>
            <h4 class="timeline-degree">${escapeHtml(item.degree)}</h4>
            <p class="timeline-inst">${escapeHtml(item.institution)}</p>
            <p class="timeline-period">${escapeHtml(item.period)}</p>
            <p class="timeline-details">${escapeHtml(item.details)}</p>
          </article>
        `
        )
        .join("");
    }

    if (achEl) {
      achEl.innerHTML = state.achievements
        .map(
          (ach) => `
          <article class="achievement-card">
            <div>
              <h4 class="achievement-cat">${escapeHtml(ach.category)}</h4>
              <p class="achievement-text">${escapeHtml(ach.title || ach.detail)}</p>
            </div>
            <span class="achievement-slot-pill">${ach.isPlaceholder ? "Upcoming" : "Recorded"}</span>
          </article>
        `
        )
        .join("");
    }
  }

  // --------------------------------------------------------------------------
  // Render: Contact LinkedIn Slot
  // --------------------------------------------------------------------------
  function renderContactLinks() {
    const slot = document.getElementById("contact-linkedin-slot");
    if (!slot) return;

    const linkedinIcon = `
      <span class="contact-btn-icon" aria-hidden="true">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      </span>
    `;

    if (isSafeHttpUrl(state.profile.linkedinUrl)) {
      slot.innerHTML = `
        <a href="${escapeHtml(state.profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="contact-btn">
          ${linkedinIcon}
          <span class="contact-btn-text">
            <small>LinkedIn</small>
            <strong>Connect on LinkedIn</strong>
          </span>
        </a>
      `;
    } else {
      slot.innerHTML = `
        <button type="button" class="contact-btn is-placeholder" data-open-studio="links">
          ${linkedinIcon}
          <span class="contact-btn-text">
            <small>LinkedIn</small>
            <strong>[ Add LinkedIn Profile URL ]</strong>
          </span>
        </button>
      `;
    }
  }

  // --------------------------------------------------------------------------
  // Modals: Project Blueprint & Studio Editor
  // --------------------------------------------------------------------------
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function openProjectDetail(projectId) {
    const proj = state.projects.find((p) => p.id === projectId);
    if (!proj) return;

    const eyebrow = document.getElementById("modal-project-eyebrow");
    const titleEl = document.getElementById("modal-project-title");
    const bodyEl = document.getElementById("project-modal-body");
    if (!eyebrow || !titleEl || !bodyEl) return;

    const isPlaceholder = Boolean(proj.isPlaceholder);
    eyebrow.textContent = isPlaceholder ? "EDITABLE PROJECT PLACEHOLDER" : "PROJECT BLUEPRINT";
    titleEl.textContent = isPlaceholder ? proj.emptyHeadline || "Something is brewing." : proj.title;

    const blocks = [
      { label: "Problem Statement", val: proj.problemStatement || "[ Describe the core problem you set out to solve ]" },
      { label: "My Solution", val: proj.mySolution || "[ Explain your solution clearly ]" },
      { label: "How It Works / Architecture", val: proj.architecture || "[ Outline inputs, logic flow, components, or architecture ]" },
      {
        label: "Technologies Used",
        val:
          Array.isArray(proj.technologies) && proj.technologies.length > 0
            ? proj.technologies.join(" · ")
            : "[ List languages, tools, or libraries actually used ]",
      },
      { label: "My Individual Contribution", val: proj.myContribution || "[ Specify what you personally built or contributed ]" },
      {
        label: "GitHub Repository Link",
        val: isSafeHttpUrl(proj.githubUrl) ? proj.githubUrl : "[ Add GitHub repository URL in js/data.js ]",
        isLink: isSafeHttpUrl(proj.githubUrl),
      },
      {
        label: "Documentation Link (If Available)",
        val: isSafeHttpUrl(proj.docsUrl) ? proj.docsUrl : "[ Optional live demo or documentation URL ]",
        isLink: isSafeHttpUrl(proj.docsUrl),
      },
    ];

    bodyEl.innerHTML =
      blocks
        .map(
          (b) => `
          <div class="detail-block">
            <h4>${escapeHtml(b.label)}</h4>
            ${
              b.isLink
                ? `<p><a href="${escapeHtml(b.val)}" target="_blank" rel="noopener noreferrer" class="pr-link-btn">${escapeHtml(b.val)}</a></p>`
                : `<p>${escapeHtml(b.val)}</p>`
            }
          </div>
        `
        )
        .join("") +
      `
      <div class="studio-form-actions">
        <button type="button" class="btn-solid-accent" data-open-studio="projects">Edit / Add Project in Studio</button>
      </div>
    `;

    openModal("project-modal");
  }

  function syncStudioInputs() {
    const linkedinInput = document.getElementById("input-linkedin-url");
    const repoInput = document.getElementById("input-sai-repo-url");
    const portraitInput = document.getElementById("input-portrait-src");
    const exportPreview = document.getElementById("export-code-preview");

    if (linkedinInput) linkedinInput.value = state.profile.linkedinUrl || "";
    if (repoInput) repoInput.value = state.saiContributions.repositoryUrl || "";
    if (portraitInput) portraitInput.value = state.profile.portraitSrc || "";
    if (exportPreview) {
      exportPreview.textContent = `window.PORTFOLIO_DATA = ${JSON.stringify(state, null, 2)};\n`;
    }
  }

  function switchStudioTab(tabName) {
    document.querySelectorAll(".studio-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.studioTab === tabName);
    });
    document.querySelectorAll(".studio-pane").forEach((pane) => {
      pane.classList.toggle("active", pane.id === `studio-pane-${tabName}`);
    });
    syncStudioInputs();
  }

  function openStudio(tabName = "links") {
    closeModal("project-modal");
    switchStudioTab(tabName);
    openModal("studio-modal");
  }

  // --------------------------------------------------------------------------
  // Navigation, Scroll Reveal & Cursor Aura
  // --------------------------------------------------------------------------
  function setupNavigation() {
    const headerNav = document.querySelector(".floating-nav");
    const mobileToggle = document.getElementById("mobile-menu-toggle");
    const mobileDrawer = document.getElementById("mobile-drawer");

    function setDrawerOpen(open) {
      if (!mobileToggle || !mobileDrawer) return;
      mobileToggle.setAttribute("aria-expanded", String(open));
      mobileDrawer.setAttribute("aria-hidden", String(!open));
      mobileDrawer.classList.toggle("open", open);
    }

    if (mobileToggle) {
      mobileToggle.addEventListener("click", () => {
        const expanded = mobileToggle.getAttribute("aria-expanded") === "true";
        setDrawerOpen(!expanded);
      });
    }

    document.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });

    window.addEventListener(
      "scroll",
      () => {
        if (headerNav) {
          headerNav.classList.toggle("scrolled", window.scrollY > 40);
        }
      },
      { passive: true }
    );

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");

    if ("IntersectionObserver" in window) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.dataset.section === id);
            });
          });
        },
        { rootMargin: "-38% 0px -50% 0px" }
      );
      sections.forEach((sec) => sectionObserver.observe(sec));
    }
  }

  function setupScrollReveal() {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function setupCursorAura() {
    const aura = document.getElementById("cursor-aura");
    if (!aura) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;

    let targetX = -999;
    let targetY = -999;
    let currentX = -999;
    let currentY = -999;
    let rafId = null;

    function animate() {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      aura.style.transform = `translate3d(${currentX - 170}px, ${currentY - 170}px, 0)`;
      if (Math.abs(targetX - currentX) > 0.3 || Math.abs(targetY - currentY) > 0.3) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    }

    window.addEventListener(
      "pointermove",
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        aura.style.opacity = "1";
        if (!rafId) rafId = requestAnimationFrame(animate);
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      aura.style.opacity = "0";
    });
  }

  // --------------------------------------------------------------------------
  // Event Wiring
  // --------------------------------------------------------------------------
  function renderAll() {
    renderProfileCard();
    renderSkills();
    renderContributions();
    renderProjects();
    renderJourney();
    renderContactLinks();
  }

  function setupInteractions() {
    // Filter pills on S&AI dashboard
    document.querySelectorAll("#pr-filters .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activePrFilter = pill.dataset.filter || "all";
        document.querySelectorAll("#pr-filters .filter-pill").forEach((p) => {
          const isMatch = p === pill;
          p.classList.toggle("active", isMatch);
          p.setAttribute("aria-selected", String(isMatch));
        });
        renderContributions();
      });
    });

    // Delegated clicks for dynamically rendered elements
    document.addEventListener("click", (e) => {
      const studioTrigger = e.target.closest("[data-open-studio]");
      if (studioTrigger) {
        openStudio(studioTrigger.dataset.openStudio);
        return;
      }

      const inspectTrigger = e.target.closest("[data-inspect-project]");
      if (inspectTrigger) {
        openProjectDetail(inspectTrigger.dataset.inspectProject);
        return;
      }

      const closeTrigger = e.target.closest("[data-close-modal]");
      if (closeTrigger) {
        closeModal(closeTrigger.dataset.closeModal);
        return;
      }

      if (e.target.classList.contains("modal-backdrop")) {
        closeModal(e.target.id);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal("project-modal");
        closeModal("studio-modal");
      }
    });

    // Direct studio & portrait buttons
    document.getElementById("card-replace-portrait-btn")?.addEventListener("click", () => openStudio("links"));
    document.getElementById("open-add-pr-btn")?.addEventListener("click", () => openStudio("prs"));
    document.getElementById("open-add-project-btn")?.addEventListener("click", () => openStudio("projects"));
    document.getElementById("open-studio-btn")?.addEventListener("click", () => openStudio("links"));

    // Studio tabs
    document.querySelectorAll(".studio-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchStudioTab(tab.dataset.studioTab));
    });

    // Copy email button
    document.getElementById("copy-email-btn")?.addEventListener("click", async () => {
      const email = state.profile.email;
      const label = document.getElementById("copy-email-label");
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const tmp = document.createElement("textarea");
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        tmp.remove();
      }
      if (label) label.textContent = "Copied!";
      showToast(`Copied ${email} to clipboard`);
      setTimeout(() => {
        if (label) label.textContent = "Copy Email";
      }, 2200);
    });

    // Studio Form 1: Links & Portrait
    document.getElementById("studio-links-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      state.profile.linkedinUrl = document.getElementById("input-linkedin-url").value.trim();
      state.saiContributions.repositoryUrl = document.getElementById("input-sai-repo-url").value.trim();
      state.profile.portraitSrc = document.getElementById("input-portrait-src").value.trim();
      persistState();
      renderAll();
      syncStudioInputs();
      showToast("Preview updated! Export js/data.js to save permanently.");
    });

    // Studio Form 2: Add PR Card
    document.getElementById("studio-pr-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const newPr = {
        id: `pr-${Date.now()}`,
        isPlaceholder: false,
        taskId: document.getElementById("input-pr-task-id").value.trim(),
        prTitle: document.getElementById("input-pr-title").value.trim(),
        whatIChanged: document.getElementById("input-pr-changed").value.trim(),
        technicalReason: document.getElementById("input-pr-reason").value.trim(),
        prLink: document.getElementById("input-pr-link").value.trim(),
        status: document.getElementById("input-pr-status").value,
      };
      // Replace unused placeholder slots first before appending
      const placeholderIdx = state.saiContributions.pullRequests.findIndex((p) => p.isPlaceholder);
      if (placeholderIdx !== -1) {
        state.saiContributions.pullRequests[placeholderIdx] = newPr;
      } else {
        state.saiContributions.pullRequests.push(newPr);
      }
      e.target.reset();
      persistState();
      renderAll();
      switchStudioTab("export");
      showToast("Pull Request added! Copy js/data.js to persist.");
    });

    // Studio Form 3: Add Project Card
    document.getElementById("studio-project-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const rawTech = document.getElementById("input-proj-tech").value.trim();
      const newProject = {
        id: `proj-${Date.now()}`,
        isPlaceholder: false,
        title: document.getElementById("input-proj-title").value.trim(),
        previewImage: "",
        problemStatement: document.getElementById("input-proj-problem").value.trim(),
        mySolution: document.getElementById("input-proj-solution").value.trim(),
        architecture: document.getElementById("input-proj-arch").value.trim(),
        technologies: rawTech ? rawTech.split(",").map((s) => s.trim()).filter(Boolean) : [],
        myContribution: document.getElementById("input-proj-contrib").value.trim(),
        githubUrl: document.getElementById("input-proj-github").value.trim(),
        docsUrl: document.getElementById("input-proj-docs").value.trim(),
      };
      const placeholderIdx = state.projects.findIndex((p) => p.isPlaceholder);
      if (placeholderIdx !== -1) {
        state.projects[placeholderIdx] = newProject;
      } else {
        state.projects.push(newProject);
      }
      e.target.reset();
      persistState();
      renderAll();
      switchStudioTab("export");
      showToast("Project added! Copy js/data.js to persist.");
    });

    // Reset local overrides
    document.getElementById("reset-local-overrides-btn")?.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      state = deepClone(BASE_DATA);
      renderAll();
      syncStudioInputs();
      showToast("Reset to js/data.js defaults.");
    });

    // Copy exported data.js
    document.getElementById("copy-export-btn")?.addEventListener("click", async () => {
      const code = document.getElementById("export-code-preview")?.textContent || "";
      try {
        await navigator.clipboard.writeText(code);
        showToast("Copied updated js/data.js to clipboard!");
      } catch {
        showToast("Select and copy the snippet manually.");
      }
    });
  }

  // Boot
  document.addEventListener("DOMContentLoaded", () => {
    renderAll();
    setupNavigation();
    setupScrollReveal();
    setupCursorAura();
    setupInteractions();
  });
})();

