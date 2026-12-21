# Moduli 5 – Publikimi

## 1. Përshkrimi i publikimit

Projekti "Garat e Shkollës – Ekipet dhe Rezultatet" është një aplikacion web për organizimin dhe menaxhimin demonstrues të garave shkollore, ekipeve, pjesëmarrjeve dhe rezultateve.

Aplikacioni është zhvilluar me HTML, CSS dhe JavaScript. Publikimi bëhet përmes GitHub Pages, i cili mundëson hapjen e faqes në internet.

**Repository:** https://github.com/theprofessor-cmd/Garat-e-shkoll-s-Ekipet-dhe-Rezultatet/

**GitHub Pages:** https://theprofessor-cmd.github.io/Garat-e-shkoll-s-Ekipet-dhe-Rezultatet/

## 2. Mjediset e projektit

Projekti kalon nëpër tri mjedise kryesore.

| Mjedisi | Përshkrimi | Qëllimi |
|---|---|---|
| Development | Kompjuteri lokal dhe Visual Studio Code | Shkrimi dhe ndryshimi i kodit |
| Testing | Shfletuesi Google Chrome, DevTools dhe phpMyAdmin | Kontrollimi i funksioneve dhe databazës |
| Production | GitHub Pages | Publikimi i versionit përfundimtar |

### Development – Zhvillimi

Në këtë mjedis shkruhet dhe ndryshohet kodi në skedarët HTML, CSS dhe JavaScript. Para publikimit kontrollohen lidhjet mes skedarëve dhe funksionet e aplikacionit.

### Testing – Testimi

Në këtë mjedis provohen funksionet e aplikacionit, kontrollohen gabimet në Console dhe testohet databaza veçmas në phpMyAdmin.

### Production – Publikimi

Në këtë mjedis publikohet aplikacioni përmes GitHub Pages dhe përdoruesit mund ta hapin përmes URL-së publike.

## 3. Struktura e projektit

Skedarët kryesorë të aplikacionit janë:

- `index.html` – struktura e faqes.
- `css/style.css` – dizajni dhe pamja vizuale.
- `js/app.js` – funksionet dhe logjika e aplikacionit.
- `database/schema.sql` – struktura e databazës.
- `database/seed.sql` – të dhënat fillestare.
- `docs/` – dokumentacioni i moduleve.
- `LICENSE` – licenca e projektit.
- `.gitignore` – skedarët që nuk duhet të ngarkohen në repository.
- `README.md` – përshkrimi dhe udhëzimet e projektit.

## 4. Hapat e publikimit në GitHub Pages

1. Krijohet një repository publik në GitHub.
2. Skedarët dhe folderët e projektit ngarkohen në root të repository-t.
3. Kontrollohet që `index.html` ndodhet në vendin e duhur.
4. Hapet repository në GitHub.
5. Zgjidhet Settings.
6. Hapet seksioni Pages.
7. Te Build and deployment zgjidhet Deploy from a branch.
8. Zgjidhet dega `main`.
9. Zgjidhet folderi `/ (root)`.
10. Klikohet Save.
11. Pritet përfundimi i publikimit.
12. Kopjohet URL-ja e GitHub Pages.
13. Faqja hapet në dritare private dhe kryhet smoke test.

## 5. Komponentët e serverit dhe hostimit

GitHub Pages përdoret për hostimin e faqes statike.

| Komponenti | Roli në projekt |
|---|---|
| GitHub Repository | Ruajtja dhe menaxhimi i kodit |
| GitHub Pages | Publikimi i skedarëve statikë |
| HTML | Struktura e faqes |
| CSS | Dizajni dhe pamja |
| JavaScript | Funksionet dhe ndërveprimi |
| localStorage | Ruajtja lokale e të dhënave në shfletues |
| MySQL/MariaDB | Databaza që modelohet dhe testohet veçmas |
| phpMyAdmin | Menaxhimi dhe testimi i databazës |

**Kufizimi teknik:** GitHub Pages publikon HTML, CSS dhe JavaScript statik. Ai nuk ekzekuton PHP dhe nuk ofron server MySQL për këtë projekt. Skedarët SQL përdoren për modelimin dhe testimin e databazës veçmas në MySQL/phpMyAdmin.

Aplikacioni publik përdor localStorage për ruajtjen e të dhënave në shfletuesin e përdoruesit. Kjo do të thotë se të dhënat nuk ndahen automatikisht mes pajisjeve ose përdoruesve të ndryshëm.

## 6. Siguria e projektit

Gjatë publikimit zbatohen këto masa:

- Nuk ngarkohen fjalëkalime, çelësa API ose informata private.
- Përdoren vetëm të dhëna fiktive për demonstrim.
- Kontrollohen skedarët para se të ngarkohen në GitHub.
- Përdoren kufizimet e databazës si PRIMARY KEY, FOREIGN KEY dhe CHECK.
- Të dhënat e përdoruesit shfaqen me metoda të sigurta si `textContent`.
- Kontrollohen inputet para se të ruhen.
- Nuk publikohen të dhëna personale të nxënësve.
- Repository kontrollohet për skedarë të panevojshëm.

**Kufizim i sigurisë:** localStorage nuk është databazë e sigurt për të dhëna konfidenciale. Projekti është demonstrues dhe nuk duhet të përdoret për ruajtjen e fjalëkalimeve apo informatave private.

## 7. Plani i publikimit

Publikimi ndahet në tri versione.

| Versioni | Përmbajtja |
|---|---|
| Versioni 1 | Faqja bazë, struktura HTML, CSS dhe të dhënat shembull |
| Versioni 2 | CRUD, kërkimi, validimi dhe ruajtja me localStorage |
| Versioni 3 | Testimi, dokumentimi, kontrollimi dhe publikimi |

Pas çdo ndryshimi të rëndësishëm bëhet commit me përshkrim të qartë të ndryshimit.

## 8. Plani i rollback-ut – Kthimi në versionin e mëparshëm

Rollback do të thotë kthim në një version të mëparshëm të projektit nëse publikimi i ri shkakton probleme.

Hapat:

1. Identifikohet gabimi në versionin e publikuar.
2. Hapet repository në GitHub.
3. Kontrollohet lista e commits.
4. Identifikohet commit-i i fundit që funksiononte siç duhet.
5. Përdoret opsioni Revert për ta kthyer ndryshimin problematik, ose rikthehen skedarët e versionit të mëparshëm.
6. Krijohet një commit i ri me korrigjimin.
7. Kontrollohet publikimi në GitHub Pages.
8. Kryhet përsëri smoke test.

**Qëllimi:** Të rikthehet funksionimi i faqes pa humbur historikun e ndryshimeve në GitHub.

## 9. README dhe dokumentimi

README kryesor i repository-t duhet të përmbajë:

- Emrin dhe përshkrimin e projektit.
- Qëllimin e aplikacionit.
- Funksionet kryesore.
- Teknologjitë e përdorura.
- Udhëzimet për hapjen në kompjuter.
- Fotot e aplikacionit.
- Lidhjen e GitHub Pages.
- Deklarimin e përdorimit të inteligjencës artificiale.
- Autorin e projektit.
- Informacionin për licencën.

Dokumentimi ndihmon përdoruesit dhe zhvilluesit të kuptojnë projektin dhe mënyrën e përdorimit të tij.

## 10. Lista e materialeve të jashtme dhe licencave

Materialet e jashtme duhet të dokumentohen dhe të respektohen kushtet e licencave të tyre.

| Materiali | Përdorimi | Licenca / burimi |
|---|---|---|
| Google Fonts, nëse përdoret | Fonti i tekstit | SIL Open Font License (OFL) |
| Ikonat e jashtme, nëse përdoren | Ikona në ndërfaqe | Duhet të shënohet licenca përkatëse |
| Fotot e jashtme, nëse përdoren | Ilustrime në faqe | Duhet të shënohet burimi dhe licenca |
| Diagrami flowchart | Dokumentimi i projektit | I krijuar për projektin |
| Screenshot-et | Dokumentimi i pamjes së aplikacionit | Të krijuara gjatë testimit të projektit |

**Shënim:** Për materialet që nuk përdoren në projekt nuk duhet të pretendohet se janë përdorur. Nëse nuk përdoren ikona ose fotografi të jashtme, kjo duhet të shënohet qartë në README.

## 11. Licenca e projektit

Projekti mund të shpërndahet me licencën MIT nëse autori vendos ta lejojë përdorimin, ndryshimin dhe shpërndarjen e kodit sipas kushteve të kësaj licence.

Skedari `LICENSE` duhet të jetë në root të repository-t.

Përpara publikimit kontrollohet që:
- Licenca e projektit është e përfshirë.
- Materialet e jashtme kanë licencat e tyre.
- Burimet e materialeve të huaja janë dokumentuar.

## 12. Lista përfundimtare e kontrollit

- [ ] Repository është publik.
- [ ] GitHub Pages hapet pa gabime.
- [ ] `index.html` ndodhet në root.
- [ ] CSS dhe JavaScript janë të lidhura saktë.
- [ ] Shtimi, ndryshimi dhe fshirja funksionojnë.
- [ ] Kërkimi dhe validimi funksionojnë.
- [ ] Të dhënat ruhen pas rifreskimit.
- [ ] Faqja kontrollohet në kompjuter dhe telefon.
- [ ] README përmban përshkrimin, funksionet dhe udhëzimet.
- [ ] README përmban screenshot-et dhe lidhjen e GitHub Pages.
- [ ] Është deklaruar përdorimi i IA-së.
- [ ] Skedari LICENSE është i pranishëm.
- [ ] Skedari `.gitignore` është i pranishëm.
- [ ] Materialet e jashtme dhe licencat janë dokumentuar.
- [ ] Plani i publikimit përmban mjediset dhe hapat.
- [ ] Është dokumentuar siguria.
- [ ] Është dokumentuar plani i rollback-ut.
- [ ] Janë bërë së paku 10 commit-e reale.

## 13. Përfundimi

Publikimi është faza përfundimtare e zhvillimit të aplikacionit. Përmes GitHub Pages, projekti bëhet i qasshëm në internet. Para publikimit kontrollohen funksionet, lidhjet e skedarëve, siguria, dokumentimi dhe pamja në pajisje të ndryshme.

Plani i rollback-ut mundëson kthimin në një version të mëparshëm në rast të problemeve. Dokumentimi i licencave dhe materialeve të jashtme ndihmon në përdorimin korrekt të burimeve.

Aplikacioni është demonstrues dhe përdor localStorage, ndërsa databaza SQL testohet veçmas.
