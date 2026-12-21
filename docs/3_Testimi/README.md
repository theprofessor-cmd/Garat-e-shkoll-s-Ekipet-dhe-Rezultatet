# Moduli 4 – Testimi i aplikacioneve

## 1. Plani i testimit

### 1.1 Qëllimi i testimit

Qëllimi i testimit është të kontrollohet nëse aplikacioni "Garat e Shkollës – Ekipet dhe Rezultatet" funksionon sipas kërkesave të përcaktuara. Testimi synon të zbulojë gabimet në shfaqjen e të dhënave, menaxhimin e ekipeve, garave, pjesëmarrjeve, rezultateve, kërkimit dhe ruajtjes së të dhënave.

### 1.2 Fushëveprimi

Testimi përfshin:
- Hapjen e faqes dhe shfaqjen e të dhënave.
- Shtimin e ekipeve.
- Ndryshimin dhe fshirjen e ekipeve.
- Kontrollimin e emrave të përsëritur.
- Kërkimin dhe filtrimin e ekipeve.
- Shtimin e garave.
- Regjistrimin e pjesëmarrjeve.
- Kontrollimin e rezultateve dhe pikëve.
- Ruajtjen e të dhënave në localStorage.
- Kontrollimin e databazës SQL dhe kufizimeve të saj.
- Kontrollimin e faqes në madhësi të ndryshme të ekranit.

### 1.3 Mjedisi i testimit

| Elementi | Përshkrimi |
|---|---|
| Sistemi operativ | Windows |
| Shfletuesi | Google Chrome |
| Pajisja | Kompjuter dhe telefon |
| Editor | Visual Studio Code |
| Testimi i databazës | MySQL/MariaDB në phpMyAdmin |
| Testimi i faqes | GitHub Pages |
| Veglat shtesë | DevTools (F12), Console |

### 1.4 Të dhënat e testimit

Përdoren të dhëna fiktive për të shmangur përdorimin e informatave personale.

Shembuj:
- Ekipet: Alfa, Beta, Gamma, Delta dhe Zeta.
- Klasa: X-5.
- Gara: Garë testuese.
- Sporti: Futboll.
- Pikët: 90, 78, 85, 0 dhe -5.
- Kërkimi: Alfa dhe Omega.

### 1.5 Orari i testimit

| Faza | Aktiviteti |
|---|---|
| Faza 1 | Kontrollimi i hapjes dhe shfaqjes së faqes |
| Faza 2 | Testimi i shtimit, ndryshimit dhe fshirjes |
| Faza 3 | Testimi i kërkimit dhe validimit |
| Faza 4 | Testimi i ruajtjes së të dhënave |
| Faza 5 | Testimi i databazës SQL |
| Faza 6 | Smoke test para publikimit |

### 1.6 Kriteret e suksesit

Testi konsiderohet i kaluar kur:
- Rezultati real përputhet me rezultatin e pritur.
- Të dhënat e pavlefshme refuzohen.
- Funksionet kryejnë veprimet e kërkuara.
- Të dhënat ruhen pas rifreskimit.
- Nuk paraqiten gabime të papritura në Console.
- Faqja është e përdorshme edhe në madhësi mobile.

---

## 2. Skenarët e testimit për katër funksione

### Skenari 1 – Menaxhimi i ekipeve (CRUD)

**Qëllimi:** Të kontrollohet nëse përdoruesi mund të shtojë, shfaqë, ndryshojë dhe fshijë ekipe.

Hapat:
1. Hap faqen kryesore.
2. Shto ekipin Zeta.
3. Kontrollo nëse shfaqet në listë.
4. Ndrysho klasën e ekipit.
5. Kontrollo nëse ndryshimi ruhet.
6. Fshije ekipin.
7. Kontrollo nëse largohet nga lista.

Rezultati i pritur: Të gjitha veprimet duhet të kryhen siç duhet.

### Skenari 2 – Kërkimi i ekipeve

**Qëllimi:** Të kontrollohet funksioni i kërkimit.

Hapat:
1. Hap pjesën e ekipeve.
2. Shkruaj emrin Alfa në fushën e kërkimit.
3. Kontrollo rezultatet.
4. Shkruaj një emër që nuk ekziston, si Omega.

Rezultati i pritur: Shfaqen vetëm ekipet që përputhen me kërkimin. Kur nuk ka përputhje, shfaqet rezultat bosh ose mesazh përkatës.

### Skenari 3 – Menaxhimi i garave dhe pjesëmarrjeve

**Qëllimi:** Të kontrollohet shtimi i garave dhe regjistrimi i ekipeve pjesëmarrëse.

Hapat:
1. Hap pjesën e garave.
2. Shto një garë testuese.
3. Kontrollo nëse gara shfaqet.
4. Zgjidh një ekip ekzistues.
5. Regjistro pjesëmarrjen.
6. Kontrollo të dhënat e regjistruara.

Rezultati i pritur: Gara dhe pjesëmarrja duhet të shfaqen me të dhënat e sakta.

### Skenari 4 – Validimi dhe ruajtja

**Qëllimi:** Të kontrollohet nëse aplikacioni pranon të dhëna të vlefshme, refuzon të dhënat e pavlefshme dhe ruan të dhënat.

Hapat:
1. Provo të plotësosh një fushë të detyrueshme pa të dhëna.
2. Provo të regjistrosh pikë negative.
3. Kontrollo mesazhet e validimit.
4. Shto një ekip me të dhëna të vlefshme.
5. Rifresko faqen.
6. Kontrollo nëse ekipi vazhdon të shfaqet.

Rezultati i pritur: Të dhënat e pavlefshme refuzohen, ndërsa të dhënat e vlefshme ruhen.

---

## 3. Kërkesat e paqarta dhe rishkrimi i tyre

Gjatë analizimit të kërkesave u identifikuan dy kërkesa që nuk ishin mjaftueshëm të qarta dhe të matshme.

### Kërkesa e parë

**Formulimi i paqartë:** Sistemi duhet të jetë i shpejtë.

**Problemi:** Nuk përcaktohet se sa kohë duhet të zgjasë hapja e faqes.

**Formulimi i përmirësuar:** Faqja kryesore duhet të shfaqet brenda 3 sekondave në kushte normale të internetit dhe në një pajisje që i plotëson kërkesat e shfletuesit.

**Mënyra e verifikimit:** Matet koha e hapjes së faqes në shfletues.

### Kërkesa e dytë

**Formulimi i paqartë:** Aplikacioni duhet të jetë i lehtë për përdorim.

**Problemi:** Nuk përcaktohet se cilat veprime duhet të mund t'i kryejë përdoruesi.

**Formulimi i përmirësuar:** Përdoruesi duhet të mund të shtojë një ekip duke plotësuar fushat e kërkuara dhe të marrë mesazh konfirmimi ose gabimi pas dërgimit të formularit.

**Mënyra e verifikimit:** Provohet shtimi i ekipit me të dhëna të vlefshme dhe të pavlefshme.

---

## 4. Klasat e ekuivalencës

Klasat e ekuivalencës ndajnë të dhënat në grupe të vlefshme dhe të pavlefshme. Në vend që të testohen të gjitha vlerat, testohen përfaqësues nga secili grup.

| Fusha | Klasa e vlefshme | Klasa e pavlefshme | Shembull |
|---|---|---|---|
| Emri i ekipit | Emër i plotësuar dhe unik | Emër bosh | Alfa / bosh |
| Emri i ekipit | Emër unik | Emër i përsëritur | Zeta / Alfa përsëri |
| Klasa | Tekst i plotësuar | Fushë bosh | X-5 / bosh |
| Pikët | Numër zero ose pozitiv | Numër negativ | 0, 50 / -5 |
| Pikët | Vlerë numerike | Tekst ose karaktere | 80 / abc |
| Kërkimi | Emër që ekziston | Emër që nuk ekziston | Alfa / Omega |

### Përfundimi

Klasat e ekuivalencës ndihmojnë që testimi të jetë më i organizuar dhe të kontrollohen rastet kryesore pa pasur nevojë të provohet çdo vlerë e mundshme.

---

## 5. Vlerat kufitare

Vlerat kufitare janë vlerat që gjenden në kufirin e pranimit ose refuzimit të të dhënave.

Për fushën e pikëve, duke marrë parasysh kufirin minimal zero:

| Vlera | Përshkrimi | Rezultati i pritur |
|---|---|---|
| -1 | Një njësi nën kufirin minimal | Refuzohet |
| 0 | Kufiri minimal | Pranohet |
| 1 | Një njësi mbi kufirin minimal | Pranohet |

Për fushën e emrit të ekipit, nëse fusha është e detyrueshme:

| Vlera | Përshkrimi | Rezultati i pritur |
|---|---|---|
| Bosh | Pa karaktere | Refuzohet |
| A | Një karakter | Kontrollohet sipas rregullave të emrit |
| Alfa | Emër i plotësuar | Pranohet nëse është unik |

**Shënim:** Kufiri maksimal i pikëve ose gjatësia maksimale e emrit duhet të përcaktohen në rregullat e aplikacionit para se të testohen si kufij.

---

## 6. Dhjetë test cases

| ID | Veprimi | Të dhënat | Rezultati i pritur | Rezultati real / statusi |
|---|---|---|---|---|
| TC01 | Hap faqen | URL e GitHub Pages | Faqja hapet pa gabime | Në pritje të verifikimit |
| TC02 | Shto ekip | Zeta, X-5, Demo | Ekipi shfaqet në listë | Në pritje të verifikimit |
| TC03 | Shto ekip me emër ekzistues | Alfa | Shfaqet mesazh gabimi | Në pritje të verifikimit |
| TC04 | Ndrysho ekip | Ndrysho klasën e Zeta | Ndryshimi ruhet | Në pritje të verifikimit |
| TC05 | Fshi ekip | Zgjidh Zeta | Ekipi hiqet nga lista | Në pritje të verifikimit |
| TC06 | Kërko ekip | Alfa | Shfaqen vetëm përputhjet | Në pritje të verifikimit |
| TC07 | Shto garë | Garë testuese, Sport, datë | Gara shfaqet në kartela | Në pritje të verifikimit |
| TC08 | Regjistro pjesëmarrje | Ekip dhe garë ekzistuese | Pjesëmarrja ruhet | Në pritje të verifikimit |
| TC09 | Shto rezultat negativ | -5 pikë | Validimi e refuzon | Në pritje të verifikimit |
| TC10 | Rifresko faqen | Pas shtimit të një ekipi | Të dhënat mbeten | Kaluar – është kontrolluar me F5 |

**Shënim:** Për TC10 është verifikuar që të dhënat e ekipit mbeten pas rifreskimit. Për testet e tjera plotësohet rezultati real pasi të kryhen.

---

## 7. Matrica e testimit

| Funksioni | TC01 | TC02 | TC03 | TC04 | TC05 | TC06 | TC07 | TC08 | TC09 | TC10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Hapja | ✓ | | | | | | | | | |
| CRUD ekip | | ✓ | ✓ | ✓ | ✓ | | | | | |
| Kërkimi | | | | | | ✓ | | | | |
| Gara/pjesëmarrja | | | | | | | ✓ | ✓ | | |
| Validimi | | | ✓ | | | | | | ✓ | |
| Ruajtja | | ✓ | | ✓ | | | ✓ | ✓ | | ✓ |

---

## 8. Matrica e gjurmueshmërisë

Matrica e gjurmueshmërisë lidh kërkesat funksionale me testet përkatëse. Në këtë mënyrë mund të kontrollohet nëse secila kërkesë është testuar.

| ID e kërkesës | Kërkesa | Test cases | Mbulimi |
|---|---|---|---|
| KF01 | Faqja duhet të hapet dhe të shfaqë të dhënat | TC01 | Po |
| KF02 | Përdoruesi mund të shtojë ekip | TC02 | Po |
| KF03 | Sistemi kontrollon emrat e përsëritur | TC03 | Po |
| KF04 | Përdoruesi mund të ndryshojë dhe fshijë ekip | TC04, TC05 | Po |
| KF05 | Përdoruesi mund të kërkojë ekipe | TC06 | Po |
| KF06 | Përdoruesi mund të shtojë gara | TC07 | Po |
| KF07 | Përdoruesi mund të regjistrojë pjesëmarrje | TC08 | Po |
| KF08 | Sistemi kontrollon vlefshmërinë e pikëve | TC09 | Po |
| KF09 | Sistemi ruan të dhënat pas rifreskimit | TC10 | Po |

---

## 9. Analiza e rrezikut

Rreziku vlerësohet sipas dy faktorëve: gjasës së ndodhjes dhe dëmit që mund të shkaktojë.

**Formula:**

Rreziku = Gjasat × Dëmi

Shkalla e vlerësimit:
- 1 = I ulët
- 2 = Mesatar
- 3 = I lartë

Prioritetet:
- 1–2: Prioritet i ulët.
- 3–4: Prioritet mesatar.
- 6–9: Prioritet i lartë.

| Rreziku | Gjasat | Dëmi | Rezultati | Prioriteti |
|---|---:|---:|---:|---|
| Humbja e të dhënave pas rifreskimit | 2 | 3 | 6 | I lartë |
| Pranimi i pikëve negative | 2 | 3 | 6 | I lartë |
| Dublikimi i ekipeve | 2 | 2 | 4 | Mesatar |
| Kërkimi nuk shfaq rezultatet e sakta | 2 | 2 | 4 | Mesatar |
| Faqja nuk përshtatet në telefon | 3 | 2 | 6 | I lartë |
| Gabimet në lidhjet mes tabelave SQL | 2 | 3 | 6 | I lartë |

### Masat për zvogëlimin e rrezikut

- Të kontrollohet ruajtja e të dhënave pas rifreskimit.
- Të përdoret validimi për pikët dhe fushat e detyrueshme.
- Të kontrollohen emrat e përsëritur.
- Të testohen kërkimet me emra ekzistues dhe joekzistues.
- Të kontrollohet pamja në madhësi të ndryshme të ekranit.
- Të përdoren kufizimet PRIMARY KEY dhe FOREIGN KEY në databazë.

---

## 10. Testet e databazës SQL

Janë kryer dy teste për të kontrolluar kufizimet e databazës.

### Testi SQL 1 – Foreign Key i pavlefshëm

**Qëllimi:** Të kontrollohet nëse databaza refuzon një pjesëmarrje që nuk ekziston.

**Veprimi:** U provua futja e një rezultati me `participation_id = 99999`.

**Rezultati i pritur:** Databaza duhet ta refuzojë futjen, sepse pjesëmarrja me këtë ID nuk ekziston.

**Rezultati real:** MySQL e refuzoi futjen me gabimin `#1452`, që lidhet me kufizimin `fk_result_part`.

**Përfundimi:** Testi kaloi. Foreign Key funksionon siç duhet.

### Testi SQL 2 – Pikët negative

**Qëllimi:** Të kontrollohet nëse databaza refuzon pikët negative.

**Veprimi:** U provua futja e një rezultati me `points = -5`.

**Rezultati i pritur:** Databaza duhet ta refuzojë vlerën negative.

**Rezultati real:** MySQL e refuzoi futjen me gabimin `#4025`, për shkak të kufizimit `chk_points`.

**Përfundimi:** Testi kaloi. CHECK constraint funksionon siç duhet.

**Versioni i databazës:** Të plotësohet sipas versionit real të MySQL/MariaDB që shfaqet në phpMyAdmin.

---

## 11. Smoke test para publikimit

Para publikimit në GitHub Pages kryhen këto kontrolle:

1. Hapet URL-ja e GitHub Pages.
2. Kontrollohen skedat dhe lidhjet.
3. Shtohet një ekip fiktiv.
4. Ndryshohet ekipi.
5. Fshihet ekipi.
6. Kërkohet një emër ekipi.
7. Rifreskohet faqja dhe kontrollohet ruajtja.
8. Hapet DevTools me F12.
9. Kontrollohet Console për gabime.
10. Kontrollohet faqja në madhësi ekrani mobile.

## 12. Përfundimi i testimit

Testimi është pjesë e rëndësishme e zhvillimit të aplikacionit, sepse ndihmon në zbulimin e gabimeve para publikimit. Përmes test cases, klasave të ekuivalencës, vlerave kufitare, analizës së rrezikut dhe matricës së gjurmueshmërisë kontrollohet përputhja e aplikacionit me kërkesat.

Dy testet SQL konfirmuan se databaza refuzon lidhjet e pavlefshme dhe pikët negative. Testimi i aplikacionit vazhdon me kontrollimin e të gjitha funksioneve dhe pamjes në pajisje të ndryshme.
