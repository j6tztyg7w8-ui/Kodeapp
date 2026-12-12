// =====================================================================
// SERVICE WORKER
// Denne filen kjører i bakgrunnen på iPaden. Første gang du åpner appen,
// legger den alle appens filer i et lager (cache). Etterpå svarer den
// med filene fra lageret, så appen virker uten nett.
// =====================================================================

// VERSJON: bytt tallet hver gang du endrer en av filene under,
// for eksempel fra 'kodeeditor-v3' til 'kodeeditor-v4'.
// Da henter iPaden de nye filene og sletter det gamle lageret.
const VERSJON = 'kodeeditor-v3';

// Alle filene appen trenger. Lager du en ny fil som appen bruker,
// må den inn her. Er ett navn stavet feil, feiler hele lagringen.
const FILER = [
  './',
  'index.html',
  'manifest.json',
  'jshint.js',
  'ikon-192.png',
  'ikon-512.png'
];

// 1. INSTALLERING: legg alle filene i lageret
self.addEventListener('install', (hendelse) => {
  hendelse.waitUntil(
    caches.open(VERSJON).then((lager) => lager.addAll(FILER))
  );
  // Ta i bruk den nye versjonen med en gang, uten å vente
  self.skipWaiting();
});

// 2. AKTIVERING: slett lagre fra gamle versjoner
self.addEventListener('activate', (hendelse) => {
  hendelse.waitUntil(
    caches.keys().then((alleNavn) => {
      const gamle = alleNavn.filter((navn) => navn !== VERSJON);
      return Promise.all(gamle.map((navn) => caches.delete(navn)));
    })
  );
  // Styr sider som allerede er åpne
  self.clients.claim();
});

// 3. HENTING: svar fra lageret først. Bare hvis filen mangler, går vi på nett.
self.addEventListener('fetch', (hendelse) => {
  const foresporsel = hendelse.request;

  // Vi bryr oss bare om vanlige henteforespørsler (GET) til vårt eget nettsted
  if (foresporsel.method !== 'GET') return;
  if (new URL(foresporsel.url).origin !== self.location.origin) return;

  hendelse.respondWith(
    // ignoreSearch: «index.html?v=3» finner også «index.html» i lageret
    caches.match(foresporsel, { ignoreSearch: true }).then((svar) => {
      if (svar) return svar;
      return fetch(foresporsel);
    })
  );
});
