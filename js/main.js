/* ============================================================
   BAYSIDE SAFETY RAILS — shared behaviour
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Sticky header: collapse topbar on scroll ---------- */
  const header = document.querySelector("[data-header]");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector("[data-nav-toggle]");
  const menu = document.querySelector("[data-nav-menu]");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    // Close the drawer when a link inside it is clicked —
    // except the "Products for Hire" toggle, which expands its submenu
    menu.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (a && !a.matches(".has-drop > .nav__link")) {
        document.body.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
        document.body.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Dropdown (click support for touch / mobile drawer) ---------- */
  document.querySelectorAll(".has-drop > .nav__link").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const li = btn.parentElement;
      const open = li.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  /* ---------- Scroll reveals ---------- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- Animated counters (data-count="100") ---------- */
  const counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && counters.length) {
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10) || 0;
          const dur = 1300;
          const t0 = performance.now();
          const tick = (t) => {
            const p = Math.min((t - t0) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased);
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          cio.unobserve(el);
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => cio.observe(el));
  }

  /* ---------- Accordion ---------- */
  document.querySelectorAll("[data-accordion]").forEach((acc) => {
    acc.querySelectorAll(".acc__head").forEach((head) => {
      head.addEventListener("click", () => {
        const item = head.parentElement;
        const isOpen = item.classList.contains("is-open");
        // one-open-at-a-time
        acc.querySelectorAll(".acc.is-open").forEach((o) => {
          o.classList.remove("is-open");
          o.querySelector(".acc__head").setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("is-open");
          head.setAttribute("aria-expanded", "true");
        }
      });
    });
  });

  /* ---------- Quote form ----------
     No backend on a static site: validates, then opens the visitor's
     mail client pre-filled to info@baysidesafetyrails.com.au.
     Swap this for a Formspree/Netlify-Forms/API endpoint in production. */
  const form = document.querySelector("[data-quote-form]");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll("[required]").forEach((f) => {
        const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
        f.classList.toggle("is-invalid", bad);
        if (bad) valid = false;
      });
      if (!valid) return;

      const v = (name) => (form.querySelector(`[name="${name}"]`) || {}).value || "-";
      const subject = encodeURIComponent(`Quote request — ${v("product")} (${v("name")})`);
      const body = encodeURIComponent(
        `Name: ${v("name")}\nCompany: ${v("company")}\nEmail: ${v("email")}\nPhone: ${v("phone")}\nProduct: ${v("product")}\n\nMessage:\n${v("message")}`
      );
      window.location.href = `mailto:info@baysidesafetyrails.com.au?subject=${subject}&body=${body}`;

      const ok = form.querySelector(".form-success");
      if (ok) ok.classList.add("is-visible");
      form.reset();
    });
    form.querySelectorAll("input, select, textarea").forEach((f) => {
      f.addEventListener("input", () => f.classList.remove("is-invalid"));
    });
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
