(function () {
  const PHONE = "3925967532";
  const PHONE_INTL = "+393925967532";

  function buildWhatsAppLink(text) {
    const encoded = encodeURIComponent(text);
    return `https://wa.me/39${PHONE}?text=${encoded}`;
  }

  // Imposta link WhatsApp con messaggio precompilato su tutti i bottoni con data-wa
  const waButtons = document.querySelectorAll("[data-wa]");
  waButtons.forEach(btn => {
    const service = btn.getAttribute("data-service") || "informazioni";
    const msg =
      `Ciao, vorrei un preventivo per: ${service}.\n` +
      `Zona (Arezzo/Firenze): \n` +
      `Indirizzo: \n` +
      `Dettagli (volume/materiale/piani/ascensore): \n` +
      `Foto (se disponibili): `;
    btn.setAttribute("href", buildWhatsAppLink(msg));
    btn.setAttribute("target", "_blank");
    btn.setAttribute("rel", "noopener");
  });

  // Imposta link tel su tutti i bottoni con data-tel
  const telButtons = document.querySelectorAll("[data-tel]");
  telButtons.forEach(btn => {
    btn.setAttribute("href", `tel:${PHONE_INTL}`);
  });

  // Evidenzia pagina corrente nella navbar
  const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".navlink").forEach(a => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (href === path) a.classList.add("active");
  });
})();
