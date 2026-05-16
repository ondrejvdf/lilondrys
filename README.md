# Praha 2030: Chytrá městská mobilita

Moderní statická webová prezentace pro předmět **Webové technologie (2. ročník)**. Tématem projektu je chytrá a udržitelná mobilita v Praze: MHD, cyklodoprava, pěší přesuny, datové plánování a přístupnost.

Živý web: `https://uzivatel.github.io/praha-2030-mobilita/`  
Repozitář: `https://github.com/uzivatel/praha-2030-mobilita`

> Před odevzdáním nahraďte `uzivatel` skutečným GitHub jménem a aktualizujte URL v `index.html`, `robots.txt`, `sitemap.xml` a tomto README.

## Použité technologie

- HTML5 se sémantickými landmarky: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`
- CSS3: custom properties, Flexbox, CSS Grid, mobile-first media queries, `prefers-reduced-motion`
- Vanilla JavaScript ES6+: DOM API, `IntersectionObserver`, `FormData`, klientská validace
- Optimalizace obrázků: mobilní WebP varianta a kvalitnější desktopový PNG zdroj
- IDE: Visual Studio Code / libovolné IDE, doplňte vlastní verzi
- AI nástroje: Codex pro návrh struktury, texty, kontrolu optimalizací a vygenerování hero obrázku

## Adresářová Struktura

```text
.
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── img/
│   │   ├── smart-mobility-hero.png
│   │   ├── smart-mobility-hero.webp
│   │   └── smart-mobility-hero-small.webp
│   └── js/
│       └── main.js
├── docs/
│   └── screenshots/
├── index.html
├── robots.txt
├── sitemap.xml
└── README.md
```

## Technický Rozbor Optimalizací

### 1. Performance

Rychlý web minimalizuje množství přenášených dat, používá vhodné formáty obrázků, načítá kritické zdroje přednostně a neblokuje vykreslení zbytečným JavaScriptem. Hero obrázek je nejdůležitější vizuál nad ohybem, proto je přednačtený. Desktop používá ostřejší PNG zdroj, mobil menší WebP variantu.

```html
<link rel="preload" as="image" href="assets/img/smart-mobility-hero.png">
<script src="assets/js/main.js" defer></script>
```

`preload` zrychluje načtení hlavního obrázku a `defer` zajistí, že JavaScript neblokuje parsování HTML.

### 2. SEO

SEO stojí na srozumitelném obsahu, semantice, titulku, meta popisu, kanonické URL, indexovatelném obsahu a pomocných souborech pro vyhledávače. Projekt obsahuje `robots.txt`, `sitemap.xml` a strukturovaná data typu `WebSite`.

```html
<meta name="description" content="Moderní webová prezentace Praha 2030 ukazuje, jak může chytrá mobilita zrychlit MHD, zklidnit ulice a snížit emise.">
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Praha 2030: Chytrá městská mobilita"
  }
</script>
```

Meta popis zlepšuje náhled ve výsledcích vyhledávání a JSON-LD předává vyhledávačům strukturované informace.

### 3. Accessibility

Přístupnost znamená, že web lze ovládat klávesnicí, přečíst čtečkou obrazovky a používat s dostatečným kontrastem. Web používá skip link, viditelný focus, smysluplné alt texty, nativní prvky `button` a stavové ARIA atributy.

```html
<a class="skip-link" href="#obsah">Přeskočit na obsah</a>
<button class="nav__toggle" type="button" aria-expanded="false" aria-controls="nav-menu" data-nav-toggle>
  <span class="sr-only">Otevřít navigaci</span>
</button>
```

Skip link pomáhá uživatelům klávesnice přeskočit navigaci a `aria-expanded` oznamuje stav mobilního menu.

### 4. Sociální Sítě

Open Graph a X Cards řídí, jak bude odkaz vypadat po sdílení na Facebooku, LinkedInu nebo X. Důležitý je titulek, popis, typ obsahu a náhledový obrázek.

```html
<meta property="og:title" content="Praha 2030 | Chytrá městská mobilita">
<meta property="og:image" content="assets/img/smart-mobility-hero.webp">
<meta name="twitter:card" content="summary_large_image">
```

Sdílení tak zobrazí velký vizuál a konzistentní popis projektu.

### 5. UI/UX

Mobile-first přístup začíná jednoduchým rozložením pro malé displeje a postupně přidává složitější gridy. Navigace je fixní, kontrastní a obsah má jasnou hierarchii: hero, vize, řešení, data, přístupnost a kontakt.

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 1rem;
}
```

Grid se automaticky přizpůsobí šířce obrazovky, takže karty zůstanou čitelné na mobilu i desktopu.

### 6. AI Integrace

AI může urychlit návrh textu, struktury, kontrolu přístupnosti a tvorbu unikátních vizuálů. V projektu byla použita pro nápad tématu, formulaci obsahu, kontrolní checklist optimalizací a vygenerování bitmapového hero obrázku.

```text
Prompt: Modern European city smart mobility scene inspired by Prague, with tram tracks,
cyclists, pedestrians, electric buses, subtle data overlay elements, and sustainable urban greenery.
```

Výsledek byl uložen jako PNG a doplněn menší WebP variantou pro mobilní zobrazení.

## AI Deník

1. **Návrh tématu**  
   Prompt: „Navrhni téma pro studentskou webovou prezentaci, které umožní ukázat performance, SEO, accessibility, UX a AI integraci.“  
   Přínos: AI pomohla vybrat téma chytré mobility, protože je vizuální a dobře se vysvětluje.

2. **Struktura webu**  
   Prompt: „Navrhni sekce pro moderní landing page o chytré mobilitě v Praze bez použití frameworku.“  
   Přínos: Vznikla osnova hero, vize, řešení, data, přístupnost a kontakt.

3. **Hero grafika**  
   Prompt: „Modern European city smart mobility scene inspired by Prague, with tram tracks, cyclists, pedestrians, electric buses...“  
   Přínos: AI vytvořila vlastní bitmapový vizuál, který není staženou stock fotografií.

4. **Kontrola optimalizací**  
   Prompt: „Zkontroluj, zda statický HTML/CSS/JS web obsahuje prvky performance, SEO, accessibility, social sharing a README dokumentaci.“  
   Přínos: AI pomohla vytvořit checklist a doplnit chybějící metadata.

## Instalace A Spuštění

Projekt nevyžaduje build krok ani balíčkovací systém.

1. Stáhněte nebo naklonujte repozitář.
2. Otevřete složku v IDE.
3. Spusťte lokální server, například přes VS Code rozšíření Live Server.
4. Otevřete adresu typu `http://127.0.0.1:5500/index.html`.

Alternativa přes Python:

```bash
python -m http.server 5500
```

Potom otevřete `http://localhost:5500`.

## Galerie

### Desktopová Verze

![Desktopová verze](docs/screenshots/desktop.png)

### Mobilní Verze

![Mobilní verze](docs/screenshots/mobile.png)

### Interaktivní Dashboard

![Interaktivní dashboard](docs/screenshots/dashboard.png)

## Nasazení Na GitHub Pages

1. Vytvořte veřejný GitHub repozitář.
2. Nahrajte obsah projektu do větve `main`.
3. V GitHubu otevřete **Settings > Pages**.
4. Source nastavte na **Deploy from a branch**.
5. Vyberte branch `main` a složku `/root`.
6. Po nasazení aktualizujte odkazy v `README.md`, `index.html`, `robots.txt` a `sitemap.xml`.

## Kontrolní Seznam Před Odevzdáním

- [ ] Aktualizovat GitHub Pages URL.
- [ ] Doplnit skutečné jméno autora, pokud ho vyučující požaduje.
- [ ] Spustit HTML validator.
- [ ] Změřit Lighthouse a zapsat výsledek do README.
- [ ] Doplnit screenshoty desktopové a mobilní verze.
- [ ] Odevzdat odkaz na veřejný GitHub repozitář.
