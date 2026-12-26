/* =========================================================
   SERVICE WORKER (sw.js) – FUNCIONAMENTO 100% OFFLINE
   Guarda os arquivos essenciais na memória do celular para
   que o app abra mesmo sem sinal de internet.
   ========================================================= */
const NOME_CACHE = "alerta-raposos-v2";

const ARQUIVOS_PARA_SALVAR = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./manifest.json",
  "./icon.svg"
];

// 1. Instalação: baixa e guarda os arquivos no cache
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(NOME_CACHE).then((cache) => {
      return cache.addAll(ARQUIVOS_PARA_SALVAR);
    })
  );
  self.skipWaiting();
});

// 2. Ativação: limpa caches antigos se você atualizar a versão
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((chaves) => {
      return Promise.all(
        chaves
          .filter((chave) => chave !== NOME_CACHE)
          .map((chave) => caches.delete(chave))
      );
    })
  );
  self.clients.claim();
});

// 3. Interceptação: se estiver sem internet, entrega do cache
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((respostaCache) => {
      return respostaCache || fetch(event.request);
    })
  );
});
