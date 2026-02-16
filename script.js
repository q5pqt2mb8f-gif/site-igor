(function () {
  const menuBtn = document.getElementById("menuBtn");
  const menuNav = document.getElementById("menuNav");

  if (menuBtn && menuNav) {
    menuBtn.addEventListener("click", () => {
      const open = menuNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    menuNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        menuNav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const data = new FormData(form);
      const nome = (data.get("nome") || "").toString().trim();
      const telefone = (data.get("telefone") || "").toString().trim();
      const email = (data.get("email") || "").toString().trim();
      const mensagem = (data.get("mensagem") || "").toString().trim();

      const texto =
`Olá, Igor.

Meu nome: ${nome}
WhatsApp (opcional): ${telefone}
E-mail: ${email}

Mensagem:
${mensagem}`;

      navigator.clipboard.writeText(texto).then(() => {
        alert("Mensagem copiada! Agora cole no WhatsApp ou no e-mail para enviar.");
        form.reset();
      }).catch(() => {
        prompt("Copie a mensagem abaixo (Ctrl+C):", texto);
      });
    });
  }
})();
