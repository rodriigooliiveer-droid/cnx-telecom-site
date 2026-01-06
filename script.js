(() => {
  // WhatsApp (link com 55, mas sem mostrar +55 no site)
  const WHATSAPP_NUMBER = "556434048181";
  const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
  const WHATSAPP_MSG = encodeURIComponent(
    "Olá! Quero assinar a internet fibra da CNX Telecom. Pode verificar disponibilidade no meu endereço?"
  );

  function waLink() {
    return `${WHATSAPP_URL}?text=${WHATSAPP_MSG}`;
  }

  // Botões de assinar / falar
  const assinarButtons = document.querySelectorAll(".js-assinar");
  assinarButtons.forEach(btn => btn.setAttribute("href", waLink()));

  const btnAssinarTop = document.getElementById("btnAssinarTop");
  const btnAssinarHero = document.getElementById("btnAssinarHero");
  const floatingAssinar = document.getElementById("floatingAssinar");
  [btnAssinarTop, btnAssinarHero, floatingAssinar].forEach(el => {
    if (el) el.setAttribute("href", waLink());
  });

  const btnDisponibilidade = document.getElementById("btnDisponibilidade");
  if (btnDisponibilidade) btnDisponibilidade.setAttribute("href", waLink());

  const btnFalar = document.getElementById("btnFalar");
  if (btnFalar) btnFalar.setAttribute("href", waLink());

  const btnAjuda = document.getElementById("btnAjuda");
  if (btnAjuda) btnAjuda.setAttribute("href", waLink());

  // Scroll suave
  document.querySelectorAll("[data-scroll]").forEach(a => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (!target) return;

      const topbar = document.querySelector(".topbar");
      const offset = topbar ? topbar.offsetHeight + 10 : 10;

      const y = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    });
  });

  // Modal da galeria (estrutura)
  const modal = document.getElementById("imgModal");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");

  function openModal(src, title) {
    if (!modal || !modalImg) return;
    modalImg.src = src;
    modalImg.alt = title || "Imagem";
    if (modalTitle) modalTitle.textContent = title || "Imagem";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (modalImg) modalImg.src = "";
  }

  document.querySelectorAll(".galleryCard").forEach(card => {
    card.addEventListener("click", () => {
      const img = card.getAttribute("data-img");
      const title = card.getAttribute("data-title");
      if (img) openModal(img, title);
    });
  });

  if (modal) {
    modal.addEventListener("click", (e) => {
      const t = e.target;
      if (t && t.hasAttribute("data-close")) closeModal();
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Mostrar/ocultar CTA flutuante conforme rolagem (fica mais “premium”)
  const floatBtn = document.getElementById("floatingAssinar");
  function handleFloat() {
    if (!floatBtn) return;
    const showAfter = 220;
    if (window.scrollY > showAfter) {
      floatBtn.style.opacity = "1";
      floatBtn.style.pointerEvents = "auto";
      floatBtn.style.transform = "translateY(0)";
    } else {
      floatBtn.style.opacity = "0";
      floatBtn.style.pointerEvents = "none";
      floatBtn.style.transform = "translateY(6px)";
    }
  }
  if (floatBtn) {
    floatBtn.style.transition = "opacity .2s ease, transform .2s ease";
    handleFloat();
    window.addEventListener("scroll", handleFloat, { passive: true });
  }
})();
