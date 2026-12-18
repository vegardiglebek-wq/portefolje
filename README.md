# Vegard Iglebæks portefølje

En enkel nettside med eksempler på kompetanse- og organisasjonsutvikling. Siden har ingen byggesteg: Vercel publiserer filene som de er.

## Slik endrer du tekst

Alle tekstene for eksemplene ligger i **`cases.json`**.

1. Åpne `cases.json` på github.com og trykk på blyanten («Edit this file»).
2. Endre teksten mellom anførselstegnene.
3. Trykk «Commit changes». Vercel publiserer den nye versjonen etter omtrent ett minutt.

Feltene i hvert eksempel:

| Felt | Hva det er |
|---|---|
| `id` | Kort navn uten mellomrom. Brukes i lenken til caset, for eksempel `/#streik` |
| `tittel` | Overskriften på flisa og detaljsiden |
| `ingress` | Den korte teksten på flisa |
| `utvalgt` | `true` viser flisa under «Utvalgte», `false` skjuler den der |
| `kategorier` | Én eller flere av `laering`, `ledelse`, `rekruttering`, `formidling`, `ki` |
| `sted` | Arbeidsgiver og år, vises på detaljsiden |
| `tekst` | Hovedteksten på detaljsiden |
| `lenke` og `lenketekst` | Lenke til artikkel og teksten på lenken (valgfritt) |
| `lenker` | Flere lenker, hver med `tekst` og `lenke` (valgfritt) |
| `video` | Lenke til video (valgfritt) |
| `verktoy` | Liste over verktøy med `navn` og `lenke`, eller `navn` og `lenker` (valgfritt) |
| `gif` og `gifTekst` | Bilde i `bilder/`-mappen og en kort beskrivelse av det (valgfritt) |

### Pass på dette

- Tekst skal stå mellom vanlige anførselstegn: `"slik"`. Inne i teksten kan du bruke «disse» fritt.
- Det skal være komma mellom feltene og mellom eksemplene, men ikke etter det siste.
- Får siden feilmeldingen «Kunne ikke laste eksemplene», mangler det trolig et komma eller anførselstegn. Lim inn filen på [jsonlint.com](https://jsonlint.com) for å finne feilen.

## Lenke til ett case

Hvert case har sin egen adresse: legg til `#` og `id` bak adressen til siden, for eksempel `https://din-side.vercel.app/#studenter`. Det er nyttig når du vil lenke til ett bestemt eksempel i en søknad.

## Andre filer

- `index.html` – toppen av siden, introteksten og snakkeboblen
- `style.css` – farger og skrift
- `app.js` – koden som tegner flisene
- `bilder/` – GIF-er og bilder
