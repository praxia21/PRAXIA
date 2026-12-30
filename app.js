<<<<<<< HEAD
(() => {
  "use strict";
   const DEFAULT_WAITLIST_URL = "https://forms.gle/DHy6GSfFaqrkTQnP6";
  const DEFAULT_WHATSAPP_URL = "https://chat.whatsapp.com/L5VvHhLlQg7BJpgCGLiM5b";
  const DEFAULT_EMAIL = "praxia21@gmail.com";

  const cfg = window.PRAXI_CONFIG || {};
  const $ = (id) => document.getElementById(id);

  // Highlight active navigation link
  const currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll("#links a[href]").forEach((link) => {
    const href = (link.getAttribute("href") || "").split("#")[0].toLowerCase();
    if (href && href === currentPage && !link.classList.contains("btn")) {
      link.setAttribute("aria-current", "page");
    }
  });

  // Mobile navigation
  const menu = $("links");
  const toggle = $("hamb");
  const setMenuState = (open) => {
    if (!menu || !toggle) return;
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  };

  if (menu && toggle) {
    toggle.addEventListener("click", () => {
      setMenuState(!menu.classList.contains("open"));
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("click", (event) => {
      if (
        menu.classList.contains("open") &&
        !menu.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        setMenuState(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("open")) {
        setMenuState(false);
        toggle.focus();
      }
    });

    const desktopQuery = window.matchMedia("(min-width: 821px)");
    const handleViewportChange = (event) => {
      if (event.matches) setMenuState(false);
    };
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener("change", handleViewportChange);
    } else {
      desktopQuery.addListener(handleViewportChange);
    }
  }

  // Waitlist Google Form links across all pages
  if (isHttpUrl(cfg.waitlistFormUrl)) {
    document.querySelectorAll("[data-waitlist-link]").forEach((link) => {
      link.href = cfg.waitlistFormUrl;
    });
  }

  // WhatsApp group links across all pages
  if (isHttpUrl(cfg.whatsappGroup)) {
    document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
      link.href = cfg.whatsappGroup;
    });
  }

  // Live-class link
  const meetingLink = $("meetingLink");
  if (meetingLink && isHttpUrl(cfg.meetingUrl)) {
    meetingLink.href = cfg.meetingUrl;
    meetingLink.textContent = "Open live class link ↗";
    meetingLink.classList.remove("disabled-link");
    meetingLink.removeAttribute("aria-disabled");
  } else if (meetingLink) {
    meetingLink.addEventListener("click", (event) => event.preventDefault());
    meetingLink.setAttribute("aria-disabled", "true");
  }

  // Social links
  const socialContainer = $("socialLinks");
  if (socialContainer) {
    socialContainer.replaceChildren();
    const socials = Array.isArray(cfg.socials) ? cfg.socials : [];
    const validSocials = socials.filter((item) => item && item.label && isHttpUrl(item.url));
    if (!validSocials.length) {
      const note = document.createElement("span");
      note.className = "social-placeholder";
      note.textContent = "Official social media handles will be added here.";
      socialContainer.append(note);
    } else {
      validSocials.forEach((item) => {
        const link = document.createElement("a");
        link.href = new URL(item.url).href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = String(item.label);
        socialContainer.append(link);
      });
    }
  }

  // Payment enquiry: opens an email draft to praxia21@gmail.com for manual review.
  const paymentForm = $("paymentForm");
  if (paymentForm) {
    paymentForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = $("paymentStatus");
      const to = String(cfg.paymentContactEmail || "praxia21@gmail.com").trim();
      if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
        status.textContent = "The official PRAXIA payment contact email has not been configured. Please contact praxia21@gmail.com.";
        return;
      }
      const data = Object.fromEntries(new FormData(paymentForm).entries());
      const body = [
        "PRAXI payment verification request",
        `Student email: ${data.email}`,
        `Payment plan: ${data.plan}`,
        `Amount transferred: NGN ${data.amount}`,
        `Transfer reference: ${data.reference}`,
        `Transfer date: ${data.date}`,
        "",
        "I understand that this is a request for manual review. I will attach my transfer receipt to this email if required.",
        "Please confirm the payment only after independently checking the transaction."
      ].join("\n");
      const subject = encodeURIComponent("PRAXI payment verification request");
      window.location.href = `mailto:${encodeURIComponent(to)}?subject=${subject}&body=${encodeURIComponent(body)}`;
      status.textContent = `An email draft to ${to} should open. Review it, attach your receipt if required, and press Send. Your payment is not confirmed until the PRAXIA team verifies it.`;
    });
  }

  function isHttpUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:";
    } catch (_) {
      return false;
    }
  }
})();
=======
(() => {
  "use strict";
   const DEFAULT_WAITLIST_URL = "https://forms.gle/DHy6GSfFaqrkTQnP6";
  const DEFAULT_WHATSAPP_URL = "https://chat.whatsapp.com/L5VvHhLlQg7BJpgCGLiM5b";
  const DEFAULT_EMAIL = "praxia21@gmail.com";

  const cfg = window.PRAXI_CONFIG || {};
  const $ = (id) => document.getElementById(id);

  // Highlight active navigation link
  const currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll("#links a[href]").forEach((link) => {
    const href = (link.getAttribute("href") || "").split("#")[0].toLowerCase();
    if (href && href === currentPage && !link.classList.contains("btn")) {
      link.setAttribute("aria-current", "page");
    }
  });

  // Mobile navigation
  const menu = $("links");
  const toggle = $("hamb");
  const setMenuState = (open) => {
    if (!menu || !toggle) return;
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  };

  if (menu && toggle) {
    toggle.addEventListener("click", () => {
      setMenuState(!menu.classList.contains("open"));
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("click", (event) => {
      if (
        menu.classList.contains("open") &&
        !menu.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        setMenuState(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("open")) {
        setMenuState(false);
        toggle.focus();
      }
    });

    const desktopQuery = window.matchMedia("(min-width: 821px)");
    const handleViewportChange = (event) => {
      if (event.matches) setMenuState(false);
    };
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener("change", handleViewportChange);
    } else {
      desktopQuery.addListener(handleViewportChange);
    }
  }

  // Waitlist Google Form links across all pages
  if (isHttpUrl(cfg.waitlistFormUrl)) {
    document.querySelectorAll("[data-waitlist-link]").forEach((link) => {
      link.href = cfg.waitlistFormUrl;
    });
  }

  // WhatsApp group links across all pages
  if (isHttpUrl(cfg.whatsappGroup)) {
    document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
      link.href = cfg.whatsappGroup;
    });
  }

  // Live-class link
  const meetingLink = $("meetingLink");
  if (meetingLink && isHttpUrl(cfg.meetingUrl)) {
    meetingLink.href = cfg.meetingUrl;
    meetingLink.textContent = "Open live class link ↗";
    meetingLink.classList.remove("disabled-link");
    meetingLink.removeAttribute("aria-disabled");
  } else if (meetingLink) {
    meetingLink.addEventListener("click", (event) => event.preventDefault());
    meetingLink.setAttribute("aria-disabled", "true");
  }

  // Social links
  const socialContainer = $("socialLinks");
  if (socialContainer) {
    socialContainer.replaceChildren();
    const socials = Array.isArray(cfg.socials) ? cfg.socials : [];
    const validSocials = socials.filter((item) => item && item.label && isHttpUrl(item.url));
    if (!validSocials.length) {
      const note = document.createElement("span");
      note.className = "social-placeholder";
      note.textContent = "Official social media handles will be added here.";
      socialContainer.append(note);
    } else {
      validSocials.forEach((item) => {
        const link = document.createElement("a");
        link.href = new URL(item.url).href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = String(item.label);
        socialContainer.append(link);
      });
    }
  }

  // Payment enquiry: opens an email draft to praxia21@gmail.com for manual review.
  const paymentForm = $("paymentForm");
  if (paymentForm) {
    paymentForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = $("paymentStatus");
      const to = String(cfg.paymentContactEmail || "praxia21@gmail.com").trim();
      if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
        status.textContent = "The official PRAXIA payment contact email has not been configured. Please contact praxia21@gmail.com.";
        return;
      }
      const data = Object.fromEntries(new FormData(paymentForm).entries());
      const body = [
        "PRAXI payment verification request",
        `Student email: ${data.email}`,
        `Payment plan: ${data.plan}`,
        `Amount transferred: NGN ${data.amount}`,
        `Transfer reference: ${data.reference}`,
        `Transfer date: ${data.date}`,
        "",
        "I understand that this is a request for manual review. I will attach my transfer receipt to this email if required.",
        "Please confirm the payment only after independently checking the transaction."
      ].join("\n");
      const subject = encodeURIComponent("PRAXI payment verification request");
      window.location.href = `mailto:${encodeURIComponent(to)}?subject=${subject}&body=${encodeURIComponent(body)}`;
      status.textContent = `An email draft to ${to} should open. Review it, attach your receipt if required, and press Send. Your payment is not confirmed until the PRAXIA team verifies it.`;
    });
  }

  function isHttpUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:";
    } catch (_) {
      return false;
    }
  }
})();
>>>>>>> bb81bc17163e5ed8fffbb44a966b54d7a9114be3
