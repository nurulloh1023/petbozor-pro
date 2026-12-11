# PETBOZOR PRO v11

## Muallif
- F.I.Sh: Qurbonaliyev Nurulloh
- Guruh: 312-24
- Fan: Operatsion tizimlar
- Topshiriq: 4-topshiriq
- O'qituvchi: Bekimmetova Durdona

## V11 yangilanishlari
- Kirish sahifasidan demo login/parol ko'rsatmalari olib tashlandi.
- Dastlabki ishga tushirishda alohida administrator hisobini sozlash oynasi qo'shildi.
- Administrator navigatsiyasida `Admin` yozuvi ko'rsatiladi; oddiy `Kabinet` yorlig'i va sonli badge admin uchun chiqmaydi.
- Oddiy foydalanuvchida `Kabinet` yorlig'i badge-siz ko'rsatiladi.
- Foydalanuvchilar ro'yxati endi soxta demo akkauntlar bilan to'ldirilmaydi.
- Admin statistikasi foydalanuvchilar sonini va ko'rishlar sonini alohida ko'rsatadi.
- Brauzer localStorage kalitlari v11 ga yangilandi; eski demo ma'lumotlar yangi versiya bilan aralashmaydi.

## Ishga tushirish
`index.html` faylini brauzerda oching. Tavsiya: VS Code Live Server orqali ishga tushiring.

Birinchi marta `Kirish / Ro'yxatdan o'tish` sahifasida `Admin sozlash` bo'limi ko'rinadi. Administrator nomi, login va kamida 10 belgili parol belgilang. Keyin oddiy foydalanuvchilar `Ro'yxatdan o'tish` orqali hisob yaratishi mumkin.

## Operatsion tizimlar faniga oid C moduli
`petbozor_os.c` fayli e'lonlarni matnli faylda boshqaradi: ko'rish, qo'shish, qidirish, o'chirish va zaxira nusxa yaratish. Kompilyatsiya:

```bash
gcc -std=c11 -Wall -Wextra -pedantic petbozor_os.c -o petbozor_os
```

Linux/macOS: `./petbozor_os`  
Windows (MinGW): `./petbozor_os.exe`

## Muhim xavfsizlik eslatmasi
V11 — o'quv/demo loyihasi. Veb qismi hozircha brauzer `localStorage` xotirasidan foydalanadi; shu sababli administrator huquqlari va parollar haqiqiy internet-servis darajasida himoyalangan deb hisoblanmasligi kerak. Public production platforma uchun server backend, server-side parol xeshlash (Argon2id/bcrypt), HttpOnly/Secure session cookie, CSRF himoyasi, rol tekshiruvlari va ma'lumotlar bazasi kerak. Frontenddagi rol tekshiruvi o'zi xavfsizlik chegarasi emas.
