/* =========================================================
   1. DADOS DO FAROL DE RISCO E GUIA PET DINÂMICO
   Aqui centralizamos as mensagens de cada nível para facilitar
   manutenção e validação com a Defesa Civil.
   ========================================================= */
const NIVEIS = {
  normal: {
    titulo: "✅ NORMAL",
    classe: "normal",
    mensagem:
      "Rio das Velhas dentro da normalidade. Monitoramento preventivo ativo em Raposos e nas cidades vizinhas mais altas (Rio Acima, Itabirito e Nova Lima).",
    dicaCao:
      "Coleira com placa de identificação e guia sempre em local de fácil acesso.",
    dicaGato:
      "Caixa de transporte montada e acessível dentro de casa."
  },
  atencao: {
    titulo: "⚠️ ATENÇÃO",
    classe: "atencao",
    mensagem:
      "Chuvas moderadas ou elevação nas cabeceiras. Evite circular perto da margem e fique atento aos avisos oficiais.",
    dicaCao:
      "Mantenha o cão em local coberto e seguro. Separe ração, água e documentos de vacinação.",
    dicaGato:
      "Feche janelas e rotas de fuga. Mantenha o gato dentro de casa perto da caixa de transporte."
  },
  alerta: {
    titulo: "🔶 ALERTA",
    classe: "alerta",
    mensagem:
      "Risco real de transbordamento. Prepare sua família, desligue aparelhos elétricos próximos ao chão e planeje a ida para um abrigo se necessário.",
    dicaCao:
      "NUNCA deixe o cão preso em correntes ou no quintal. Deixe a guia pronta para sair rapidamente.",
    dicaGato:
      "Coloque o gato na caixa de transporte fechada com um pano com cheiro de casa para acalmá-lo."
  },
  inundacao: {
    titulo: "🚨 INUNDAÇÃO – SAIA AGORA",
    classe: "inundacao",
    mensagem:
      "Situação crítica. Saia imediatamente de áreas de risco, evite atravessar ruas alagadas e acione 199 (Defesa Civil) ou 193 (Bombeiros).",
    dicaCao:
      "Leve o cão sempre na guia ao se deslocar para o abrigo. Nunca o deixe para trás.",
    dicaGato:
      "Transporte o gato exclusivamente em caixa fechada e segura. Em pânico, gatos fogem com facilidade."
  }
};

// Guarda o nível atual para usar no texto do WhatsApp
let nivelAtual = "normal";

/* =========================================================
   2. TROCA DE TELAS (PAINEL, ABRIGOS, PETS, CADASTRO)
   ========================================================= */
function abrirTela(idTela) {
  const telas = document.querySelectorAll(".tela");
  telas.forEach((tela) => {
    tela.classList.remove("ativa");
  });

  const telaSelecionada = document.getElementById(idTela);
  if (telaSelecionada) {
    telaSelecionada.classList.add("ativa");
  }
}

/* =========================================================
   3. MUDAR NÍVEL DO FAROL E ATUALIZAR GUIA PET
   ========================================================= */
function mudarNivel(nivel) {
  const dados = NIVEIS[nivel];
  if (!dados) return;

  nivelAtual = nivel;

  // Atualiza cartão principal no Painel
  const cartao = document.getElementById("cartao-status");
  cartao.className = `cartao-status ${dados.classe}`;

  document.getElementById("status-titulo").textContent = dados.titulo;
  document.getElementById("status-mensagem").textContent = dados.mensagem;

  // Atualiza automaticamente as orientações na aba Pets
  document.getElementById("dica-cao").textContent = dados.dicaCao;
  document.getElementById("dica-gato").textContent = dados.dicaGato;
}

/* =========================================================
   4. MODO IDOSO (A+) COM MEMÓRIA LOCAL
   ========================================================= */
function alternarModoIdoso() {
  const ativo = document.body.classList.toggle("modo-idoso");
  const botao = document.getElementById("btn-fonte");
  botao.textContent = ativo ? "A-" : "A+";

  // Salva a preferência apenas no aparelho (localStorage)
  localStorage.setItem("modoIdoso", ativo ? "sim" : "nao");
}

/* =========================================================
   5. COMPARTILHAR ALERTA NO WHATSAPP
   ========================================================= */
function compartilharWhatsApp() {
  const dados = NIVEIS[nivelAtual];
  const texto =
    `Alerta Rio das Velhas (Raposos/MG) - Nível: ${dados.titulo}\n` +
    `${dados.mensagem}\n` +
    `Emergência: 199 (Defesa Civil) | 193 (Bombeiros)`;

  const url = `https://wa.me/?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank");
}

/* =========================================================
   6. CADASTRO LOCAL (LGPD - SEM ENVIAR DADOS PARA SERVIDOR)
   ========================================================= */
function salvarPreferencias() {
  const bairro = document.getElementById("select-bairro").value;
  const temPet = document.getElementById("check-pet").checked;

  localStorage.setItem("bairroRaposos", bairro);
  localStorage.setItem("temPet", temPet ? "sim" : "nao");

  const msg = document.getElementById("msg-salvo");
  msg.textContent = "Preferências salvas com segurança apenas neste aparelho!";
}

/* =========================================================
   7. CARREGAR PREFERÊNCIAS SALVAS AO ABRIR O APP
   ========================================================= */
window.addEventListener("DOMContentLoaded", () => {
  // Restaura Modo Idoso
  if (localStorage.getItem("modoIdoso") === "sim") {
    document.body.classList.add("modo-idoso");
    document.getElementById("btn-fonte").textContent = "A-";
  }

  // Restaura bairro e pet
  const bairroSalvo = localStorage.getItem("bairroRaposos");
  if (bairroSalvo) {
    document.getElementById("select-bairro").value = bairroSalvo;
  }

  if (localStorage.getItem("temPet") === "sim") {
    document.getElementById("check-pet").checked = true;
  }
});

/* =========================================================
   8. REGISTRAR SERVICE WORKER (MODO OFFLINE / PWA)
   ========================================================= */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then(() => console.log("Service Worker registrado com sucesso!"))
      .catch((erro) => console.log("Erro ao registrar Service Worker:", erro));
  });
}