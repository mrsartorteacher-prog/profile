/* ===========================
   Utilities & DOM elements
   =========================== */
const el = id => document.getElementById(id);

const socialBtn = el('socialBtn');
const profileDetails = el('profileDetails');
const currentTimeEl = el('currentTime');
const greetEl = el('greet');
const semanaEl = el('semana');

/* ===========================
   Time & greeting (showTime)
   =========================== */
function showTime() {
  const options = {
    timeZone: "America/Sao_Paulo",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    day: "2-digit",
    month: "long",
    year: "numeric"
  };
  currentTimeEl.textContent = new Date().toLocaleString("pt-BR", options);
}

function updateGreeting() {
  const h = new Date().getHours();
  if (h < 12) greetEl.textContent = "Bom dia!";
  else if (h < 18) greetEl.textContent = "Boa tarde!";
  else greetEl.textContent = "Boa noite!";
}

function updateWeekday() {
  const names = ["domingo","segunda-feira","terça-feira","quarta-feira","quinta-feira","sexta-feira","sábado"];
  semanaEl.textContent = "Hoje é: " + names[new Date().getDay()];
}

/* initialize time-related things */
showTime();
updateGreeting();
updateWeekday();
setInterval(showTime, 1000); // atualiza relógio a cada segundo

/* ===========================
   "Social" button behavior
   =========================== */
function loadProfileDetails() {
  // Conteúdo estático - pode ser transformado para fetch/ajax futuramente
  profileDetails.innerHTML = `
    <table class="tabela" aria-hidden="false">
      <tbody>
        <tr><td></td><td></td></tr>
        <tr><td>relacionamento:</td><td> </td></tr>
        <tr><td>aniversário:</td><td>07 fevereiro</td></tr>
        <tr><td>idade:</td><td> </td></tr>
        <tr><td>interesses:</td><td>networking, amizades, portfólio</td></tr>
        <tr><td>quem eu sou:</td><td>programador, fã de Star Wars, Doctor Who, Harry Potter e lore de jogos.</td></tr>
        <tr><td>filhos:</td><td>não</td></tr>
        <tr><td>etnia:</td><td>pardo</td></tr>
        <tr><td>humor:</td><td>curioso / extravagante</td></tr>
        <tr><td>orientação sexual:</td><td> </td></tr>
        <tr><td>estilo:</td><td>interiorano</td></tr>
        <tr><td>fumo:</td><td>não</td></tr>
        <tr><td>bebo:</td><td>socialmente</td></tr>
        <tr><td>PETS:</td><td>sim</td></tr>
        <tr><td>moro:</td><td> </td></tr>
        <tr><td>cidade natal:</td><td>São Paulo</td></tr>
        <tr><td>página web:</td><td>—</td></tr>
        <tr><td>paixões:</td><td>ciência</td></tr>
        <tr><td>esporte:</td><td> </td></tr>
        <tr><td>atividades:</td><td>programar</td></tr>
      </tbody>
    </table>
  `;

  // Ajuste visual: atualizar cores via classe (em vez de style inline)
  profileDetails.classList.add('loaded');
}

/* attach handler */
if (socialBtn) {
  socialBtn.addEventListener('click', loadProfileDetails);
}

/* ===========================
   Calculator utilities (kept modular)
   Note: not wired to UI in this refactor,
   but preserved and exported to window
   for future usage.
   =========================== */
function somar(a,b){ return a + b; }
function subtrair(a,b){ return a - b; }
function multiplicar(a,b){ return a * b; }
function dividir(a,b){ return (b === 0) ? NaN : a / b; }
function exponencial(a,b){ return a ** b; }

function executarOperacao(a, b, operIndex) {
  const ops = [somar, subtrair, multiplicar, dividir, exponencial];
  const fn = ops[operIndex] || exponencial;
  return fn(a,b);
}

/* Export calculator to global if developer wants to use from console */
window.calc = { somar, subtrair, multiplicar, dividir, exponencial, executarOperacao };

/* ===========================
   simulation new profile photo
   =========================== */
const changePhotoBtn = document.getElementById("changePhotoBtn");
const newPhotoUrl = document.getElementById("newPhotoUrl");
const profileImg = document.querySelector(".profile-img");

if (changePhotoBtn && newPhotoUrl && profileImg) {
  changePhotoBtn.addEventListener("click", () => {
    const url = newPhotoUrl.value.trim();

    if (!url) {
      alert("Insira uma URL válida.");
      return;
    }

    // changes the photo temporarily
    profileImg.src = url;

    // feedback (optional)
    changePhotoBtn.textContent = "foto atualizada!";
    setTimeout(() => {
      changePhotoBtn.textContent = "trocar foto";
    }, 1500);
  });
}

/* ===========================
   simulation new profile name
   =========================== */
const changeNameBtn = document.getElementById("changeNameBtn");
const newProfileName = document.getElementById("newProfileName");

const nameHeading = document.getElementById("profile-heading"); // <h2>
const nameTitle = document.querySelector(".page-title");        // <h1>

if (changeNameBtn && newProfileName && nameHeading && nameTitle) {
  changeNameBtn.addEventListener("click", () => {
    const novoNome = newProfileName.value.trim();

    if (!novoNome) {
      alert("Digite um nome válido.");
      return;
    }

    // changes just DOM. Resets when page refresh
    nameHeading.textContent = novoNome;
    nameTitle.textContent = novoNome;

    // feedback
    changeNameBtn.textContent = "nome atualizado!";
    setTimeout(() => {
      changeNameBtn.textContent = "trocar nome";
    }, 1500);
  });
}
