# three.js versiyasi

`three-tez.html` sahifasi uchun. Ko‘rinishi asosiy sahifa bilan bir xil, faqat 3D qismi three.js (r188) da.

- `src/engine.js`: manba kodi. `engine.js`: three.js bilan birga yig‘ilgan tayyor fayl.
- `prepare.js`, `geom.js`: gullarni alohida oqimda (Web Worker) hisoblaydi.
- Ism va gaplar `three-tez.html` ichidagi `NAME`, `NOTES`, `FINAL` qatorlarida.

`src/engine.js` o‘zgarsa, qayta yig‘ish:

```
npm i --no-save three@0.188.0 esbuild
npx esbuild three/src/engine.js --bundle --minify --format=iife --global-name=GuldastaThree --target=es2020 --legal-comments=inline --outfile=three/engine.js
```
