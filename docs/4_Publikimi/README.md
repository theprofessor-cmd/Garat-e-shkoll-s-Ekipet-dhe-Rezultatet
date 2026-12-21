# Moduli 5 – Publikimi

## 1. Përshkrimi i publikimit

Projekti “Garat e Shkollës – Ekipet dhe Rezultatet” është një aplikacion demonstrues web për organizimin dhe menaxhimin e garave shkollore, ekipeve, pjesëmarrjeve dhe rezultateve.

Aplikacioni është zhvilluar me HTML, CSS dhe JavaScript. Kodi ruhet në GitHub, ndërsa faqja publikohet përmes GitHub Pages.

**Repository:**

https://github.com/theprofessor-cmd/Garat-e-shkoll-s-Ekipet-dhe-Rezultatet/

**GitHub Pages:**

https://theprofessor-cmd.github.io/Garat-e-shkoll-s-Ekipet-dhe-Rezultatet/

### 1.1 Statusi i publikimit

| Elementi | Konfigurimi |
|---|---|
| Platforma | GitHub Pages |
| Dega | main |
| Folderi | / (root) |
| Source | Deploy from a branch |
| HTTPS | Aktiv |
| Statusi | Faqja është publikuar dhe është e qasshme në internet |

---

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

---

## 3. Struktura e projektit

| Skedari ose folderi | Përshkrimi |
|---|---|
| index.html | Struktura kryesore e faqes |
| css/style.css | Dizajni dhe pamja vizuale |
| js/app.js | Funksionet dhe logjika e aplikacionit |
| database/schema.sql | Struktura e databazës |
| database/seed.sql | Të dhënat fillestare |
| docs/ | Dokumentacioni i moduleve |
| LICENSE | Licenca e projektit |
| .gitignore | Skedarët që nuk duhet të ngarkohen |
| README.md | Përshkrimi dhe udhëzimet e projektit |

Skedarët janë të organizuar sipas funksionit për të lehtësuar mirëmbajtjen dhe zhvillimin e aplikacionit.

---

## 4. Hapat e publikimit në GitHub Pages

1. Krijohet repository në GitHub.
2. Ngarkohen skedarët dhe folderët e projektit.
3. Kontrollohet që `index.html` të jetë në root të repository-t.
4. Hapet repository në GitHub.
5. Zgjidhet Settings.
6. Hapet seksioni Pages.
7. Te Build and deployment zgjidhet Deploy from a branch.
8. Zgjidhet dega main.
9. Zgjidhet folderi / (root).
10. Klikohet Save.
11. Pritet përfundimi i publikimit.
12. Hapet URL-ja e GitHub Pages.
13. Kryhet Smoke Testing për kontrollimin e funksioneve.

### 4.1 Konfigurimi real

Projekti është konfiguruar me:

- Source: Deploy from a branch
- Branch: main
- Folder: / (root)
- HTTPS: Aktiv

Faqja është publikuar dhe është kontrolluar përmes URL-së publike.

---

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

### 5.1 Kufizimet teknike

GitHub Pages publikon skedarë statikë si HTML, CSS dhe JavaScript. Ai nuk ekzekuton PHP dhe nuk ofron server MySQL për këtë projekt.

Aplikacioni përdor localStorage për ruajtjen lokale të të dhënave në shfletues. Të dhënat nuk ndahen automatikisht ndërmjet pajisjeve dhe përdoruesve të ndryshëm.

Skedarët `schema.sql` dhe `seed.sql` përdoren për modelimin dhe testimin e databazës veçmas në MySQL/MariaDB përmes phpMyAdmin.

Për një version real me shumë përdorues do të nevojitej një backend dhe një databazë në server.

---

## 6. Siguria dhe privatësia

Gjatë zhvillimit dhe publikimit zbatohen këto masa:

- Nuk publikohen fjalëkalime ose çelësa API.
- Përdoren të dhëna fiktive për demonstrim.
- Kontrollohen skedarët para ngarkimit në GitHub.
- Nuk publikohen të dhëna personale të nxënësve.
- Përdoren kufizime të databazës si PRIMARY KEY, FOREIGN KEY dhe CHECK.
- Të dhënat e përdoruesit shfaqen me metoda si `textContent`.
- Kontrollohen inputet para ruajtjes.
- Përdoret `.gitignore` për skedarët e panevojshëm.

### 6.1 Kufizimet e sigurisë

localStorage nuk është vend i përshtatshëm për ruajtjen e fjalëkalimeve ose informatave konfidenciale. Të dhënat lokale mund të ndryshohen nga përdoruesi dhe nuk kanë sigurinë e një databaze në server.

Projekti është demonstrues dhe nuk duhet të përdoret për ruajtjen e informatave private.

---

## 7. Fazat e zhvillimit të projektit

| Faza | Përmbajtja |
|---|---|
| Faza 1 | Struktura HTML, dizajni CSS dhe të dhënat shembull |
| Faza 2 | Funksionet CRUD, kërkimi, validimi dhe localStorage |
| Faza 3 | Testimi, dokumentimi dhe publikimi në GitHub Pages |

Gjatë zhvillimit përdoren commit-e me përshkrime të qarta për të ruajtur historikun e ndryshimeve.

---

## 8. Plani i rollback-ut

Rollback do të thotë kthim në një gjendje të mëparshme të projektit në rast se një ndryshim i ri shkakton probleme.

### 8.1 Hapat e rollback-ut

1. Identifikohet problemi në versionin e publikuar.
2. Hapet repository në GitHub.
3. Hapet historiku i commit-eve.
4. Identifikohet commit-i që ka shkaktuar problemin.
5. Kontrollohet commit-i i fundit që funksiononte mirë.
6. Përdoret opsioni Revert, nëse është i disponueshëm, për të kthyer ndryshimin problematik.
7. Nëse nevojitet, rikthehen skedarët në gjendjen e mëparshme.
8. Krijohet një commit i ri me korrigjimin.
9. Pritet përditësimi i GitHub Pages.
10. Hapet faqja dhe kontrollohet nëse problemi është zgjidhur.
11. Testohen funksionet kryesore.
12. Kontrollohet Console për gabime JavaScript.

**Qëllimi:** Rikthimi i funksionimit të aplikacionit pa humbur historikun e ndryshimeve.

**Shënim:** Rollback-u është plan i dokumentuar dhe nuk paraqitet si i testuar praktikisht, sepse nuk kemi konfirmuar kryerjen e një prove reale të rollback-ut.

---

## 9. README dhe dokumentimi

README kryesor ndihmon përdoruesit dhe zhvilluesit të kuptojnë projektin dhe mënyrën e përdorimit të tij.

README.md duhet të përmbajë:

1. Emrin dhe përshkrimin e projektit.
2. Qëllimin e aplikacionit.
3. Funksionet kryesore.
4. Teknologjitë e përdorura.
5. Udhëzimet për hapjen në kompjuter.
6. Strukturën e folderëve.
7. Screenshot-et e aplikacionit.
8. Lidhjen e GitHub Pages.
9. Informacionin për databazën dhe skedarët SQL.
10. Deklarimin e përdorimit të inteligjencës artificiale.
11. Autorin e projektit.
12. Informacionin për licencën.

### 9.1 Udhëzimet për hapjen në kompjuter

1. Shkarkohet repository si ZIP ose klonohet projekti.
2. Ekstraktohet folderi, nëse është shkarkuar ZIP.
3. Hapet folderi në Visual Studio Code.
4. Hapet skedari `index.html` në shfletues.
5. Kontrollohet nëse CSS dhe JavaScript janë lidhur siç duhet.

### 9.2 Informacioni për databazën

Skedarët `database/schema.sql` dhe `database/seed.sql` përmbajnë strukturën dhe të dhënat fillestare të databazës.

Këta skedarë mund të importohen në MySQL/MariaDB përmes phpMyAdmin. Databaza nuk ekzekutohet drejtpërdrejt nga GitHub Pages.

---

## 10. Lista e materialeve të jashtme dhe licencave

Materialet e jashtme duhet të dokumentohen bashkë me burimin dhe licencën përkatëse.

| Materiali | Përdorimi | Burimi ose licenca |
|---|---|---|
| Kodi HTML, CSS dhe JavaScript | Zhvillimi i aplikacionit | I përgatitur për projektin |
| Diagrami Flowchart | Paraqitja e logjikës | I krijuar për projektin, nëse është përdorur |
| Screenshot-et | Dokumentimi i aplikacionit | Të realizuara gjatë punës në projekt |
| Google Fonts | Fonti i faqes, nëse përdoret | SIL Open Font License (OFL), sipas fontit |
| Ikona të jashtme | Ikona në ndërfaqe, nëse përdoren | Duhet të shënohet burimi dhe licenca |
| Fotografi të jashtme | Ilustrime në faqe, nëse përdoren | Duhet të shënohet burimi dhe licenca |

**Shënim:** Duhet të kontrollohet projekti për të përcaktuar nëse janë përdorur Google Fonts, ikona ose fotografi të jashtme. Materialet që nuk janë përdorur nuk duhet të paraqiten si të përdorura.

---

## 11. Licenca e projektit

Projekti publikohet nën licencën MIT License.

Skedari `LICENSE` gjendet në root të repository-t dhe përmban kushtet për përdorimin, ndryshimin dhe shpërndarjen e kodit sipas licencës MIT.

Gjatë kontrollit duhet të verifikohen:

- Prania e skedarit LICENSE.
- Përmbajtja e licencës.
- Licencat e materialeve të jashtme.
- Dokumentimi i burimeve të përdorura.

Skedari LICENSE është parë në repository dhe është identifikuar si MIT License.

---

## 12. Smoke Testing – Kontrollimi pas publikimit

Pas publikimit kryhet një kontroll i shpejtë për t'u siguruar që faqja dhe funksionet kryesore punojnë.

| ID | Kontrolli | Rezultati i pritur | Statusi |
|---|---|---|---|
| ST01 | Hapja e URL-së publike | Faqja hapet | E konfirmuar |
| ST02 | Kontrollimi i dizajnit | CSS shfaqet si duhet | Në pritje |
| ST03 | Kontrollimi i menuve | Menytë funksionojnë | Në pritje |
| ST04 | Shtimi i ekipit | Ekipi shfaqet | E konfirmuar |
| ST05 | Ndryshimi i ekipit | Ekipi përditësohet | Në pritje |
| ST06 | Fshirja e ekipit | Ekipi largohet nga lista | Në pritje |
| ST07 | Kërkimi | Shfaqen rezultatet | Në pritje |
| ST08 | Rifreskimi | Të dhënat lokale mbeten | E konfirmuar |

Gjatë Smoke Testing duhet të kontrollohet edhe Console me F12 për gabime JavaScript.

**Shënim:** Statusi “E konfirmuar” përdoret vetëm për kontrollet që janë kryer dhe janë konfirmuar praktikisht. Kontrollet e tjera mbeten në pritje deri në testimin e tyre.

---

## 13. Lista përfundimtare e kontrollit

Kjo listë përdoret para dorëzimit për të kontrolluar nëse të gjitha pjesët e publikimit janë përfunduar.

### 13.1 Repository dhe dokumentimi

- [x] Repository është publikuar në GitHub.
- [ ] README.md është kontrolluar dhe përmban të gjitha informacionet e kërkuara.
- [x] LICENSE është parë në repository.
- [ ] `.gitignore` është verifikuar në root të repository-t.
- [ ] Lidhja e GitHub Pages është dokumentuar në README.
- [ ] Janë verifikuar të gjitha materialet e jashtme dhe licencat.
- [ ] Janë kontrolluar të gjitha pjesët e README sipas kërkesave të mësimdhënëses.

### 13.2 Publikimi

- [x] GitHub Pages është aktiv.
- [x] Dega e publikimit është main.
- [x] Folderi është / (root).
- [x] HTTPS është aktiv.
- [x] Faqja është hapur përmes URL-së publike.
- [ ] Faqja është kontrolluar në madhësi të ndryshme të ekranit.
- [ ] Është përsëritur i gjithë Smoke Testing pas ndryshimeve të fundit.

### 13.3 Siguria dhe mirëmbajtja

- [x] Janë përdorur të dhëna fiktive për demonstrim.
- [x] Janë dokumentuar kufizimet e localStorage.
- [x] Është dokumentuar siguria dhe privatësia.
- [x] Është dokumentuar plani i rollback-ut.
- [ ] Është provuar praktikisht rollback-u në një ndryshim testues.

### 13.4 Historiku i projektit

- [x] Janë bërë së paku 10 commit-e, sipas historikut të repository-t.
- [ ] Është kontrolluar që të gjithë commit-et kanë përshkrime të qarta.

**Shënim:** Shenjat [x] tregojnë gjëra të konfirmuara gjatë punës. Pikat [ ] duhet të kontrollohen dhe të shënohen vetëm pasi të verifikohen.

---

## 14. Përfundimi

Publikimi është faza përfundimtare e zhvillimit të aplikacionit. Përmes GitHub Pages, projekti “Garat e Shkollës – Ekipet dhe Rezultatet” është bërë i qasshëm në internet.

Gjatë kësaj faze janë organizuar skedarët e projektit, është konfiguruar publikimi përmes degës main dhe folderit / (root), si dhe janë dokumentuar mjediset e zhvillimit, testimit dhe publikimit.

Gjithashtu janë përfshirë siguria, privatësia, licenca MIT, materialet e jashtme, dokumentimi dhe plani i rollback-ut.

Aplikacioni mbetet demonstrues dhe përdor localStorage për ruajtjen lokale të të dhënave, ndërsa databaza SQL modelohet dhe testohet veçmas.

**Lidhja e aplikacionit:**

https://theprofessor-cmd.github.io/Garat-e-shkoll-s-Ekipet-dhe-Rezultatet/
