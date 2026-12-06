# isa design · Portfolio

Sito one page del portfolio di **isa design**: branding, web design e identità visiva.

HTML, CSS e JavaScript puri, senza dipendenze né build. Basta caricare la cartella su GitHub e attivare GitHub Pages.

## Struttura

```
index.html            la pagina
css/style.css         stile, palette e versione smartphone
js/main.js            slideshow, macchina da scrivere, animazioni, galleria popup
assets/brand/         logo, favicon, immagine per i social
assets/img/           foto di Isabel
assets/img/projects/  immagini dei progetti (pNN-MM.webp grande, -sm.webp piccola)
.nojekyll             dice a GitHub Pages di pubblicare i file così come sono
```

## Pubblicare su GitHub Pages

1. Su github.com crea un nuovo repository, per esempio `isa-design-portfolio`.
2. Clicca **Add file → Upload files** e trascina **il contenuto** di questa cartella (non la cartella stessa), poi **Commit changes**.
3. Vai su **Settings → Pages**. In *Build and deployment* scegli **Deploy from a branch**, branch `main`, cartella `/ (root)`, e salva.
4. Dopo un minuto il sito è online su `https://TUO-UTENTE.github.io/isa-design-portfolio/`.

Per un dominio tuo (per esempio `isadesign.it`), inseriscilo in **Settings → Pages → Custom domain**.

## Modificare i contenuti

- **Bio completa**: in `index.html`, sezione `id="chi-sono"`, i tre paragrafi `<p class="reveal">`.
- **Bio corta (macchina da scrivere)**: in `index.html` cerca `data-type="…"` e cambia il testo (anche nello `<span class="sr-only">` subito dopo).
- **Contatti**: sezione `id="contatti"` in fondo a `index.html`.
- **Aggiungere un progetto**: copia un blocco `<li class="card …">`, metti le immagini in `assets/img/projects/` e aggiorna `data-gallery` con la lista dei file.
- **Slideshow**: le immagini `<img class="slide">` nella sezione `hero`. Il tempo tra le slide è in `js/main.js` (`3800` ms).
- **Colori**: le variabili all'inizio di `css/style.css` (`--lilac`, `--plum`…).

## Accessibilità e prestazioni

- Immagini in WebP con versione piccola per le card e caricamento lazy.
- Navigazione da tastiera nella galleria (frecce, Esc) e swipe su smartphone.
- Se il dispositivo chiede di ridurre le animazioni, il sito le disattiva.
