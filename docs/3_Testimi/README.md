# Moduli 4 – Testimi i aplikacioneve

## Plani i testimit
Qëllimi është të kontrollohen shfaqja e të dhënave, CRUD, kërkimi, validimi dhe ruajtja. Testimi bëhet në shfletues desktop dhe në madhësi ekrani mobile. Të dhënat e testimit janë fiktive.

## 10 test cases
| ID | Veprimi | Të dhënat | Rezultati i pritur |
|---|---|---|---|
| TC01 | Hap faqen | — | Faqja hapet pa gabime |
| TC02 | Shto ekip | Zeta, X-5, Demo | Ekipi shfaqet në listë |
| TC03 | Shto ekip me emër ekzistues | Alfa | Shfaqet mesazh gabimi |
| TC04 | Ndrysho ekip | Ndrysho klasën e Zeta | Ndryshimi ruhet |
| TC05 | Fshi ekip | Zgjidh Zeta | Ekipi hiqet nga lista |
| TC06 | Kërko ekip | Alfa | Shfaqen vetëm përputhjet |
| TC07 | Shto garë | Garë testuese, Sport, datë | Gara shfaqet në kartela |
| TC08 | Regjistro pjesëmarrje | Ekip ekzistues + garë ekzistuese | Pjesëmarrja ruhet |
| TC09 | Shto rezultat negativ | -5 pikë | Validimi e refuzon |
| TC10 | Rifresko faqen | Pas shtimit të një ekipi | Të dhënat e ruajtura mbeten |

## Matrica e testimit
| Funksioni | TC01 | TC02 | TC03 | TC04 | TC05 | TC06 | TC07 | TC08 | TC09 | TC10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Hapja | ✓ | | | | | | | | | |
| CRUD ekip | | ✓ | ✓ | ✓ | ✓ | | | | | |
| Kërkimi | | | | | | ✓ | | | | |
| Gara/pjesëmarrja | | | | | | | ✓ | ✓ | | |
| Validimi | | | ✓ | | | | | | ✓ | |
| Ruajtja | | ✓ | | ✓ | | | ✓ | ✓ | | ✓ |

## Testet e SQL
- FK e pavlefshme duhet të refuzohet.
- Pikët negative duhet të refuzohen nga CHECK.
- Pas ekzekutimit, kontrollo mesazhin e gabimit në phpMyAdmin dhe shëno versionin e MySQL/MariaDB.

## Smoke test para publikimit
1. Hap URL-në e GitHub Pages.
2. Kontrollo skedat dhe lidhjet.
3. Shto një ekip fiktiv.
4. Ndrysho dhe fshi ekipin.
5. Kërko një emër.
6. Rifresko faqen dhe kontrollo ruajtjen.
7. Hap DevTools (F12) → Console dhe kontrollo që nuk ka gabime.
