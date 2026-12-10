# IBRAHIMOVIĆ d.o.o. — ibrahimovic.ba (redizajn)

React + Vite + TypeScript. Spremno za Netlify.

## Pokretanje
    npm install
    npm run dev      # lokalno
    npm run build    # produkcija -> dist/

## Cloudflare Pages
- Framework preset: Vite · Build command: `npm run build` · Output: `dist`
- SPA rute rade automatski; stara WP preusmjerenja su u public/_redirects.
- Obrasci na Cloudflareu otvaraju e-mail klijenta s popunjenim podacima (nema serverske obrade).

## Netlify (alternativa)
- Build command: `npm run build` · Publish: `dist` (već u netlify.toml)
- Ili samo prevuci folder `dist/` na app.netlify.com/drop
- Forme (Kontakt, Club Card pristupnica) rade preko Netlify Forms — nakon deploya uključi notifikacije u Site settings → Forms.
- 301 preusmjerenja sa starih WordPress URL-ova su u netlify.toml.

## Slike (public/img)
Prave fotke s ibrahimovic.ba: bp-ljusina-noc, bp-dan, praona-noc, praona-dan, market, market-unutra, caffe, terasa, cisterne, logo-*.
Atmosferske fotke (kreativni smjer): hero (Foto 3), stanica-noc (Foto 1), cisterna-put (Foto 2), terminal (Foto 6).
Fotke sa starog sajta skinute su sa ~800px — za finalnu verziju zamijeniti originalima u većoj rezoluciji (isti nazivi, .jpg + .webp).
