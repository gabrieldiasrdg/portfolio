// Contatos
const email = "gabrieldiasrodrigues04@gmail.com";
const contacts = [
  { label: "E-mail", detail: email, url: `mailto:${email}` },
  { label: "GitHub", detail: "@gabrieldiasrdg", url: "https://github.com/gabrieldiasrdg" },
  { label: "LinkedIn", detail: "Gabriel Dias Rodrigues", url: "https://www.linkedin.com/in/gabriel-dias-rodrigues-06372a351/" },
  { label: "Instagram", detail: "@gabrieldias_dev", url: "https://www.instagram.com/gabrieldias_dev/" }
];
const contactList = document.querySelector("#contact-list");
contacts.forEach(({ label, detail, url }) => {
  const link = document.createElement("a");
  link.className = "contact-link";
  link.href = url;
  if (!url.startsWith("mailto:")) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `${label}: ${detail} (abre em nova aba)`);
  }
  const title = document.createElement("span");
  title.className = "contact-label";
  title.textContent = label;
  const description = document.createElement("span");
  description.className = "contact-detail";
  description.textContent = detail;
  link.append(title, description);
  contactList.append(link);
});
document.querySelector("#year").textContent = new Date().getFullYear();

// Copiar e-mail
document.querySelector("#copy-email").addEventListener("click", async () => {
  const status = document.querySelector("#copy-status");
  try {
    await navigator.clipboard.writeText(email);
    status.textContent = "E-mail copiado.";
  } catch {
    status.textContent = `Meu e-mail: ${email}`;
  }
});

// Menu móvel
const mobileMenu = document.querySelector("#menu");
const menuToggle = document.querySelector(".navbar-toggler");
const navLinks = document.querySelectorAll("#menu .nav-link");
function setMenuOpen(open) {
  mobileMenu.classList.toggle("show", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}
menuToggle.addEventListener("click", () => setMenuOpen(!mobileMenu.classList.contains("show")));
navLinks.forEach(link => link.addEventListener("click", () => setMenuOpen(false)));
window.matchMedia("(min-width: 992px)").addEventListener("change", () => setMenuOpen(false));
mobileMenu.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

// Navegação ativa
const sections = [...document.querySelectorAll("main section[id]")];
let navigationPending = false;
function updateNavigation() {
  const offset = document.querySelector(".site-header").offsetHeight + 32;
  let current = sections[0].id;
  sections.forEach(section => {
    if (section.getBoundingClientRect().top <= offset) current = section.id;
  });
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
    current = sections[sections.length - 1].id;
  }
  navLinks.forEach(link => {
    const target = link.getAttribute("href");
    const active = target === `#${current}` || (target === "#contact-form" && current === "contato");
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  navigationPending = false;
}
window.addEventListener("scroll", () => {
  if (!navigationPending) {
    navigationPending = true;
    window.requestAnimationFrame(updateNavigation);
  }
}, { passive: true });
window.addEventListener("resize", updateNavigation);
window.addEventListener("load", updateNavigation);
updateNavigation();

// Formulário
const projectForm = document.querySelector("#contact-form");
const projectStatus = document.querySelector("#form-status");
const submitButton = projectForm.querySelector('button[type="submit"]');
const nameInput = document.querySelector("#contact-name");
const descriptionInput = document.querySelector("#contact-description");
let sendingProject = false;

function showFormStatus(message, state) {
  projectStatus.textContent = message;
  projectStatus.dataset.state = state;
  projectStatus.hidden = false;
}

projectForm.addEventListener("input", event => {
  if (!event.target.matches("input, textarea")) return;
  event.target.setCustomValidity("");
  projectStatus.hidden = true;
});

projectForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (sendingProject) return;
  nameInput.setCustomValidity(nameInput.value.trim().length < 2 ? "Informe seu nome com pelo menos dois caracteres." : "");
  descriptionInput.setCustomValidity(descriptionInput.value.trim().length < 20 ? "Descreva seu projeto com pelo menos 20 caracteres." : "");
  if (!projectForm.reportValidity()) return;
  if (projectForm.elements.namedItem("_honey").value) return;

  const payload = Object.fromEntries(new FormData(projectForm));
  for (const key of ["nome", "email", "telefone", "projeto"]) payload[key] = payload[key].trim();
  payload._url = window.location.href.split("#")[0];
  const fields = projectForm.querySelectorAll('input:not([type="hidden"]), textarea');
  const originalButton = submitButton.innerHTML;
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 25000);
  sendingProject = true;
  submitButton.disabled = true;
  fields.forEach(field => field.disabled = true);
  submitButton.textContent = "Enviando…";
  projectForm.setAttribute("aria-busy", "true");
  showFormStatus("Enviando sua mensagem…", "pending");

  try {
    const endpoint = projectForm.action.replace("formsubmit.co/", "formsubmit.co/ajax/");
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    const result = await response.json();
    if (!response.ok || ![true, "true"].includes(result.success)) throw new Error("Envio não confirmado");
    const activationPending = /activat|confirm.*email|verify.*email/i.test(String(result.message || ""));
    showFormStatus(activationPending
      ? "Mensagem recebida pelo serviço. O endereço de contato ainda está em ativação."
      : "Mensagem enviada com sucesso! Obrigado pelo contato.", activationPending ? "pending" : "success");
    projectForm.reset();
  } catch (error) {
    showFormStatus(error.name === "AbortError"
      ? "O serviço demorou para responder e não foi possível confirmar o envio. Seus dados foram mantidos; aguarde antes de tentar novamente."
      : "Não foi possível confirmar o envio. Seus dados foram mantidos. Tente novamente ou use o e-mail nos contatos abaixo.", "error");
  } finally {
    window.clearTimeout(timeout);
    sendingProject = false;
    submitButton.disabled = false;
    fields.forEach(field => field.disabled = false);
    submitButton.innerHTML = originalButton;
    projectForm.removeAttribute("aria-busy");
    projectStatus.focus();
  }
});
