// Sistema de troca de seções
function showSection(sectionName) {
  // Esconder todas as seções
  document.querySelectorAll("section[data-section]").forEach((section) => {
    section.classList.remove("active");
  });

  // Mostrar a seção selecionada
  const activeSection = document.querySelector(`section[data-section="${sectionName}"]`);
  if (activeSection) {
    activeSection.classList.add("active");
  }
}

// Inicializar com a seção home visível
showSection("home");

// Menu hamburger
const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    menu.classList.toggle("active");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", (event) => {
      // Fechar o menu
      menu.classList.remove("active");

      // Pegar a seção do atributo href
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        event.preventDefault();
        const sectionName = href.substring(1);
        showSection(sectionName);
      }
    });
  });
}

const form = document.querySelector(".contact-form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    /*
      Este formulário ainda não envia e-mail sozinho.
      Opções para ativar depois:
      1. FormSubmit
      2. EmailJS
      3. Netlify Forms
      4. Backend em PHP/Node
      5. Envio para WhatsApp
    */

    alert("Mensagem registrada. Configure o envio real no main.js ou no backend.");
    form.reset();
  });
}
