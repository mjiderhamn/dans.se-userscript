# dans.se – ingen inre tabellscroll

Ett userscript för [Violentmonkey](https://violentmonkey.github.io/) (fungerar även i Tampermonkey m.fl.) som gör att listorna i dans.se:s administration inte längre får en egen rullningslist inuti sidan.

## Problemet

I admin-delen av dans.se, till exempel på [Anmälningar](https://dans.se/admin/aktiviteter/anmalningar/), ligger datatabellerna i en ruta som har en egen rullningslist och är högst 95 % av fönstrets höjd. Har listan fler rader än vad som får plats behöver man scrolla både sidan och tabellen, vilket är krångligt.

## Lösningen

Skriptet lägger till en CSS-regel som tar bort rutans rullningslist och höjdbegränsning:

```css
.cwDataMatrixWrapper {
  overflow: visible !important;
  max-height: none !important;
}
```

Resultat:

- Tabellen visas i full höjd och det är bara sidan som scrollar.
- Rubrikraden (Ref.nr, Aktivitetskod osv.) stannar kvar överst i fönstret när man scrollar nedåt.
- Det gäller även listor som laddas in eller uppdateras efter att sidan har öppnats.

Är en tabell bredare än fönstret scrollar hela sidan i sidled i stället för bara tabellen.

## Installation

1. Installera tillägget Violentmonkey i webbläsaren.
2. Öppna Violentmonkeys instrumentpanel och skapa ett nytt skript (**+**).
3. Ersätt innehållet med innehållet i [`dans-se-table-scroll.user.js`](dans-se-table-scroll.user.js) och spara.
4. Ladda om sidan på dans.se.

## Omfattning

Skriptet körs på alla sidor på `dans.se` och `www.dans.se`. Klassen `.cwDataMatrixWrapper` verkar vara sajtens standardbehållare för listor, så andra admin-listor bör få samma förbättring, men skriptet är bara testat på sidan Anmälningar.

Om dans.se ändrar sin CSS eller byter klassnamn kan skriptet sluta fungera och behöva uppdateras.
