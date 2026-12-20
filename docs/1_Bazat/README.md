# Moduli 1 – Bazat e zhvillimit të aplikacioneve

## Përshkrimi i aplikacionit
Aplikacioni “Garat e Shkollës – Ekipet dhe Rezultatet” ndihmon organizatorët e shkollës të mbajnë evidencë për garat, ekipet, nxënësit, pjesëmarrjet dhe pikët. Përdoruesit kryesorë janë vizitorët/nxënësit që shohin informacionin dhe administratori që menaxhon regjistrimet. Është aplikacion web.

## Arkitektura
- **Frontend:** HTML për strukturën, CSS për pamjen dhe JavaScript për ndërveprimin.
- **Ruajtja në versionin demonstrues:** localStorage i shfletuesit.
- **Databaza e modeluar:** MySQL, përmes skedarëve SQL; nuk lidhet drejtpërdrejt me GitHub Pages.

## Fazat SDLC
1. Planifikimi – përcaktohet problemi, qëllimi dhe afati.
2. Analiza – mblidhen kërkesat dhe identifikohen përdoruesit.
3. Dizajnimi – krijohen skicat, modeli i të dhënave dhe ERD.
4. Implementimi – shkruhet kodi HTML, CSS, JavaScript dhe SQL.
5. Testimi – kontrollohen funksionet dhe rastet e gabimeve.
6. Publikimi – vendoset versioni statik në GitHub Pages.
7. Mirëmbajtja – rregullohen gabimet dhe përditësohet përmbajtja.

## Algoritmi: kërkimi i një ekipi
**Pseudokodi**
```text
LEXO tekstin e kërkimit
PËR çdo ekip në listën e ekipeve
    NËSE emri i ekipit përmban tekstin e kërkimit
        SHFAQ ekipin
    PËRNDRYSHE
        VAZHDO te ekipi tjetër
    FUND NËSE
FUND PËR
```
Algoritmi përmban kushtin NËSE dhe ciklin PËR.

## Teknologjitë
- HTML: ndërton strukturën semantike të faqes.
- CSS: përcakton ngjyrat, madhësitë dhe paraqitjen responsive.
- JavaScript: menaxhon të dhënat, format, kërkimin dhe statistikat.
- SQL: krijon tabelat dhe marrëdhëniet në MySQL.

## Tabelat dhe të dhënat
- `teams`: emri i ekipit, klasa, kapiteni.
- `students`: emri fiktiv, klasa, email demonstrues.
- `team_members`: lidh nxënësit me ekipet.
- `competitions`: titulli, kategoria, data, statusi.
- `participations`: lidh ekipet me garat.
- `results`: pikët, pozita dhe komenti.

## Licenca
Kodi i projektit: MIT. Fontet Google Fonts DM Sans dhe Manrope përdoren sipas licencës SIL Open Font License. Nuk janë përdorur fotografi të shkarkuara; emoji-t janë simbole të sistemit/shfletuesit. Kontrollo licencat në burimet zyrtare nëse shton materiale të tjera.

## Vlerësimi i përafërt i kostos
Shembull llogaritjeje shkollore (jo ofertë reale):
- 20 orë punë × 5 € = 100 €
- Shpenzime të tjera = 5 €
- Fitimi i supozuar = 10% × (100 € + 5 €) = 10.50 €
- Totali = 115.50 €

## Diagrami i rrjedhës
Skedari `docs/1_Bazat/flowchart.png` paraqet rrjedhën e algoritmit të kërkimit.
