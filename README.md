# Guldasta

Dunyoning 101 tilidagi "seni yaxshi ko'raman" so'zlaridan yaratilgan 3D atirgullar guldastasi.

- Yorliqni bossangiz, guldasta yurakka aylanadi.
- Guldastani barmoq bilan aylantirish, har bir atirgulni bosib gapini o‘qish mumkin.
- Gaplarni o'zgartirish: `index.html` ichidagi `NOTES` qatori.

Haqiqiy 3D (WebGL2): soya va yorug‘lik oldindan hisoblangan (`light.bin`), shuning uchun telefonda yengil ishlaydi. 3D ishlamasa, `video.html` ochiladi.

## three.js sinovi

`three.html`: xuddi shu guldasta three.js 0.187.0 da. `three.min.js` faqat kerakli modullardan yig‘ilgan (`src/three-entry.js`). Manzil oxiriga `?test` qo‘shilsa, ikkala sahifa ham yuklanish vaqtini ko‘rsatadi.

`three-tez.html`: three.js varianti, gullar alohida oqimda (Web Worker) hisoblanadi, shuning uchun ochilayotganda sahifa qotmaydi. Tafsiloti: `three/README.md`.
