# Moduli 5 – Publikimi

## 1. Përshkrimi i publikimit

Projekti **“Garat e Shkollës – Ekipet dhe Rezultatet”** është një aplikacion demonstrues web për organizimin dhe menaxhimin e garave shkollore, ekipeve, pjesëmarrjeve dhe rezultateve.

Aplikacioni është zhvilluar me HTML, CSS dhe JavaScript. Kodi ruhet në GitHub, ndërsa faqja publikohet përmes GitHub Pages.

**Repository:**  
https://github.com/theprofessor-cmd/Garat-e-shkoll-s-Ekipet-dhe-Rezultatet/

**GitHub Pages:**  
https://theprofessor-cmd.github.io/Garat-e-shkoll-s-Ekipet-dhe-Rezultatet/

### Statusi i publikimit

- Platforma: GitHub Pages
- Dega: `main`
- Folderi: `/ (root)`
- Source: `Deploy from a branch`
- HTTPS: Aktiv
- Statusi: Faqja është publikuar dhe është e qasshme në internet.

## 2. Mjediset e projektit

Projekti përdor tri mjedise kryesore.

| Mjedisi | Përshkrimi | Qëllimi |
|---|---|---|
| Development | Kompjuteri lokal dhe Visual Studio Code | Shkrimi dhe ndryshimi i kodit |
| Testing | Google Chrome, DevTools dhe phpMyAdmin | Kontrollimi i funksioneve dhe databazës |
| Production | GitHub Pages | Publikimi i aplikacionit |

### 2.1 Development – Zhvillimi

Në këtë mjedis shkruhet dhe ndryshohet kodi i aplikacionit. Përdoret Visual Studio Code për organizimin e skedarëve HTML, CSS dhe JavaScript.

Para publikimit kontrollohen struktura e folderëve, lidhjet ndërmjet skedarëve dhe funksionet kryesore.

### 2.2 Testing – Testimi

Në këtë mjedis testohen funksionet e aplikacionit përmes Google Chrome dhe Developer Tools.

Console përdoret për kontrollimin e gabimeve JavaScript. Databaza SQL testohet veçmas në MySQL/MariaDB përmes phpMyAdmin.

### 2.3 Production – Publikimi

Ky është mjedisi ku aplikacioni është i qasshëm përmes internetit. Për publikim përdoret GitHub Pages.

Pas çdo ndryshimi të rëndësishëm kontrollohet nëse faqja hapet dhe nëse funksionet vazhdojnë të punojnë.

## 3. Struktura e projektit

| Skedari ose folderi | Përshkrimi |
|---|---|
| `index.html` | Struktura kryesore e faqes |
| `css/style.css` | Dizajni dhe pamja vizuale |
| `js/app.js` | Funksionet dhe logjika e aplikacionit |
| `database/schema.sql` | Struktura e databazës |
| `database/seed.sql` | Të dhënat fillestare |
| `docs/` | Dokumentacioni i moduleve |
| `LICENSE` | Licenca e projektit |
| `.gitignore` | Skedarët që nuk duhet të ngarkohen |
| `README.md` | Përshkrimi dhe udhëzimet e projektit |

Skedarët janë të organizuar sipas funksionit për të lehtësuar mirëmbajtjen dhe zhvillimin e aplikacionit.

## 4. Hapat e publikimit në GitHub Pages

1. Krijohet repository në GitHub.
2. Ngarkohen skedarët dhe folderët e projektit.
3. Kontrollohet që `index.html` të jetë në root të repository-t.
4. Hapet repository në GitHub.
5. Zgjidhet **Settings**.
6. Hapet seksioni **Pages**.
7. Te **Build and deployment** zgjidhet `Deploy from a branch`.
8. Zgjidhet dega `main`.
9. Zgjidhet folderi `/ (root)`.
10. Klikohet **Save**.
11. Pritet përfundimi i publikimit.
12. Hapet URL-ja e GitHub Pages.
13. Kryhet smoke test për kontrollimin e funksioneve.

### Konfigurimi real

Projekti është konfiguruar me:
- Source: `Deploy from a branch`
- Branch: `main`
- Folder: `/ (root)`
- HTTPS: Aktiv

Faqja është publikuar dhe është kontrolluar përmes URL-së publike.

## 5. Komponentët e hostimit dhe funksionimi teknik

GitHub Pages përdoret për hostimin e faqes statike.

| Komponenti | Roli në projekt |
|---|---|
| GitHub Repository | Ruajtja dhe menaxhimi i kodit |
| GitHub Pages | Publikimi i faqes |
| HTML | Struktura e faqes |
| CSS | Dizajni |
| JavaScript | Funksionet dhe ndërveprimi |
| localStorage | Ruajtja lokale e të dhënave |
| MySQL/MariaDB | Modelimi dhe testimi i databazës |
| phpMyAdmin | Menaxhimi i databazës |

### Kufizimet teknike

GitHub Pages publikon skedarë statikë si HTML, CSS dhe JavaScript. Ai nuk ekzekuton PHP dhe nuk ofron server MySQL për këtë projekt.

Aplikacioni përdor `localStorage` për ruajtjen lokale të të dhënave në shfletues. Të dhënat nuk ndahen automatikisht ndërmjet pajisjeve dhe përdoruesve të ndryshëm.

Skedarët `schema.sql` dhe `seed.sql` përdoren për modelimin dhe testimin e databazës veçmas në MySQL/MariaDB përmes phpMyAdmin.

Për një version real me shumë përdorues do të nevojitej një backend dhe një databazë në server.

## 6. Siguria dhe privatësia

Gjatë zhvillimit dhe publikimit zbatohen këto masa:

- Nuk publikohen fjalëkalime ose çelësa API.
- Përdoren të dhëna fiktive për demonstrim.
- Kontrollohen skedarët para ngarkimit në GitHub.
- Nuk publikohen të dhëna personale të nxënësve.
- Përdoren kufizime të databazës si `PRIMARY KEY`, `FOREIGN KEY` dhe `CHECK`.
- Të dhënat e përdoruesit shfaqen me metoda si `textContent`.
- Kontrollohen inputet para ruajtjes.
- Përdoret `.gitignore` për skedarët e panevojshëm.

### Kufizimet e sigurisë

`localStorage` nuk është vend i përshtatshëm për ruajtjen e fjalëkalimeve ose informatave konfidenciale. Të dhënat lokale mund të ndryshohen nga përdoruesi dhe nuk kanë sigurinë e një databaze në server.

Projekti është demonstrues dhe nuk duhet të përdoret për ruajtjen e informatave private.

## 7. Fazat e zhvillimit të projektit

| Faza | Përmbajtja |
|---|---|
| Faza 1 | Struktura HTML, dizajni CSS dhe të dhënat shembull |
| Faza 2 | Funksionet CRUD, kërkimi, validimi dhe localStorage |
| Faza 3 | Testimi, dokumentimi dhe publikimi në GitHub Pages |

Gjatë zhvillimit përdoren commit-e me përshkrime të qarta për të ruajtur historikun e ndryshimeve.

## 8. Plani i rollback-ut

Rollback do të thotë kthim në një gjendje të mëparshme të projektit në rast se një ndryshim i ri shkakton probleme.

### Hapat

1. Identifikohet problemi në versionin e publikuar.
2. Hapet repository në GitHub.
3. Hapet historiku i commit-eve.
4. Identifikohet commit-i që ka shkaktuar problemin.
5. Kontrollohet commit-i i fundit që funksiononte mirë.
6. Përdoret opsioni **Revert**, nëse është i disponueshëm, për të kthyer ndryshimin problematik.
7. Nëse nevojitet, rikthehen skedarët në gjendjen e mëparshme.
8. Krijohet një commit i ri me korrigjimin.
9. Pritet përditësimi i GitHub Pages.
10. Hapet faqja dhe kontrollohet nëse problemi është zgjidhur.
11. Testohen funksionet kryesore.
12. Kontrollohet Console për gabime JavaScript.

**Qëllimi:** Rikthimi i funksionimit të aplikacionit pa humbur historikun e ndryshimeve.

Rollback-u është plan i dokumentuar dhe nuk duhet të paraqitet si i testuar praktikisht nëse nuk është provuar.

## 9. README dhe dokumentimi

README kryesor duhet të përmbajë:

- Emrin dhe përshkrimin e projektit.
- Qëllimin e aplikacionit.
- Funksionet kryesore.
- Teknologjitë e përdorura.
- Udhëzimet për hapjen në kompjuter.
- Strukturën e folderëve.
- Screenshot-et e aplikacionit.
- Lidhjen e GitHub Pages.
- Informacionin për databazën dhe skedarët SQL.
- Deklarimin e përdorimit të inteligjencës artificiale.
- Autorin e projektit.
- Informacionin për licencën.

README ndihmon përdoruesit dhe zhvilluesit të kuptojnë projektin dhe mënyrën e përdorimit të tij.

## 10. Lista e materialeve të jashtme dhe licencave

Materialet e jashtme duhet të dokumentohen bashkë me burimin dhe licencën përkatëse.

| Materiali | Përdorimi | Burimi ose licenca |
|---|---|---|
| Kodi HTML, CSS dhe JavaScript | Zhvillimi i aplikacionit | I përgatitur për projektin |
| Diagrami Flowchart | Paraqitja e logjikës | I krijuar për projektin |
| Screenshot-et | Dokumentimi i aplikacionit | Të realizuara gjatë punës në projekt |
| Google Fonts | Fonti i faqes, nëse përdoret | SIL Open Font License (OFL), sipas fontit |
| Ikona të jashtme | Ikona në ndërfaqe, nëse përdoren | Duhet të shënohet burimi dhe licenca |
| Fotografi të jashtme | Ilustrime në faqe, nëse përdoren | Duhet të shënohet burimi dhe licenca |

**Shënim:** Duhet të kontrollohet projekti për të përcaktuar nëse janë përdorur Google Fonts, ikona ose fotografi të jashtme. Materialet që nuk janë përdorur nuk duhet të paraqiten si të përdorura.

## 11. Licenca e projektit

Projekti publikohet nën licencën **MIT License**.

Skedari `LICENSE` gjendet në root të repository-t dhe përmban kushtet për përdorimin, ndryshimin dhe shpërndarjen e kodit sipas licencës MIT.

Para publikimit kontrollohen:
- Prania e skedarit `LICENSE`.
- Përmbajtja e licencës.
- Licencat e materialeve të jashtme.
- Dokumentimi i burimeve të përdorura.

## 12. Smoke test – Kontrollimi pas publikimit

Pas publikimit kryhet një kontroll i shpejtë për t'u siguruar që faqja dhe funksionet kryesore punojnë.

| ID | Kontrolli | Rezultati i pritur |
|---|---|---|
| ST01 | Hapja e URL-së publike | Faqja hapet |
| ST02 | Kontrollimi i dizajnit | CSS shfaqet si duhet |
| ST03 | Kontrollimi i menuve | Menytë funksionojnë |
| ST04 | Shtimi i ekipit | Ekipi shfaqet |
| ST05 | Ndryshimi i ekipit | Ekipi përditësohet |
| ST06 | Fshirja e ekipit | Ekipi largohet nga lista |
| ST07 | Kërkimi | Shfaqen rezultatet |
| ST08 | Rifreskimi | Të dhënat lokale mbeten |

Gjatë smoke test-it kontrollohet edhe Console me F12 për gabime JavaScript.

## 13. Lista përfundimtare e kontrollit

### Repository dhe dokumentimi

- [x] Repository është publikuar në GitHub.
- [x] README.md është i pranishëm.
- [x] LICENSE është i pranishëm.
- [x] .gitignore është i pranishëm.
- [x] Lidhja e GitHub Pages është dokumentuar.
- [ ] Janë verifikuar të gjitha materialet e jashtme dhe licencat.
- [ ] Janë kontrolluar të gjitha pjesët e README sipas kërkesave të mësimdhënëses.

### Publikimi

- [x] GitHub Pages është aktiv.
- [x] Dega e publikimit është `main`.
- [x] Folderi është `/ (root)`.
- [x] HTTPS është aktiv.
- [x] Faqja është hapur përmes URL-së publike.
- [ ] Është kontrolluar faqja në telefon dhe kompjuter.
- [ ] Është përsëritur smoke test pas ndryshimeve të fundit.

### Siguria dhe mirëmbajtja

- [x] Janë përdorur të dhëna fiktive për demonstrim.
- [x] Janë dokumentuar kufizimet e localStorage.
- [x] Është dokumentuar siguria.
- [x] Është dokumentuar plani i rollback-ut.
- [ ] Është provuar praktikisht rollback-u në një ndryshim testues.

### Historiku i projektit

- [x] Janë bërë së paku 10 commit-e, sipas historikut të repository-t.
- [ ] Është kontrolluar që commit-et kanë përshkrime të qarta.

**Shënim:** Shenjat `[x]` tregojnë gjëra të konfirmuara gjatë punës. Pikat `[ ]` duhet të kontrollohen para dorëzimit.

## 14. Përfundimi

Publikimi është faza përfundimtare e zhvillimit të aplikacionit. Përmes GitHub Pages, projekti “Garat e Shkollës – Ekipet dhe Rezultatet” është bërë i qasshëm në internet.

Gjatë kësaj faze janë organizuar skedarët e projektit, është konfiguruar publikimi përmes degës `main` dhe folderit `/ (root)`, si dhe janë dokumentuar mjediset e zhvillimit, testimit dhe publikimit.

Gjithashtu janë përfshirë siguria, privatësia, licenca MIT, materialet e jashtme dhe plani i rollback-ut.

Aplikacioni mbetet demonstrues dhe përdor `localStorage` për ruajtjen lokale të të dhënave, ndërsa databaza SQL modelohet dhe testohet veçmas.

**Lidhja e aplikacionit:**  
https://theprofessor-cmd.github.io/Garat-e-shkoll-s-Ekipet-dhe-Rezultatet/
