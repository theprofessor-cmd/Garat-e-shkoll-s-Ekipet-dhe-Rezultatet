# Moduli 4 – Testimi i aplikacioneve

## 1. Plani i testimit

### 1.1 Qëllimi i testimit

Qëllimi i testimit është të kontrollohet nëse aplikacioni “Garat e Shkollës – Ekipet dhe Rezultatet” funksionon sipas kërkesave të përcaktuara në modulet paraprake.

Testimi synon të zbulojë gabimet, të kontrollojë funksionet kryesore dhe të sigurojë që aplikacioni është i përdorshëm dhe funksionon siç duhet.

### 1.2 Fushëveprimi i testimit

| Pjesa e aplikacionit | Çfarë testohet |
|---|---|
| Faqja kryesore | Hapja dhe shfaqja e elementeve |
| Ekipet | Shfaqja, shtimi, ndryshimi dhe fshirja |
| Kërkimi | Kërkimi i ekipeve dhe rezultateve |
| Garat | Regjistrimi dhe shfaqja e garave |
| Pjesëmarrjet | Regjistrimi i ekipeve në gara |
| Rezultatet | Shfaqja e pikëve dhe pozitave |
| Ruajtja | Ruajtja e të dhënave me localStorage |
| Databaza | Kontrollimi i kufizimeve SQL |

### 1.3 Mjedisi i testimit

| Elementi | Përshkrimi |
|---|---|
| Sistemi operativ | Windows |
| Redaktori i kodit | Visual Studio Code |
| Shfletuesi | Google Chrome |
| Gjuhët programuese | HTML, CSS, JavaScript |
| Developer Tools | Google Chrome – F12 |
| Databaza | MySQL/MariaDB |
| Mjeti për databazë | phpMyAdmin |
| Platforma e publikimit | GitHub Pages |

### 1.4 Të dhënat e testimit

Për testim përdoren të dhëna demonstrimi dhe jo të dhëna personale.

| Të dhënat | Vlera e testimit |
|---|---|
| Emri i ekipit | Zeta |
| Klasa | X-5 |
| Emri për kërkim | Alfa |
| Emri i garës | Gara testuese |
| Kategoria | Sport |
| Pikët pozitive | 50 |
| Pikët zero | 0 |
| Pikët negative | -5 |
| ID joekzistuese | 99999 |

### 1.5 Orari i testimit

| Faza | Aktiviteti |
|---|---|
| Para testimit | Përgatitja e të dhënave dhe hapja e aplikacionit |
| Testimi fillestar | Kontrollimi i hapjes dhe shfaqjes së faqes |
| Testimi funksional | Kontrollimi i ekipeve, garave dhe rezultateve |
| Testimi i validimit | Kontrollimi i të dhënave të vlefshme dhe të pavlefshme |
| Testimi i databazës | Kontrollimi i kufizimeve SQL |
| Testimi pas publikimit | Kontrollimi i versionit në GitHub Pages |
| Pas testimit | Dokumentimi i rezultateve dhe problemeve |

### 1.6 Kriteret e suksesit

Testimi konsiderohet i suksesshëm kur:

- Faqja hapet pa probleme.
- Funksionet kryesore punojnë sipas kërkesave.
- Të dhënat e pavlefshme refuzohen kur ekziston kufizimi përkatës.
- Të dhënat ruhen pas rifreskimit.
- Nuk shfaqen gabime që pengojnë përdorimin e aplikacionit.
- Kufizimet e databazës respektohen.

Një test shënohet i kaluar vetëm kur rezultati real përputhet me rezultatin e pritur.

---

## 2. Skenarët e testimit

### Skenari 1 – Menaxhimi i ekipeve (CRUD)

**Qëllimi:** Kontrollimi i shfaqjes, shtimit, ndryshimit dhe fshirjes së ekipeve.

**Hapat:**

1. Hapet aplikacioni.
2. Kontrollohet lista e ekipeve.
3. Shtohet një ekip i ri.
4. Kontrollohet nëse ekipi shfaqet në listë.
5. Ndryshohen të dhënat e ekipit.
6. Kontrollohet ndryshimi.
7. Fshihet ekipi.
8. Kontrollohet nëse është larguar nga lista.

**Rezultati i pritur:** Ekipi shfaqet, shtohet, ndryshohet dhe fshihet sipas veprimit të përdoruesit.

### Skenari 2 – Kërkimi

**Qëllimi:** Kontrollimi i funksionit të kërkimit.

**Hapat:**

1. Hapet pjesa e kërkimit.
2. Shkruhet emri i një ekipi ose rezultati ekzistues.
3. Kontrollohen rezultatet.
4. Shkruhet një emër që nuk ekziston.
5. Kontrollohet reagimi i aplikacionit.

**Rezultati i pritur:** Aplikacioni shfaq rezultatet që përputhen me kërkimin.

### Skenari 3 – Garat dhe pjesëmarrjet

**Qëllimi:** Kontrollimi i regjistrimit të garave dhe pjesëmarrjeve.

**Hapat:**

1. Hapet pjesa e garave.
2. Shtohet një garë testuese.
3. Kontrollohet nëse gara shfaqet në listë.
4. Zgjidhet një ekip dhe një garë ekzistuese.
5. Regjistrohet pjesëmarrja, nëse funksioni është i disponueshëm.
6. Kontrollohet nëse pjesëmarrja është regjistruar.

**Rezultati i pritur:** Gara dhe pjesëmarrja regjistrohen me të dhënat e sakta.

### Skenari 4 – Validimi dhe ruajtja

**Qëllimi:** Kontrollimi i të dhënave të pavlefshme dhe ruajtjes së të dhënave.

**Hapat:**

1. Provohet shtimi i ekipit pa emër.
2. Provohet shtimi i ekipit me vetëm hapësira.
3. Kontrollohet nëse aplikacioni i refuzon.
4. Shtohet një ekip me të dhëna të vlefshme.
5. Rifreskohet faqja me F5.
6. Kontrollohet nëse ekipi vazhdon të shfaqet.

**Rezultati i pritur:** Të dhënat e pavlefshme refuzohen dhe të dhënat e vlefshme ruhen.

---

## 3. Rishkrimi i dy kërkesave të paqarta

Disa kërkesa duhet të formulohen më qartë në mënyrë që të mund të testohen.

### Kërkesa 1 – Shtimi dhe validimi i ekipeve

**Formulimi i paqartë:**

Sistemi duhet të lejojë shtimin e ekipeve.

**Formulimi i përmirësuar:**

Sistemi duhet të lejojë shtimin e një ekipi vetëm kur fusha e emrit përmban së paku një karakter që nuk është hapësirë. Kur të dhënat janë të vlefshme, ekipi duhet të ruhet dhe të shfaqet në listën e ekipeve.

**Mënyra e testimit:**

Provohet shtimi i një ekipi me emër të zbrazët, vetëm me hapësira dhe me emër të vlefshëm.

### Kërkesa 2 – Ruajtja e të dhënave

**Formulimi i paqartë:**

Sistemi duhet t'i ruajë të dhënat.

**Formulimi i përmirësuar:**

Kur një ekip shtohet ose ndryshohet, të dhënat duhet të ruhen në localStorage të shfletuesit dhe të mbeten të disponueshme pas rifreskimit të faqes në të njëjtin shfletues.

**Mënyra e testimit:**

Shtohet një ekip, rifreskohet faqja me F5 dhe kontrollohet nëse ekipi vazhdon të shfaqet.

---

## 4. Klasat e ekuivalencës

Klasat e ekuivalencës ndajnë të dhënat në grupe të vlefshme dhe të pavlefshme. Nga secili grup zgjidhet një shembull për testim.

| Fusha | Klasa e vlefshme | Klasa e pavlefshme | Shembulli |
|---|---|---|---|
| Emri i ekipit | Emër me karaktere | Bosh ose vetëm hapësira | Zeta / bosh |
| Klasa | Vlerë e plotësuar dhe e lejuar | Fushë e zbrazët | X-5 / bosh |
| Pikët | Numër zero ose pozitiv | Numër negativ | 50 / -5 |
| Kërkimi | Emër që ekziston | Emër që nuk ekziston | Alfa / NukEkziston |
| ID e pjesëmarrjes | ID që ekziston | ID që nuk ekziston | 1 / 99999 |

Këto klasa ndihmojnë në testimin e rasteve të ndryshme pa pasur nevojë të provohen të gjitha vlerat e mundshme.

---

## 5. Testimi i vlerave kufitare

Testimi i vlerave kufitare kontrollon sjelljen e sistemit në kufirin e pranimit dhe afër tij.

### 5.1 Pikët

| Vlera | Kuptimi | Rezultati i pritur |
|---|---|---|
| -1 | Nën kufirin minimal | Refuzohet |
| 0 | Në kufirin minimal | Pranohet |
| 1 | Mbi kufirin minimal | Pranohet |

### 5.2 Emri i ekipit

| Vlera | Kuptimi | Rezultati i pritur |
|---|---|---|
| Fushë e zbrazët | Pa karaktere | Refuzohet |
| Vetëm hapësira | Pa emër të vlefshëm | Refuzohet |
| A | Një karakter | Pranohet nëse validimi nuk ka kufizim tjetër |
| Alfa | Emër normal | Pranohet |

**Shënim:** Nuk caktohet gjatë këtij testimi një gjatësi maksimale e emrit, sepse nuk është specifikuar një kufizim i tillë në kërkesat e projektit.

---

## 6. Rastet e testimit (Test Cases)

Në tabelën e mëposhtme paraqiten dhjetë raste testimi me parakushtet, të dhënat, veprimet dhe rezultatet.

| ID | Parakushti | Veprimi dhe të dhënat | Rezultati i pritur | Rezultati real / Statusi |
|---|---|---|---|---|
| TC01 | Faqja është publikuar | Hapet linku i GitHub Pages | Faqja hapet dhe shfaqet lista e ekipeve | Kaluar – faqja hapet |
| TC02 | Aplikacioni është hapur | Shtohet ekipi Zeta, klasa X-5 | Ekipi shfaqet në listë | Kaluar – Zeta u shtua dhe u shfaq |
| TC03 | Aplikacioni është hapur | Provohet shtimi i ekipit pa emër | Aplikacioni nuk duhet të lejojë shtimin e ekipit pa emër | Në pritje të testimit |
| TC04 | Ekipi Zeta ekziston | Ndryshohen të dhënat e Zeta | Ndryshimi shfaqet në listë | Në pritje të testimit |
| TC05 | Ekipi Zeta ekziston | Fshihet ekipi Zeta | Ekipi largohet nga lista | Në pritje të testimit |
| TC06 | Ekziston një rezultat që mund të kërkohet | Kërkohet një rezultat me emër ose term përkatës | Shfaqet rezultati që përputhet me kërkimin | Në pritje të testimit |
| TC07 | Aplikacioni është hapur | Shtohet një garë testuese | Gara shfaqet në listë | Në pritje të testimit |
| TC08 | Ekziston një rezultat në aplikacion | Hapet pjesa e rezultateve | Rezultati shfaqet me pikët dhe pozitën përkatëse | Në pritje të testimit |
| TC09 | Databaza është hapur në phpMyAdmin | Provohen pikët negative -5 | Databaza e refuzon vlerën | Kaluar – gabimi #4025 CONSTRAINT failed |
| TC10 | Ekziston një ekip i ruajtur | Rifreskohet faqja me F5 | Ekipi vazhdon të shfaqet | Kaluar – ekipi mbeti pas rifreskimit |

**Shënim:** Testet në pritje nuk konsiderohen të kaluara derisa të kryhen praktikisht. Rezultati duhet të plotësohet sipas asaj që ndodh realisht.

---

## 7. Matrica e testimit

Kjo matricë tregon lidhjen ndërmjet funksioneve të aplikacionit dhe rasteve të testimit.

| Funksioni | Rastet e testimit |
|---|---|
| Hapja dhe shfaqja e ekipeve | TC01 |
| Shtimi i ekipeve | TC02, TC03 |
| Ndryshimi i ekipeve | TC04 |
| Fshirja e ekipeve | TC05 |
| Kërkimi i rezultateve | TC06 |
| Regjistrimi i garave | TC07 |
| Shfaqja e rezultateve | TC08 |
| Kontrollimi i pikëve negative | TC09 |
| Ruajtja e të dhënave | TC10 |

---

## 8. Matrica e gjurmueshmërisë

Matrica e gjurmueshmërisë lidh kërkesat funksionale të përcaktuara në Modulin 2 me rastet përkatëse të testimit në Modulin 4.

| ID | Kërkesa funksionale nga Moduli 2 | Testet përkatëse |
|---|---|---|
| FR01 | Sistemi duhet të mundësojë shfaqjen e ekipeve. | TC01 |
| FR02 | Sistemi duhet të mundësojë shtimin e ekipeve. | TC02, TC03 |
| FR03 | Administratori mund të ndryshojë të dhënat e ekipeve. | TC04 |
| FR04 | Administratori mund të fshijë ekipe. | TC05 |
| FR05 | Sistemi duhet të mundësojë regjistrimin e garave. | TC07 |
| FR06 | Sistemi duhet të shfaqë dhe kërkojë rezultatet. | TC06, TC08 |

### Kontrollet shtesë

| Kontrolli | Testi | Qëllimi |
|---|---|---|
| Ruajtja e të dhënave | TC10 | Kontrollimi i ruajtjes pas rifreskimit |
| Kufizimi i pikëve | TC09 | Kontrollimi i refuzimit të pikëve negative |
| Lidhja në databazë | Testi SQL me ID 99999 | Kontrollimi i FOREIGN KEY |

**Shënim:** TC09, TC10 dhe testi SQL janë kontrolle shtesë të databazës dhe ruajtjes së të dhënave. Ato nuk paraqiten si kërkesa të reja funksionale në Modulin 2.

---

## 9. Analiza e rrezikut dhe prioriteti

Rreziku vlerësohet duke shumëzuar gjasën e ndodhjes me dëmin që mund të shkaktojë.

**Formula: Rreziku = Gjasa × Dëmi**

Shkalla e vlerësimit:

- 1 = E ulët
- 2 = Mesatare
- 3 = E lartë

Klasifikimi i prioritetit:

- 1–2 = Prioritet i ulët
- 3–4 = Prioritet mesatar
- 6–9 = Prioritet i lartë

### 9.1 Tabela e rreziqeve

| ID | Rreziku | Gjasa | Dëmi | Rezultati | Prioriteti |
|---|---|---:|---:|---:|---|
| R01 | Humbja e të dhënave lokale | 2 | 3 | 6 | I lartë |
| R02 | Pranimi i pikëve negative | 2 | 3 | 6 | I lartë |
| R03 | Regjistrimi me ID joekzistuese | 2 | 3 | 6 | I lartë |
| R04 | Shtimi i ekipeve të përsëritura | 2 | 2 | 4 | Mesatar |
| R05 | Mosfunksionimi i kërkimit | 2 | 2 | 4 | Mesatar |
| R06 | Problemet e paraqitjes në telefon | 2 | 2 | 4 | Mesatar |

### 9.2 Masat parandaluese

**R01 – Humbja e të dhënave lokale**

- Prioriteti: I lartë.
- Masa: Kontrollimi i localStorage pas rifreskimit dhe shmangia e fshirjes së të dhënave të shfletuesit.

**R02 – Pranimi i pikëve negative**

- Prioriteti: I lartë.
- Masa: Validimi i pikëve dhe përdorimi i kufizimit SQL CHECK.

**R03 – Regjistrimi me ID joekzistuese**

- Prioriteti: I lartë.
- Masa: Përdorimi i FOREIGN KEY në databazë.

**R04 – Shtimi i ekipeve të përsëritura**

- Prioriteti: Mesatar.
- Masa: Kontrollimi i emrave para ruajtjes, nëse ky është rregull i projektit.

**R05 – Mosfunksionimi i kërkimit**

- Prioriteti: Mesatar.
- Masa: Testimi me emra ekzistues dhe joekzistues.

**R06 – Problemet e paraqitjes në telefon**

- Prioriteti: Mesatar.
- Masa: Kontrollimi i aplikacionit në madhësi të ndryshme të ekranit.

---

## 10. Testimi i databazës SQL

Testimi i databazës realizohet veçmas në MySQL/MariaDB përmes phpMyAdmin. GitHub Pages nuk ekzekuton databazën SQL.

### 10.1 Kontrollimi i FOREIGN KEY

**Qëllimi:** Kontrollimi nëse databaza refuzon një rezultat me ID pjesëmarrjeje që nuk ekziston.

Komanda e provuar:

```sql
INSERT INTO results
(participation_id, points, position_no, comment_text)
VALUES (99999, 50, 1, 'Testim i lidhjes');
```

**Rezultati real:** Databaza e refuzoi komandën me gabimin:

`#1452 Cannot add or update a child row: a foreign key constraint fails`

**Përfundimi:** Testi kaloi, sepse databaza nuk lejoi lidhjen me një pjesëmarrje që nuk ekziston.

### 10.2 Kontrollimi i pikëve negative

**Qëllimi:** Kontrollimi nëse databaza refuzon pikët negative.

U provua ruajtja e vlerës `-5` për pikët.

**Rezultati real:** Databaza e refuzoi vlerën me gabimin:

`#4025 CONSTRAINT failed`

**Përfundimi:** Testi kaloi, sepse kufizimi CHECK nuk lejoi pikë negative.

---

## 11. Smoke Testing – Testimi i shpejtë pas publikimit

Smoke Testing është kontrollimi fillestar i funksioneve kryesore për të parë nëse aplikacioni mund të përdoret pas publikimit.

| ID | Kontrolli | Rezultati i pritur | Statusi |
|---|---|---|---|
| ST01 | Hapja e GitHub Pages | Faqja hapet pa problem | E konfirmuar |
| ST02 | Kontrollimi i menuve | Menytë funksionojnë | Në pritje |
| ST03 | Shtimi i ekipit | Ekipi shtohet | E konfirmuar |
| ST04 | Ndryshimi i ekipit | Ekipi përditësohet | Në pritje |
| ST05 | Fshirja e ekipit | Ekipi fshihet | Në pritje |
| ST06 | Kërkimi | Rezultati shfaqet | Në pritje |
| ST07 | Rifreskimi i faqes | Të dhënat mbeten | E konfirmuar |
| ST08 | Kontrollimi i Console me F12 | Nuk ka gabime JavaScript | Në pritje |

Pas çdo publikimi të ri duhet të përsëritet Smoke Testing për të kontrolluar nëse aplikacioni vazhdon të funksionojë.

---

## 12. Përfundimi

Testimi i aplikacionit “Garat e Shkollës – Ekipet dhe Rezultatet” ndihmon në kontrollimin e funksioneve, validimit të të dhënave dhe ruajtjes së tyre.

Në këtë modul janë përcaktuar qëllimi, fushëveprimi, mjedisi, të dhënat, orari dhe kriteret e suksesit. Janë përgatitur katër skenarë testimi, dhjetë raste testimi, klasat e ekuivalencës, vlerat kufitare dhe matricat e testimit dhe gjurmueshmërisë.

Gjithashtu është bërë analiza e rrezikut duke përdorur formulën gjasa × dëmi dhe janë përcaktuar prioritetet dhe masat parandaluese.

Testet praktike të kryera kanë treguar se databaza refuzon pikët negative dhe pjesëmarrjet me ID joekzistuese. Është konfirmuar edhe ruajtja e të dhënave pas rifreskimit të faqes.

Testet e tjera duhet të realizohen dhe rezultatet e tyre të dokumentohen para përfundimit të testimit.

Testimi duhet të përsëritet pas ndryshimeve të rëndësishme për të siguruar funksionimin e saktë të aplikacionit.
