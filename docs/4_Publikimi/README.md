# Moduli 5 – Publikimi

## Para publikimit
- Kontrollo që `index.html`, `css/style.css` dhe `js/app.js` janë në vendet e duhura.
- Kontrollo lidhjet relative të CSS dhe JavaScript.
- Testo në kompjuter dhe telefon.
- Kontrollo Console me F12.
- Sigurohu që nuk ka të dhëna personale, fjalëkalime apo çelësa.
- Sigurohu që README përshkruan projektin dhe përdorimin e IA-së.

## Publikimi në GitHub Pages
1. Krijo repository publik `projekti-x5-garat`.
2. Ngarko skedarët dhe folderët në root të repository-t.
3. Shko te Settings → Pages.
4. Te Source zgjidh Deploy from a branch.
5. Zgjidh `main` dhe `/ (root)`, pastaj Save.
6. Prit publikimin dhe kopjo URL-në e GitHub Pages.
7. Hape URL-në në dritare private dhe kryej smoke test.

## Plani i publikimit
- Versioni 1: faqja bazë dhe të dhënat shembull.
- Versioni 2: CRUD, kërkim dhe validim.
- Versioni 3: testim, dokumentim dhe publikim.
- Pas publikimit: regjistro problemet dhe bëj commit për korrigjimet.

## Kufizimi i hostimit
GitHub Pages publikon HTML/CSS/JavaScript statik. Nuk ekzekuton PHP dhe nuk ofron MySQL. SQL në këtë projekt është model databaze që testohet veçmas në MySQL/phpMyAdmin; aplikacioni publik përdor localStorage.

## Lista e kontrollit
- [ ] GitHub Pages hapet pa gabime.
- [ ] Shtimi, shfaqja, ndryshimi dhe fshirja funksionojnë.
- [ ] Kërkimi, statistikat dhe validimi funksionojnë.
- [ ] Të dhënat mbeten pas rifreskimit.
- [ ] ERD, schema.sql dhe seed.sql janë në repository.
- [ ] Janë dokumentuar 10 test cases dhe matrica.
- [ ] README, dokumenti i Bazave dhe plani i publikimit janë të plotë.
- [ ] Janë bërë së paku 10 commit-e reale.
