document.addEventListener("DOMContentLoaded", () => {
  const burger = document.querySelector("[data-burger]");
  const mobileNav = document.querySelector("[data-mobile-nav]");
  if (burger && mobileNav) {
    burger.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  const reveals = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Offer-strip stagger
  const offerItems = document.querySelectorAll(".offer-grid > div");
  if (offerItems.length && !reduceMotion) {
    offerItems.forEach((el, i) => {
      el.style.transitionDelay = `${i * 40}ms`;
    });
  }

  document.querySelectorAll("[data-lead-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      let status = form.querySelector("[data-form-status]");
      if (!status) {
        status = document.createElement("p");
        status.className = "form-status";
        status.setAttribute("data-form-status", "");
        status.setAttribute("role", "status");
        form.appendChild(status);
      }
      if (btn) {
        btn.disabled = true;
        btn.textContent = "Заявка принята";
      }
      status.textContent =
        "Заявка принята в браузере. Менеджер свяжется в рабочее время (цель — КП за 2 часа). Это демо: заявка на сервер не отправляется.";
      status.classList.add("is-visible");
      form.reset();
    });
  });

  // Prefill model from query on contacts
  const params = new URLSearchParams(window.location.search);
  const model = params.get("model");
  if (model) {
    const modelField = document.querySelector('[name="model"]');
    if (modelField) modelField.value = model;
  }
});
