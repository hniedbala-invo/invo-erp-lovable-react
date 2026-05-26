# STK Bureau Serif — trial font

Trial fonty od STK Type (https://stktype.com/). Podłączone w `app/assets/css/main.css` przez `@font-face`.

## Wymagane pliki (drop tutaj):

```
STKBureauSerif-Book.woff2
STKBureauSerif-Book.woff
STKBureauSerif-Medium.woff2
STKBureauSerif-Medium.woff
```

## Status

- **Dev:** trial OK (licencja użycia trial pozwala na dev / prezentację)
- **Produkcja:** wymaga zakupu licencji od STK Type **LUB** podmiany na alternatywę (zob. `/CLAUDE.md` §5 Design system)

## Alternatywy free do rozważenia

- IBM Plex Serif (Google Fonts, SIL OFL)
- Source Serif Pro / 4 (Google Fonts, SIL OFL)
- PP Editorial New (Pangram Pangram, free for personal/commercial)

## Co robi `@font-face` jeśli plików brakuje?

Browser fallback do następnego fontu w stacku: `'STK Bureau Serif Book-Trial', 'Georgia', serif`. Czyli na razie renderuje się jako Georgia (klasyczny serif).
