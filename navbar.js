/* ============================================================
   NAVBAR COMPONENT — shared across all pages
   Injects the nav via template string (avoids fetch()/CORS
   issues when pages are opened straight from file://).
   Requires navbar.css and a mount point:
     <div id="navbar-mount"></div>
   Edit NAV_ITEMS below once; every page picks up the change.
   ============================================================ */

(function () {
  const NAV_ITEMS = [
    { type: "link", label: "Home", href: "index.html" },

    {
      type: "mega",
      key: "solutions",
      label: "Solutions",
      landingHref: "solutions.html",
      columns: [
        {
          heading: "Recruitment & Staffing",
          items: [
            { label: "Permanent Staffing", href: "permanent_staffing.html" },
            {
              label: "Contract & Contingent Staffing",
              href: "contract_contingent_staffing.html",
            },
            {
              label: "Executive Search & Leadership Hiring",
              href: "executive_search_leadership_hiring.html",
            },
            {
              label: "Recruitment Process Outsourcing (RPO)",
              href: "recruitment_process_outsourcing.html",
            },
          ],
        },
        {
          heading: "HR Services",
          items: [
            {
              label: "HR Consulting & Advisory",
              href: "hr_consulting_advisory.html",
            },
            {
              label: "HR Outsourcing (Managed HR)",
              href: "hr_outsourcing.html",
            },
            {
              label: "Compliance & Statutory Management",
              href: "compliance_statutory_management.html",
            },
            {
              label: "Employee Onboarding & Lifecycle",
              href: "employee_onboarding_lifecycle.html",
            },
            {
              label: "Career Coaching & Outplacement",
              href: "career_coaching_outplacement.html",
            },
          ],
        },
        {
          heading: "Payroll",
          items: [
            {
              label: "Payroll Processing & Management",
              href: "payroll_processing_management.html",
            },
            {
              label: "Payroll Compliance (PF, ESI, TDS, etc.)",
              href: "payroll_compliance.html",
            },
            {
              label: "Contract Staff Payroll",
              href: "contract_staff_payroll.html",
            },
          ],
        },
        {
          heading: "HR Technology (Products)",
          items: [
            { label: "HRMS Platform", href: "hrms_platform.html" },
            { label: "ATS (Applicant Tracking System)", href: "ats.html" },
            { label: "Payroll Software", href: "payroll_software.html" },
          ],
          cta: { label: "Book a Demo", href: "book_a_demo.html" },
        },
      ],
    },

    {
      type: "dropdown",
      key: "industries",
      label: "Industries",
      items: [
        {
          label: "Information Technology",
          href: "information_technology.html",
        },
        { label: "Healthcare & Pharma", href: "healthcare_pharma.html" },
        { label: "Finance & Fintech (BFSI)", href: "finance_fintech.html" },
        {
          label: "Manufacturing & Industrial",
          href: "manufacturing_industrial.html",
        },
        { label: "Retail & E-Commerce", href: "retail_ecommerce.html" },
        { label: "Emerging Tech & AI", href: "emerging_tech_ai.html" },
      ],
    },

    {
      type: "dropdown",
      key: "resources",
      label: "Resources",
      items: [
        { label: "Blogs", href: "blogs.html" },
        { label: "Case Studies", href: "case_studies.html" },
        { label: "FAQ / Hiring Guide", href: "faq_hiring_guide.html" },
      ],
    },

    { type: "link", label: "About Us", href: "about.html" },
  ];

  const CTA = { label: "Let's talk", href: "index.html#contact" };

  const ARROW_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const CHEV_SVG =
    '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 9l6 6 6-6"/></svg>';
  const MENU_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  const CLOSE_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  function currentFile() {
    const path = window.location.pathname.split("/").pop();
    return path === "" ? "index.html" : path;
  }

  function isActiveHref(href) {
    return href.split("#")[0] === currentFile();
  }

  function itemHasActiveChild(item) {
    if (item.type === "dropdown")
      return item.items.some((i) => isActiveHref(i.href));
    if (item.type === "mega")
      return (
        (item.landingHref && isActiveHref(item.landingHref)) ||
        item.columns.some((c) => c.items.some((i) => isActiveHref(i.href)))
      );
    return false;
  }

  /* ---------------- Desktop markup ---------------- */

  function renderDesktopNavItems() {
    return NAV_ITEMS.map((item) => {
      if (item.type === "link") {
        const active = isActiveHref(item.href) ? " is-active" : "";
        return `<div class="nav-item"><a class="nav-link${active}" href="${item.href}">${item.label}</a></div>`;
      }
      const active = itemHasActiveChild(item) ? " is-active" : "";
      const tag = item.landingHref ? "a" : "button";
      const hrefAttr = item.landingHref
        ? ` href="${item.landingHref}"`
        : ` type="button"`;
      return `
        <div class="nav-item" data-key="${item.key}">
          <${tag} class="nav-link${active}" data-trigger="${item.key}"${hrefAttr}>
            ${item.label} ${CHEV_SVG}
          </${tag}>
        </div>`;
    }).join("");
  }

  function renderMegaPanel(item) {
    const cols = item.columns
      .map((col) => {
        const links = col.items
          .map((i) => `<a href="${i.href}">${i.label}</a>`)
          .join("");
        const cta = col.cta
          ? `<a href="${col.cta.href}" class="mega-cta">${col.cta.label} → </a>`
          : "";
        return `
          <div class="mega-col">
            <div class="mega-col-head">${col.heading}</div>
            ${links}
            ${cta}
          </div>`;
      })
      .join("");
    return `
      <div class="mega-panel" data-panel="${item.key}">
        <div class="mega-grid">${cols}</div>
      </div>`;
  }

  function renderDropdownPanel(item) {
    const links = item.items
      .map((i) => `<a href="${i.href}">${i.label}</a>`)
      .join("");
    return `<div class="dropdown-panel" data-panel="${item.key}">${links}</div>`;
  }

  function renderMegaLayer() {
    const panels = NAV_ITEMS.filter(
      (i) => i.type === "mega" || i.type === "dropdown",
    )
      .map((item) =>
        item.type === "mega"
          ? renderMegaPanel(item)
          : renderDropdownPanel(item),
      )
      .join("");
    return `<div class="mega-layer">${panels}</div>`;
  }

  /* ---------------- Mobile markup ---------------- */

  function renderMobileItems() {
    return NAV_ITEMS.map((item) => {
      if (item.type === "link") {
        const active = isActiveHref(item.href) ? " is-active" : "";
        return `<a href="${item.href}" class="${active.trim()}">${item.label}</a>`;
      }

      let body = "";
      if (item.type === "mega") {
        const viewAll = item.landingHref
          ? `<a href="${item.landingHref}" class="mobile-cta">View all ${item.label} → </a>`
          : "";
        body =
          viewAll +
          item.columns
            .map((col) => {
              const links = col.items
                .map((i) => `<a href="${i.href}">${i.label}</a>`)
                .join("");
              const cta = col.cta
                ? `<a href="${col.cta.href}" class="mobile-cta">${col.cta.label} → </a>`
                : "";
              return `<div class="mobile-sub-head">${col.heading}</div>${links}${cta}`;
            })
            .join("");
      } else {
        body = item.items
          .map((i) => `<a href="${i.href}">${i.label}</a>`)
          .join("");
      }

      return `
        <div class="mobile-accordion">
          <button type="button" class="mobile-accordion-trigger">${item.label} ${CHEV_SVG}</button>
          <div class="mobile-accordion-body">${body}</div>
        </div>`;
    }).join("");
  }

  /* ---------------- Assemble + mount ---------------- */

  function template() {
    return `
      <header class="site-nav">
        <div class="nav-inner">
          <a href="index.html" class="logo">TopTalent<span>IQ</span></a>
          <nav class="links">
            ${renderDesktopNavItems()}
          </nav>
          <div class="nav-cta">
            <a href="${CTA.href}" class="btn btn-dark">${CTA.label} ${ARROW_SVG}</a>
            <button class="menu-btn" type="button" aria-label="Toggle menu" aria-expanded="false">
              ${MENU_SVG}
            </button>
          </div>
        </div>
        ${renderMegaLayer()}
        <div class="mobile-panel">
          ${renderMobileItems()}
          <a href="${CTA.href}" class="mobile-cta" style="font-family:'IBM Plex Mono',monospace;font-style:normal;color:var(--nav-ink);">${CTA.label} →</a>
        </div>
      </header>
    `;
  }

  function closeAllPanels(root) {
    root
      .querySelectorAll(".nav-item.is-open")
      .forEach((el) => el.classList.remove("is-open"));
    root
      .querySelectorAll(".mega-panel.is-open, .dropdown-panel.is-open")
      .forEach((el) => el.classList.remove("is-open"));
  }

  function openPanel(root, header, key) {
    closeAllPanels(root);
    const navItem = root.querySelector(`.nav-item[data-key="${key}"]`);
    const panel = root.querySelector(`[data-panel="${key}"]`);
    if (!navItem || !panel) return;
    navItem.classList.add("is-open");
    panel.classList.add("is-open");

    // Position simple dropdowns under their trigger; the mega panel stays centered via CSS.
    if (panel.classList.contains("dropdown-panel")) {
      const headerRect = header.getBoundingClientRect();
      const triggerRect = navItem.getBoundingClientRect();
      let left = triggerRect.left - headerRect.left;
      const maxLeft = headerRect.width - panel.offsetWidth - 16;
      left = Math.max(16, Math.min(left, maxLeft));
      panel.style.left = left + "px";
    }
  }

  function mount() {
    const target = document.getElementById("navbar-mount");
    if (!target) {
      console.warn(
        'navbar.js: no element with id="navbar-mount" found on this page.',
      );
      return;
    }
    target.innerHTML = template();

    const header = target.querySelector(".site-nav");
    header.style.position = "fixed";
    header.style.top = "0";
    header.style.zIndex = "1000";
    header.style.width = "100%";

    const menuBtn = target.querySelector(".menu-btn");
    const mobilePanel = target.querySelector(".mobile-panel");
    const triggers = target.querySelectorAll("[data-trigger]");
    let closeTimer = null;

    // Desktop dropdown/mega triggers: hover to open (pointer devices), click for touch/keyboard.
    triggers.forEach((trigger) => {
      const key = trigger.getAttribute("data-trigger");
      const navItem = trigger.closest(".nav-item");
      const panel = target.querySelector(`[data-panel="${key}"]`);
      const hoverEls = panel ? [navItem, panel] : [navItem];

      hoverEls.forEach((el) => {
        el.addEventListener("mouseenter", () => {
          if (window.matchMedia("(hover: hover)").matches) {
            clearTimeout(closeTimer);
            openPanel(target, header, key);
          }
        });
        el.addEventListener("mouseleave", () => {
          if (window.matchMedia("(hover: hover)").matches) {
            clearTimeout(closeTimer);
            closeTimer = setTimeout(() => closeAllPanels(target), 250);
          }
        });
      });

      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = navItem.classList.contains("is-open");
        closeAllPanels(target);
        if (!isOpen) openPanel(target, header, key);
      });
    });

    document.addEventListener("click", () => closeAllPanels(target));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllPanels(target);
    });
    target
      .querySelectorAll(".mega-panel, .dropdown-panel")
      .forEach((panel) =>
        panel.addEventListener("click", (e) => e.stopPropagation()),
      );

    // Mobile hamburger
    menuBtn.addEventListener("click", () => {
      const isOpen = mobilePanel.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.innerHTML = isOpen ? CLOSE_SVG : MENU_SVG;
    });

    // Mobile accordions
    target.querySelectorAll(".mobile-accordion-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const acc = btn.closest(".mobile-accordion");
        const wasOpen = acc.classList.contains("is-open");
        target
          .querySelectorAll(".mobile-accordion.is-open")
          .forEach((a) => a.classList.remove("is-open"));
        if (!wasOpen) acc.classList.add("is-open");
      });
    });

    // Close mobile panel after tapping a real link
    mobilePanel.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        mobilePanel.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.innerHTML = MENU_SVG;
      }),
    );

    // Subtle shadow once the page scrolls
    window.addEventListener(
      "scroll",
      () => {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
      },
      { passive: true },
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
