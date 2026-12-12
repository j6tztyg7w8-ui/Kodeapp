# Min kodeeditor

En kodeeditor for HTML, CSS og JavaScript som virker på iPad, også uten nett.
Den ligger på GitHub Pages og kan legges på Hjem-skjermen som en app (PWA).

## Filene

| Fil | Hva den gjør |
| --- | --- |
| `index.html` | Hele appen: HTML, CSS og JavaScript, delt i nummererte bolker |
| `sw.js` | Service workeren. Legger appens filer i et lager, så appen virker uten nett |
| `manifest.json` | Navn, farger og ikoner for Hjem-skjermen |
| `jshint.js` | JSHint 2.13.6, som finner feil i JavaScript |
| `ikon-192.png`, `ikon-512.png` | Ikonene |

Ingenting hentes fra nett. Alt appen trenger, ligger i disse filene.

## 1. Publiser på GitHub Pages

1. Logg inn på github.com og åpne repoet ditt (eller lag et nytt: **+** → **New repository**, velg **Public**).
2. Trykk **Add file** → **Upload files** og last opp alle filene over (også `README.md`).
3. Trykk **Commit changes**.
4. Gå til **Settings** → **Pages**. Under **Source** velger du **Deploy from a branch**, under **Branch** velger du **main** og **/ (root)**, og trykker **Save**.
5. Etter 1–2 minutter ligger appen på `https://<brukernavnet-ditt>.github.io/<repo-navnet>/`.

### Når du oppdaterer appen

Bytt versjonsnummeret øverst i `sw.js` hver gang du endrer en fil:

```js
const VERSJON = 'kodeeditor-v3';   // neste gang: 'kodeeditor-v4'
```

Uten dette fortsetter iPaden å vise den gamle versjonen fra lageret. Når en ny
versjon er lastet ned, viser appen beskjeden «En ny versjon av appen er klar»
med knappen **Last inn på nytt**.

Lager du en ny fil som appen selv trenger, må den også inn i listen `FILER` i `sw.js`.

## 2. Installer på iPad

1. Åpne adressen i **Safari**, med nett.
2. Trykk **Del**-knappen → **Legg til på Hjem-skjerm** → **Legg til**.
3. Åpne appen fra Hjem-skjermen én gang og vent noen sekunder, så filene blir lagret.

**Husk:** Appen på Hjem-skjermen har sin egen lagring, atskilt fra Safari.
Prosjekter du lager i Safari, dukker ikke opp i den installerte appen. Bruk
**Eksporter** og **Importer** for å flytte dem.

## 3. Lag snarveien «Lagre kode»

Knappen **Lagre i iCloud** legger hele prosjektet på utklippstavlen som en liste,
og åpner snarveien «Lagre kode». Listen ser slik ut:

```json
[
  { "mappe": "Handleliste", "filnavn": "index.html", "innhold": "<!doctype html>…" },
  { "mappe": "Handleliste", "filnavn": "app.js", "innhold": "const NOKKEL = …" }
]
```

Snarveien lagrer hver fil i `iCloud Drive/Webapper/<mappe>/` og overskriver filer
som finnes fra før.

Åpne **Snarveier**-appen, trykk **+** og legg til disse handlingene i denne
rekkefølgen (norsk navn, med engelsk navn i parentes):

1. **Hent utklippstavle** (Get Clipboard)
2. **Hent ordbok fra** (Get Dictionary from Input). Inndata: *Utklippstavle*.
   Fordi teksten er en liste, får du en liste med ordbøker, én per fil.
3. **Gjenta med hver** (Repeat with Each). Inndata: *Ordbok*.

   Inni gjentakelsen:

   1. **Hent ordbokverdi** (Get Dictionary Value): verdi for nøkkel `mappe` i *Gjentakelseselement* (Repeat Item).
   2. **Angi variabel** (Set Variable): kall den `Mappe`.
   3. **Hent ordbokverdi**: verdi for nøkkel `filnavn` i *Gjentakelseselement*.
   4. **Angi variabel**: kall den `Filnavn`.
   5. **Hent ordbokverdi**: verdi for nøkkel `innhold` i *Gjentakelseselement*.
   6. **Angi navn** (Set Name): gi *Ordbokverdi* navnet `Filnavn` (trykk på feltet og velg variabelen).
   7. **Arkiver fil** (Save File):
      - Slå av **Spør hvor du vil arkivere** (Ask Where to Save).
      - Velg mappen **iCloud Drive** som mål.
      - I **Undermappebane** (Subpath) skriver du `Webapper/`, setter inn variabelen `Mappe` og skriver `/` etter den.
      - Slå på **Overskriv hvis filen finnes** (Overwrite If File Exists).

4. Gi snarveien navnet **Lagre kode**, nøyaktig slik, med stor L og mellomrom.

Vil du komme automatisk tilbake til editoren etterpå, kan du legge til samme
siste steg som i treningsappen din, med editorens adresse.

**Test snarveien:** Lag et prosjekt i editoren, trykk **Lagre i iCloud** og sjekk
at filene dukker opp i Filer-appen under `iCloud Drive/Webapper/<prosjektnavn>/`.
Navnene på handlingene og feltene kan avvike litt mellom iPadOS-versjoner.

## 4. Test offline med flymodus

1. Åpne appen fra Hjem-skjermen **med nett** og vent noen sekunder.
2. Slå på **flymodus** (sveip ned fra øverste høyre hjørne).
3. Lukk appen helt: sveip opp fra bunnen og hold, så sveip appen bort.
4. Åpne appen igjen fra Hjem-skjermen.

Appen skal starte, og statusmerket skal vise **Offline**. Sjekk at disse virker:

- [ ] Prosjektoversikten viser prosjektene dine
- [ ] Et prosjekt åpnes, og koden vises med linjenumre
- [ ] Skriv `poen = 1;` i en `.js`-fil: linjen får rød bølgestrek
- [ ] **Kjør** viser resultatet, og konsollen viser meldinger
- [ ] Endringer er der etter at du har lukket og åpnet appen igjen

**Lagre i iCloud** trenger nett for at filene skal synkroniseres til iCloud, men
snarveien lagrer dem lokalt med en gang.

## Slik bruker du editoren

- **Kjør** (eller Cmd+Enter med tastatur) kjører HTML-filen du ser på, ellers `index.html`.
  Filer som `index.html` peker på med `<link href="style.css">` og
  `<script src="app.js">`, limes inn automatisk. `fetch('data.json')` henter filen
  fra prosjektet, og lenker til andre HTML-filer i prosjektet virker.
- **Live**-bryteren ved siden av Kjør: når den er på, kjøres koden automatisk
  ett sekund etter at du har sluttet å skrive, uansett hvilken fil i prosjektet
  du endrer. Appen husker om bryteren var på eller av til neste gang.
- **Konsollen** viser `console.log`, feil og filer som mangler. Trykk på `app.js:12`
  for å hoppe til linjen.
- **Problemer** viser feil (røde) og advarsler (gule) mens du skriver.
- **Smarte anførselstegn** (“ ” „ « » ‘ ’) rettes automatisk når du trykker Kjør.
  Tips: slå av *Smart tegnsetting* under Innstillinger → Generelt → Tastatur.
- **Tab** setter inn to mellomrom. **Enter** beholder innrykket fra linjen over.
- **⋯** på fanen du ser på: gi filen nytt navn eller slett den.
- På prosjektkortene: endre status, gi nytt navn, **eksporter** (sikkerhetskopi som
  én `.json`-fil) og slett. **Importer** øverst henter en slik fil inn igjen. Den
  tar også imot listen fra «Lagre i iCloud».

## Det forhåndsvisningen ikke kan

- **Service worker og manifest** i appene dine kan ikke testes i forhåndsvisningen.
  Konsollen sier fra når appen prøver å registrere en service worker. Test med ekte
  filer på GitHub Pages.
- **localStorage deles** med editoren. Editoren bruker bare nøkler som starter med
  `kodeeditor:`, og prosjektene ligger i IndexedDB, så appene dine kan ikke ødelegge dem.
  Gi gjerne appene dine sitt eget prefiks, som `minliste:` i malen.
- **Bilder** og andre filer som ikke er tekst, kan ikke legges i et prosjekt.

## Feilsøking

| Problem | Mulig årsak |
| --- | --- |
| Gammel versjon vises | Du har glemt å bytte `VERSJON` i `sw.js`, eller GitHub Pages er ikke ferdig. Vent et minutt og åpne appen på nytt. |
| Appen starter ikke offline | En fil i `FILER` i `sw.js` er stavet feil, så hele lagringen feilet. Eller du åpnet ikke appen med nett først. |
| «jshint.js mangler» i Problemer | `jshint.js` ligger ikke i samme mappe som `index.html`. |
| Lagre i iCloud gjør ingenting | Snarveien heter ikke nøyaktig «Lagre kode». |
| Prosjektene er borte | Safari og Hjem-skjerm-appen har hver sin lagring. Ta jevnlig sikkerhetskopi med Eksporter. |
