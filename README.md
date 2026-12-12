# DevOps mini projekt – Egyszerű üzenőfal

## Mit tud az alkalmazás?
- Rövid üzenet hozzáadása.
- Üzenet törlése.
- Üres és 120 karakternél hosszabb üzenet elutasítása.

Az üzenetek a böngésző memóriájában élnek, frissítés után nem maradnak meg. A projekt célja a CI/CD folyamat bemutatása, nem egy teljes üzenetküldő rendszer készítése.

## Követelmények
- Git
- Node.js 20 vagy újabb (a fejlesztői gépeden a Node 24 megfelelő)

## Futtatás helyben
```bash
npm test
npm run build
```
A build eredménye a `dist/` mappába kerül. Az `index.html` fájl böngészőben is megnyitható.

## CI/CD folyamat
A `main` branchre történő push automatikusan elindítja a GitHub Actions workflow-t:
1. Checkout – a forráskód letöltése.
2. Build – a webes fájlok összegyűjtése a `dist/` mappába.
3. Test – automatikus üzleti logikai tesztek futtatása.
4. Deploy – a build eredményének telepítése GitHub Pages-re.

## GitHub Pages bekapcsolása
A repositoryban nyisd meg: **Settings → Pages → Build and deployment → Source**, majd válaszd a **GitHub Actions** lehetőséget. Ezután a `main` branchre pusholt commit elindítja a telepítést.

## Fontos
A deploy csak akkor működik, ha a GitHub repository Pages-beállításainál a GitHub Actions van kiválasztva, és a workflow jogosultságai engedélyezettek.
