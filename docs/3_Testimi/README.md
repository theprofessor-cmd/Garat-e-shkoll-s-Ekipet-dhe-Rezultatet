# Moduli 4 – Testimi i aplikacioneve

## 1. Plani i testimit

### 1.1 Qëllimi

Qëllimi i testimit është të kontrollohet nëse aplikacioni “Garat e Shkollës – Ekipet dhe Rezultatet” funksionon sipas kërkesave të përcaktuara.

Testohen:
- Hapja dhe shfaqja e faqes.
- Shtimi, ndryshimi dhe fshirja e ekipeve.
- Kërkimi i ekipeve.
- Shtimi i garave dhe pjesëmarrjeve.
- Validimi i të dhënave.
- Ruajtja e të dhënave me localStorage.
- Kufizimet e databazës SQL.
- Gabimet në Google Chrome Console.

### 1.2 Fushëveprimi

| Pjesa | Çfarë testohet |
|---|---|
| Faqja kryesore | Hapja dhe shfaqja e elementeve |
| Ekipet | Shtimi, ndryshimi dhe fshirja |
| Kërkimi | Gjetja e ekipeve |
| Garat | Shtimi i garave |
| Pjesëmarrjet | Regjistrimi i ekipeve në gara |
| Rezultatet | Kontrollimi i pikëve dhe pozitave |
| Ruajtja | Ruajtja me localStorage |
| Databaza | Kufizimet PRIMARY KEY, FOREIGN KEY dhe CHECK |

### 1.3 Mjedisi i testimit

| Pajisja/programi | Përdorimi |
|---|---|
| Kompjuteri | Ekzekutimi i aplikacionit |
| Visual Studio Code | Kontrollimi dhe ndryshimi i kodit |
| Google Chrome | Hapja dhe testimi i faqes |
| Developer Tools (F12) | Kontrollimi i gabimeve në Console |
| GitHub Pages | Testimi i versionit të publikuar |
| phpMyAdmin | Testimi i databazës MySQL/MariaDB |

### 1.4 Të dhënat e testimit

Përdoren të dhëna demonstrimi, jo të dhëna personale.

| Të dhënat | Shembulli |
|---|---|
| Emri i ekipit | Zeta |
| Klasa | X-5 |
| Përshkrimi | Ekip demonstrues |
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
| Gjatë testimit | Testimi i funksioneve dhe validimit |
| Pas testimit | Kontrollimi i rezultateve dhe gabimeve |
| Para publikimit | Smoke test në GitHub Pages |
| Pas publikimit | Kontrollimi i faqes online |

### 1.6 Kriteret e suksesit

Testimi konsiderohet i suksesshëm kur:
- Faqja hapet pa gabime.
- Funksionet kryesore punojnë sipas kërkesave.
- Të dhënat e pavlefshme refuzohen.
- Të dhënat ruhen pas rifreskimit.
- Nuk shfaqen gabime të papritura në Console.
- Kufizimet e databazës respektohen.

Një test shënohet i kaluar vetëm kur rezultati real përputhet me rezultatin e pritur.

## 2. Skenarët e testimit

### Skenari 1 – Menaxhimi i ekipeve (CRUD)

**Qëllimi:** Kontrollimi i shtimit, ndryshimit dhe fshirjes së ekipeve.

Hapat:
1. Hapet aplikacioni.
2. Shtohet ekipi Zeta.
3. Kontrollohet nëse shfaqet në listë.
4. Ndryshohet klasa e ekipit.
5. Kontrollohet ndryshimi.
6. Fshihet ekipi.
7. Kontrollohet nëse është larguar nga lista.

**Rezultati i pritur:** Ekipi shtohet, ndryshohet dhe fshihet sipas veprimit të përdoruesit.

### Skenari 2 – Kërkimi i ekipeve

**Qëllimi:** Kontrollimi i funksionit të kërkimit.

Hapat:
1. Hapet pjesa e ekipeve.
2. Shkruhet emri i një ekipi ekzistues.
3. Kontrollohen rezultatet.
4. Shkruhet një emër që nuk ekziston.
5. Kontrollohet reagimi i aplikacionit.

**Rezultati i pritur:** Shfaqen rezultatet që përputhen me kërkimin.

### Skenari 3 – Garat dhe pjesëmarrjet

**Qëllimi:** Kontrollimi i krijimit të garave dhe regjistrimit të pjesëmarrjeve.

Hapat:
1. Hapet pjesa e garave.
2. Shtohet një garë testuese.
3. Kontrollohet nëse shfaqet në listë.
4. Zgjidhet një ekip dhe një garë ekzistuese.
5. Regjistrohet pjesëmarrja.
6. Kontrollohet rezultati.

**Rezultati i pritur:** Gara dhe pjesëmarrja regjistrohen me të dhënat e sakta.

### Skenari 4 – Validimi dhe ruajtja

**Qëllimi:** Kontrollimi i të dhënave të pavlefshme dhe ruajtjes së të dhënave.

Hapat:
1. Provohet shtimi i ekipit pa emër.
2. Provohet përdorimi i një vlere të pavlefshme.
3. Kontrollohet nëse aplikacioni e refuzon.
4. Shtohet një ekip me të dhëna të vlefshme.
5. Rifreskohet faqja me F5.
6. Kontrollohet nëse ekipi vazhdon të shfaqet.

**Rezultati i pritur:** Të dhënat e pavlefshme refuzohen dhe të dhënat e vlefshme ruhen.

## 3. Rishkrimi i dy kërkesave të paqarta

### Kërkesa 1 – Validimi i emrit të ekipit

**Formulimi i paqartë:**  
Aplikacioni duhet të kontrollojë emrin e ekipit.

**Formulimi i përmirësuar:**  
Aplikacioni nuk duhet të lejojë shtimin e ekipit nëse fusha e emrit është bosh ose përmban vetëm hapësira. Kur përdoruesi vendos një emër të vlefshëm, aplikacioni duhet ta ruajë dhe ta shfaqë ekipin në listë.

**Mënyra e testimit:** Provohet emri bosh, vetëm hapësira dhe një emër i vlefshëm.

### Kërkesa 2 – Ruajtja e të dhënave

**Formulimi i paqartë:**  
Aplikacioni duhet t'i ruajë të dhënat.

**Formulimi i përmirësuar:**  
Kur përdoruesi shton ose ndryshon një ekip, aplikacioni duhet t'i ruajë të dhënat në localStorage dhe ato duhet të vazhdojnë të shfaqen pas rifreskimit të faqes në të njëjtin shfletues.

**Mënyra e testimit:** Shtohet një ekip, rifreskohet faqja me F5 dhe kontrollohet nëse ekipi vazhdon të shfaqet.

## 4. Klasat e ekuivalencës

Klasat e ekuivalencës ndajnë të dhënat në grupe të vlefshme dhe të pavlefshme. Nga secili grup zgjidhet një shembull për testim.

| Fusha | Klasa e vlefshme | Klasa e pavlefshme | Shembulli |
|---|---|---|---|
| Emri i ekipit | Emër me tekst | Bosh ose vetëm hapësira | Zeta / bosh |
| Klasa | Vlerë e lejuar | Bosh ose vlerë e palejuar | X-5 / bosh |
| Pikët | Numër zero ose pozitiv | Numër negativ | 50 / -5 |
| Kërkimi | Emër që ekziston | Emër që nuk ekziston | Alfa / NukEkziston |
| ID e pjesëmarrjes | ID ekzistuese | ID joekzistuese | 1 / 99999 |

Klasat e ekuivalencës ndihmojnë në testimin e rasteve të ndryshme pa pasur nevojë të provohen të gjitha vlerat e mundshme.

## 5. Vlerat kufitare

Testimi i vlerave kufitare kontrollon vlerat në kufirin e pranueshëm dhe afër tij.

### 5.1 Pikët

| Vlera | Kuptimi | Rezultati i pritur |
|---|---|---|
| -1 | Nën kufirin minimal | Refuzohet |
| 0 | Në kufirin minimal | Pranohet |
| 1 | Mbi kufirin minimal | Pranohet |

### 5.2 Emri i ekipit

| Vlera | Kuptimi | Rezultati i pritur |
|---|---|---|
| Bosh | Pa karaktere | Refuzohet |
| Hapësira | Pa emër të vlefshëm | Refuzohet |
| A | Një karakter | Kontrollohet validimi |
| Alfa | Emër normal | Pranohet |

**Shënim:** Nuk caktohet kufi maksimal i emrit pa pasur një rregull të tillë në kërkesat e aplikacionit.

## 6. Test Cases – Rastet e testimit

Në tabelën e mëposhtme paraqiten dhjetë raste testimi me parakushtet, të dhënat, hapat, rezultatin e pritur dhe rezultatin real.

| ID | Parakushti | Të dhënat dhe hapat | Rezultati i pritur | Rezultati real/statusi |
|---|---|---|---|---|
| TC01 | Faqja është publikuar | Hapet URL-ja e GitHub Pages | Faqja hapet pa gabime | Për t'u verifikuar |
| TC02 | Aplikacioni është hapur | Shtohet ekipi Zeta, klasa X-5 | Ekipi shfaqet në listë | Kaluar – Ekipi Zeta me klasën X-5 u shtua dhe u shfaq në listë. |
| TC03 | Ekipi Alfa ekziston | Provohet shtimi i ekipit Alfa edhe një herë | Duhet të zbatohet rregulli i unikësisë, nëse është përcaktuar | Për t'u verifikuar |
| TC04 | Ekipi Zeta ekziston | Ndryshohet klasa e Zeta | Ndryshimi shfaqet në listë | Për t'u verifikuar |
| TC05 | Ekipi Zeta ekziston | Fshihet ekipi Zeta | Ekipi largohet nga lista | Për t'u verifikuar |
| TC06 | Ekziston ekipi Alfa | Kërkohet emri Alfa | Shfaqet ekipi që përputhet | Për t'u verifikuar |
| TC07 | Aplikacioni është hapur | Shtohet gara Testuese, kategoria Sport dhe klasa X-5 | Gara shfaqet në listë | Për t'u verifikuar |
| TC08 | Ekziston ekipi dhe gara | Regjistrohet ekipi në garë | Pjesëmarrja regjistrohet | Për t'u verifikuar |
| TC09 | Databaza është hapur në phpMyAdmin | Provohet futja e pikëve -5 | Kufizimi CHECK e refuzon vlerën negative | Testuar – databaza e refuzoi vlerën negative (#4025). |
| TC10 | Ekziston një ekip i ruajtur | Rifreskohet faqja me F5 | Ekipi vazhdon të shfaqet | Kaluar – ekipi mbeti pas rifreskimit. |

**Shënim:** TC02 dhe TC10 janë shënuar të kaluara, ndërsa TC09 është testuar dhe databaza e ka refuzuar vlerën negative. Rastet e tjera duhet të provohen para se të shënohen si të kaluara.

## 7. Matrica e testimit

| Funksioni | Test Cases |
|---|---|
| Hapja e aplikacionit | TC01 |
| Shtimi i ekipeve | TC02 |
| Kontrollimi i ekipeve të përsëritura | TC03 |
| Ndryshimi i ekipeve | TC04 |
| Fshirja e ekipeve | TC05 |
| Kërkimi i ekipeve | TC06 |
| Shtimi i garave | TC07 |
| Regjistrimi i pjesëmarrjeve | TC08 |
| Validimi i pikëve në SQL | TC09 |
| Ruajtja e të dhënave | TC10 |

## 8. Matrica e gjurmueshmërisë

Matrica e gjurmueshmërisë lidh kërkesat funksionale me rastet e testimit përkatëse.

| ID | Kërkesa funksionale | Testet përkatëse |
|---|---|---|
| FR01 | Aplikacioni duhet të hapë faqen kryesore | TC01 |
| FR02 | Përdoruesi duhet të mund të shtojë ekipe | TC02 |
| FR03 | Aplikacioni duhet të kontrollojë ekipet e përsëritura | TC03 |
| FR04 | Përdoruesi duhet të mund të ndryshojë ekipe | TC04 |
| FR05 | Përdoruesi duhet të mund të fshijë ekipe | TC05 |
| FR06 | Përdoruesi duhet të mund të kërkojë ekipe | TC06 |
| FR07 | Përdoruesi duhet të mund të shtojë gara | TC07 |
| FR08 | Përdoruesi duhet të mund të regjistrojë pjesëmarrje | TC08 |
| FR09 | Databaza duhet të refuzojë pikët negative | TC09 |
| FR10 | Të dhënat e ruajtura duhet të mbeten pas rifreskimit | TC10 |

Këto ID janë identifikues të përdorur në këtë plan testimi. Ato duhet të përputhen me ID-të e kërkesave në Modulin 2, nëse atje janë emërtuar ndryshe.

## 9. Analiza e rrezikut

Rreziku llogaritet me formulën:

**Rreziku = Gjasat × Dëmi**

Përdoret shkalla nga 1 deri në 3:

- 1 = E ulët
- 2 = Mesatare
- 3 = E lartë

Për prioritetet përdoren këto nivele:
- 1–2: Prioritet i ulët.
- 3–4: Prioritet mesatar.
- 6–9: Prioritet i lartë.

### 9.1 Tabela e rreziqeve

| ID | Rreziku | Gjasat | Dëmi | Rezultati | Prioriteti |
|---|---|---:|---:|---:|---|
| R01 | Humbja e të dhënave lokale | 2 | 3 | 6 | I lartë |
| R02 | Pranimi i pikëve negative | 2 | 3 | 6 | I lartë |
| R03 | Pjesëmarrja me ID joekzistuese | 2 | 3 | 6 | I lartë |
| R04 | Ekipet e përsëritura | 2 | 2 | 4 | Mesatar |
| R05 | Mosfunksionimi i kërkimit | 2 | 2 | 4 | Mesatar |
| R06 | Pamja jo e përshtatshme në telefon | 2 | 2 | 4 | Mesatar |

### 9.2 Masat parandaluese

**R01 – Humbja e të dhënave lokale**
- Prioriteti: I lartë.
- Masa: Testimi i localStorage pas rifreskimit dhe shmangia e fshirjes së të dhënave të shfletuesit.

**R02 – Pikët negative**
- Prioriteti: I lartë.
- Masa: Validimi i pikëve dhe kufizimi SQL CHECK.

**R03 – ID joekzistuese**
- Prioriteti: I lartë.
- Masa: Përdorimi i FOREIGN KEY në databazë.

**R04 – Ekipet e përsëritura**
- Prioriteti: Mesatar.
- Masa: Kontrollimi i emrave para ruajtjes, nëse ky është rregull i projektit.

**R05 – Kërkimi**
- Prioriteti: Mesatar.
- Masa: Testimi me emra ekzistues dhe joekzistues.

**R06 – Pamja në telefon**
- Prioriteti: Mesatar.
- Masa: Kontrollimi i aplikacionit në madhësi të ndryshme të ekranit.

## 10. Testimi i databazës SQL

Testimi i databazës bëhet veçmas në MySQL/MariaDB përmes phpMyAdmin.

### 10.1 Testimi i FOREIGN KEY

**Qëllimi:** Kontrollimi nëse databaza refuzon pjesëmarrjen me ID që nuk ekziston.

Komanda e provuar:

```sql
INSERT INTO results
(participation_id, points, position_no, comment_text)
VALUES (99999, 50, 1, 'Testim i lidhjes');
```

**Rezultati real:** Databaza e refuzoi komandën me gabimin `#1452`, që tregon shkeljen e kufizimit FOREIGN KEY.

**Përfundimi:** Testi kaloi, sepse databaza nuk lejoi lidhjen me një pjesëmarrje që nuk ekziston.

### 10.2 Testimi i pikëve negative

**Qëllimi:** Kontrollimi nëse databaza refuzon pikët negative.

U provua ruajtja e vlerës `-5` për pikët.

**Rezultati real:** Databaza e refuzoi vlerën me gabimin `#4025 - CONSTRAINT failed`.

**Përfundimi:** Testi kaloi, sepse kufizimi CHECK nuk lejoi pikë negative.

## 11. Smoke Test – Testimi i shpejtë pas publikimit

Smoke test kontrollon funksionet kryesore pas publikimit për t'u siguruar që aplikacioni mund të përdoret.

| ID | Kontrolli | Rezultati i pritur | Statusi |
|---|---|---|---|
| ST01 | Hapja e GitHub Pages | Faqja hapet | E konfirmuar |
| ST02 | Kontrollimi i menuve | Menytë funksionojnë | Për t'u verifikuar |
| ST03 | Shtimi i ekipit | Ekipi shtohet | Për t'u verifikuar |
| ST04 | Ndryshimi i ekipit | Ekipi përditësohet | Për t'u verifikuar |
| ST05 | Fshirja e ekipit | Ekipi fshihet | Për t'u verifikuar |
| ST06 | Kërkimi | Rezultati shfaqet | Për t'u verifikuar |
| ST07 | Rifreskimi | Të dhënat mbeten | E konfirmuar |
| ST08 | Console me F12 | Nuk ka gabime JavaScript | Për t'u verifikuar |

Pas çdo publikimi të ri duhet të përsëritet smoke test.

## 12. Përfundimi

Testimi i aplikacionit “Garat e Shkollës – Ekipet dhe Rezultatet” ndihmon në kontrollimin e funksioneve, validimit të të dhënave dhe ruajtjes së tyre.

Në këtë modul janë përcaktuar qëllimi, fushëveprimi, mjedisi, të dhënat, orari dhe kriteret e suksesit. Janë përgatitur katër skenarë testimi, dhjetë raste testimi, klasat e ekuivalencës, vlerat kufitare dhe matrica e gjurmueshmërisë.

Gjithashtu është bërë analiza e rrezikut duke përdorur formulën gjasat × dëmi dhe janë përcaktuar prioritetet.

Testet SQL kanë treguar se databaza refuzon pjesëmarrjet me ID joekzistuese dhe pikët negative. Është konfirmuar edhe ruajtja e të dhënave pas rifreskimit të faqes.

Testimi duhet të përsëritet pas ndryshimeve të rëndësishme për të siguruar funksionimin e saktë të aplikacionit.
