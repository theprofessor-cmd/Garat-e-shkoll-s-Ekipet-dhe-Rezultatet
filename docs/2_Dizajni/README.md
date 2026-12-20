# Moduli 2 – Dizajnimi i aplikacioneve

## Palët e interesuara (stakeholders)
- Nxënësi/vizitori: shikon garat, ekipet dhe rezultatet.
- Organizatori/mësuesi: regjistron garat dhe pjesëmarrjet.
- Administratori: menaxhon të gjitha të dhënat.
- Shkolla: përfiton nga organizimi më i qartë.

## Kërkesat funksionale
1. Sistemi shfaq listën e ekipeve.
2. Administratori mund të shtojë ekip.
3. Administratori mund të ndryshojë dhe fshijë ekip.
4. Sistemi shfaq garat dhe datat.
5. Administratori regjistron ekipet në gara dhe ruan rezultatet.
6. Sistemi ofron kërkim, statistika dhe renditje sipas pikëve.

## Kërkesat jofunksionale
1. Faqja përshtatet në telefon, tablet dhe kompjuter.
2. Ndërfaqja duhet të jetë e qartë dhe e lehtë për përdorim.
3. Të dhënat e demonstrimit ruhen pas rifreskimit në të njëjtin shfletues.

## User stories
- Si nxënës, dua t'i shoh garat, që të di kur mbahen.
- Si vizitor, dua t'i shoh rezultatet, që të kuptoj renditjen.
- Si organizator, dua të regjistroj një ekip në garë, që pjesëmarrja të evidentohet.
- Si administrator, dua të shtoj një garë, që aktiviteti të paraqitet në sistem.
- Si administrator, dua të ndryshoj pikët, që rezultatet të jenë të sakta.

## Skica e ekranit
Faqja ka: header me navigim, hero, kartela statistikash, kartela të garave, panel menaxhimi me skeda, lista e ekipeve dhe renditja. Shiko `erd/erd.png` për modelin e databazës dhe faqen e aplikacionit për dizajnin e realizuar.

## Entitetet kryesore
| Entiteti | Atributet | Rregullat kryesore |
|---|---|---|
| teams | team_id, team_name, class_name, captain_name | PK, emri NOT NULL dhe UNIQUE |
| students | student_id, full_name, class_name, email_demo | PK, emri NOT NULL, email UNIQUE |
| team_members | team_id, student_id, joined_on | PK e përbërë, FK, DEFAULT CURRENT_DATE |
| competitions | competition_id, title, category, competition_date, status | PK, NOT NULL, CHECK për kategori/status |
| participations | participation_id, team_id, competition_id, status | PK, FK, UNIQUE(team_id, competition_id) |
| results | result_id, participation_id, points, position_no | PK, FK UNIQUE, CHECK points >= 0 |

## Matrica CRUD
| Roli | Ekipet | Garat | Pjesëmarrjet | Rezultatet |
|---|---|---|---|---|
| Vizitor/nxënës | R | R | R | R |
| Organizator | R | C/R/U | C/R/U | R |
| Administrator | C/R/U/D | C/R/U/D | C/R/U/D | C/R/U/D |

C=Create, R=Read, U=Update, D=Delete.

## Marrëdhëniet ERD
- `teams` N:M `students` përmes `team_members`.
- `teams` N:M `competitions` përmes `participations`.
- `participations` 1:0..1 `results` (një pjesëmarrje mund të ketë zero ose një rezultat).

Skedari burimor është `erd/diagrami.drawio`; figura është `erd/erd.png`.

## Normalizimi deri në 3NF
Shembull i tabelës së keqorganizuar: `Ekipi, Klasa, Nxënësi1, Nxënësi2, Gara, Pikët`. Kjo përsërit të dhëna dhe kufizon numrin e nxënësve. Mund të krijojë anomali gjatë shtimit, ndryshimit ose fshirjes. Ndarja në `teams`, `students`, `team_members`, `competitions`, `participations`, `results` heq grupet e përsëritura. Çdo tabelë ruan të dhëna për një entitet; atributet jo-kyçe varen nga çelësi, çelësi i plotë dhe jo nga atribute të tjera jo-kyçe. Kjo e afron modelin me 3NF.

## Testimi i kufizimeve SQL
1. FK e pavlefshme: provo të shtosh pjesëmarrje me `team_id=9999` që nuk ekziston. Pritet refuzim nga FOREIGN KEY.
2. CHECK i pavlefshëm: provo të shtosh rezultat me `points=-5`. Pritet refuzim nga CHECK.

Ekzekutoji vetëm në databazën tënde testuese:
```sql
INSERT INTO participations (team_id, competition_id) VALUES (9999, 1);
INSERT INTO results (participation_id, points) VALUES (1, -5);
```
