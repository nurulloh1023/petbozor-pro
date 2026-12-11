# Petbozor PRO v11 — o'zgarishlar

## Foydalanuvchi interfeysi
- Administrator navigatsiyasida `Admin` ko'rsatiladi.
- Administrator uchun oddiy foydalanuvchi `Kabinet` yorlig'i ko'rsatilmaydi.
- Menyudagi `Kabinet (3)` kabi chalg'ituvchi sonli badge olib tashlandi.
- Oddiy foydalanuvchida `Kabinet` badge-siz ko'rsatiladi.
- Administrator profil nishonida `Administrator` yozuvi ko'rsatiladi.
- Admin panel sahifasi nomi va sarlavhasi rolga moslashtirildi.

## Kirish va hisoblar
- Login sahifasidan oldindan yozilgan demo login/parollar olib tashlandi.
- Koddagi standart `admin/admin`, `aziza/1234`, `sardor/1234` hisoblari olib tashlandi.
- Birinchi ishga tushirishda admin hisobini yaratish oynasi qo'shildi.
- Admin paroli uchun kamida 10 belgi, oddiy foydalanuvchi uchun kamida 8 belgi talab qilinadi.
- Yangi v11 localStorage kalitlari qo'llanadi; v9/v10 demo ma'lumotlari avtomatik ko'chirilmaydi.

## Admin statistikasi
- Foydalanuvchilar soni alohida ko'rsatiladi.
- E'lon ko'rishlari soni alohida ko'rsatiladi; bu ikki ko'rsatkich endi aralashtirilmaydi.
- Demo bazani tiklash admin hisobini saqlab qoladi.

## Tekshiruv
- `js/app.js` sintaksisi `node --check` orqali tekshirildi.
- HTML sahifalardagi inline JavaScript sintaksisi tekshirildi.
- C modul GCC bilan `-std=c11 -Wall -Wextra -pedantic` parametrlarida kompilyatsiya qilindi va chiqish menyusi ishga tushirildi.

## Cheklov
Bu veb-versiya hozircha lokal o'quv/demo ilova: foydalanuvchi va admin ma'lumotlari brauzer localStorage'da saqlanadi. Shu sababli parollar serverda xeshlanmaydi va rol tekshiruvlari haqiqiy xavfsizlik chegarasi emas. Ommaviy internetga chiqarishdan oldin backend, server-side autentifikatsiya, xavfsiz sessiyalar va ma'lumotlar bazasi bilan qayta qurish shart.
