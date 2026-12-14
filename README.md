DevOps project 

1. A projekt célja

A projekt célja egy egyszerű webes alkalmazás elkészítése és egy automatikus CI/CD folyamat bemutatása GitHub Actions segítségével.

Az alkalmazás egy alapvető üzenőfal, amelyen a felhasználó rövid üzeneteket tehet közzé és törölhet.

2. Az alkalmazás funkciói

Új üzenet hozzáadása.

Korábban hozzáadott üzenet törlése.

Üres üzenetek elutasítása.

A 120 karakternél hosszabb üzenetek elutasítása.

Az aktuális üzenetek számának megjelenítése.

Az üzenetek a böngésző memóriájában tárolódnak, ezért az oldal frissítése után elvesznek.

3. Felhasznált technológiák

HTML – az oldal felépítése.

CSS – megjelenés és formázás.

JavaScript – az alkalmazás működése.

Node.js – build és automatikus tesztelés.

Git és GitHub – verziókezelés.

GitHub Actions – CI/CD automatizálás.

GitHub Pages – az alkalmazás publikálása.

4. Helyi futtatás

A projekthez Node.js 20 vagy újabb verzió szükséges.

A tesztek futtatása:

npm test

A build elkészítése:

npm run build

A build eredménye a dist/ mappába kerül.

5. CI/CD folyamat

A main branchre történő minden push automatikusan elindítja a GitHub Actions munkafolyamatot.

A folyamat lépései:

Checkout: a GitHub letölti a repository forráskódját.

Build: a rendszer elkészíti az alkalmazás telepíthető változatát.

Test: lefutnak az automatikus tesztek, amelyek ellenőrzik az üzleti logikát.

Artifact feltöltése: a build eredménye feltöltésre kerül.

Deploy: sikeres build és tesztelés után az alkalmazás automatikusan települ a GitHub Pages felületére.

A telepítés csak akkor indul el, ha a build és a tesztelés sikeres.

6. Repository és élő alkalmazás

GitHub repository: https://github.com/wobbie1918-hub/devops-miniapp

Éles alkalmazás: https://wobbie1918-hub.github.io/devops-miniapp/

7. GitHub Pages beállítása

A GitHub repository Settings → Pages menüpontjában a Build and deployment résznél a Source értékének GitHub Actions-nek kell lennie.

A workflow megfelelő jogosultságokat használ a telepítéshez.

8. Összegzés

A projekt bemutatja a Git-alapú verziókezelést, az automatikus buildelést, a tesztelést és a folyamatos telepítést.

A GitHubra feltöltött módosítások automatikusan elindítják a CI/CD folyamatot, amely sikeres ellenőrzés esetén frissíti az online alkalmazást.
