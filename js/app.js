const STORAGE_KEYS = {
  PETS: "petbozor_pets_v11",
  USER: "petbozor_user_v11",
  USERS: "petbozor_users_db_v11",
  FAVS: "petbozor_favs_v11",
  MESSAGES: "petbozor_msgs_v11"
};

// V11: demo foydalanuvchilari avtomatik yaratilmaydi. Administrator birinchi ishga
// tushirishda o'z hisobini sozlaydi. Bu lokal demo rejimi; real internet xavfsizligi
// uchun server tomondagi autentifikatsiya talab etiladi.
const SEED_USERS = [];

const SEED_PETS = [
  {
    id: "pet-101",
    title: "Britaniya kalta yungli (British Shorthair)",
    category: "Mushuklar",
    breed: "British Shorthair",
    age: "2.5 oylik",
    vaccinated: true,
    vip: true,
    sold: false,
    price: 1650000,
    city: "Toshkent",
    location: "Toshkent, Yunusobod",
    phone: "+998 90 123 45 67",
    emoji: "🐱",
    image: "",
    description: "Toza zotli, ko'zlari qahrabo rangda, lotok va tirnoq charxlagichga o'rgatilgan. Vet-pasporti bor.",
    owner: "Aziza Karimova",
    ownerUsername: "aziza",
    status: "approved",
    views: 342,
    createdAt: "2026-12-05"
  },
  {
    id: "pet-102",
    title: "Golden Retriever kuchugi (Oltin retriver)",
    category: "Itlar",
    breed: "Golden Retriever",
    age: "3 oylik",
    vaccinated: true,
    vip: true,
    sold: false,
    price: 3400000,
    city: "Toshkent",
    location: "Toshkent, Mirzo Ulug'bek",
    phone: "+998 91 555 22 11",
    emoji: "🐶",
    image: "",
    description: "Oilaviy mehribon zot, bolalar bilan juda chiqishadi. 2 marta kompleks emlash qilingan.",
    owner: "Jasur Aliyev",
    ownerUsername: "jasur",
    status: "approved",
    views: 418,
    createdAt: "2026-12-05"
  },
  {
    id: "pet-103",
    title: "Shotlandiya lopouxiy (Scottish Fold)",
    category: "Mushuklar",
    breed: "Scottish Fold",
    age: "2 oylik",
    vaccinated: true,
    vip: false,
    sold: false,
    price: 1900000,
    city: "Samarqand",
    location: "Samarqand shahri",
    phone: "+998 93 777 12 34",
    emoji: "🐈",
    image: "",
    description: "Quloqlari chiroyli bukilgan, yumshoq junli, sog'lom mushukcha. Uy ovqatlariga o'rgangan.",
    owner: "Dilshod Rahimov",
    ownerUsername: "dilshod",
    status: "approved",
    views: 215,
    createdAt: "2026-12-04"
  },
  {
    id: "pet-104",
    title: "Sibir xaskisi (Ko'k ko'zli kuchuk)",
    category: "Itlar",
    breed: "Siberian Husky",
    age: "3.5 oylik",
    vaccinated: true,
    vip: true,
    sold: false,
    price: 2800000,
    city: "Farg'ona",
    location: "Farg'ona shahri",
    phone: "+998 94 612 90 00",
    emoji: "🐺",
    image: "",
    description: "Faol, baquvvat va chiroyli naqshli xaski kuchugi. Barcha emlashlari o'z vaqtida qilingan.",
    owner: "Sardorbek Olimov",
    ownerUsername: "sardor",
    status: "approved",
    views: 290,
    createdAt: "2026-12-04"
  },
  {
    id: "pet-105",
    title: "Korella (Nimfa) qo'lga o'rgatilgan to'tiqush",
    category: "Qushlar",
    breed: "Korella",
    age: "5 oylik",
    vaccinated: false,
    vip: false,
    sold: false,
    price: 580000,
    city: "Toshkent",
    location: "Toshkent, Chilonzor",
    phone: "+998 93 444 88 99",
    emoji: "🦜",
    image: "",
    description: "Qo'lga qo'nadi, hushtak chaladi, tishlamaydi. Qafasi va maxsus don aralashmasi qo'shib beriladi.",
    owner: "Madina Rasulova",
    ownerUsername: "madina",
    status: "approved",
    views: 176,
    createdAt: "2026-12-04"
  },
  {
    id: "pet-106",
    title: "Nemis ovcharkasi (Qoravul va sodiq do'st)",
    category: "Itlar",
    breed: "German Shepherd",
    age: "4 oylik",
    vaccinated: true,
    vip: false,
    sold: false,
    price: 2500000,
    city: "Andijon",
    location: "Andijon shahri",
    phone: "+998 90 888 45 12",
    emoji: "🐕",
    image: "",
    description: "Yirik suyakli, aqlli va buyruqlarni tez o'zlashtiradigan kuchuk. Ota-onasi hujjatli.",
    owner: "Otabek Qodirov",
    ownerUsername: "otabek",
    status: "approved",
    views: 264,
    createdAt: "2026-12-03"
  },
  {
    id: "pet-107",
    title: "Meyn-Kun gigant mushukchasi",
    category: "Mushuklar",
    breed: "Maine Coon",
    age: "3 oylik",
    vaccinated: true,
    vip: true,
    sold: false,
    price: 4200000,
    city: "Toshkent",
    location: "Toshkent, Shayxontohur",
    phone: "+998 97 111 22 33",
    emoji: "🦁",
    image: "",
    description: "Quloq uchida popuklari bor, yirik zotli Meyn-Kun. Xarakteri juda sokin va aqlli.",
    owner: "Kamola Usmonova",
    ownerUsername: "kamola",
    status: "approved",
    views: 389,
    createdAt: "2026-12-03"
  },
  {
    id: "pet-108",
    title: "To'lqinli to'tiqushlar juftligi + katta qafas",
    category: "Qushlar",
    breed: "Budgerigar",
    age: "6 oylik",
    vaccinated: false,
    vip: false,
    sold: false,
    price: 320000,
    city: "Namangan",
    location: "Namangan shahri",
    phone: "+998 91 302 44 55",
    emoji: "🐤",
    image: "",
    description: "Moviy va sariq rangli sog'lom juftlik. Arg'imchoq, suv idishi va 1 kg ozuqasi bilan.",
    owner: "Shoxrux Ergashev",
    ownerUsername: "shoxrux",
    status: "approved",
    views: 142,
    createdAt: "2026-12-03"
  },
  {
    id: "pet-109",
    title: "Pomeran shpitsi (Mini ayiqcha tipida)",
    category: "Itlar",
    breed: "Pomeranian Spitz",
    age: "2.5 oylik",
    vaccinated: true,
    vip: true,
    sold: false,
    price: 4800000,
    city: "Toshkent",
    location: "Toshkent, Yakkasaroy",
    phone: "+998 99 909 70 70",
    emoji: "🧸",
    image: "",
    description: "Krem rangli, qalin momiq junli, puchuq tumshuqli mini shpits. Kvartira uchun ideal.",
    owner: "Malika Sobirova",
    ownerUsername: "malika",
    status: "approved",
    views: 510,
    createdAt: "2026-12-02"
  },
  {
    id: "pet-110",
    title: "Akvarium komplekti (80 litr) + Neon va Guppi baliqlari",
    category: "Baliqlar",
    breed: "Akvarium to'plami",
    age: "Yangi",
    vaccinated: false,
    vip: false,
    sold: false,
    price: 950000,
    city: "Buxoro",
    location: "Buxoro shahri",
    phone: "+998 93 650 11 22",
    emoji: "🐠",
    image: "",
    description: "Ichida 15 ta dekorativ baliq, tirik o'simliklar, kompressor, filtr va LED chirog'i bor.",
    owner: "Bobur Tursunov",
    ownerUsername: "bobur",
    status: "approved",
    views: 198,
    createdAt: "2026-12-02"
  },
  {
    id: "pet-111",
    title: "Dekorativ karlik quyoncha (Gollandiya zoti)",
    category: "Kemiruvchilar",
    breed: "Netherland Dwarf",
    age: "2 oylik",
    vaccinated: true,
    vip: false,
    sold: false,
    price: 380000,
    city: "Toshkent",
    location: "Toshkent, Sergeli",
    phone: "+998 95 190 80 70",
    emoji: "🐰",
    image: "",
    description: "Kichkina o'lchamda qoladi, hidsiz, qo'lda ushlashga o'rgangan. Sabzi va maxsus granula yeydi.",
    owner: "Zarina Muminova",
    ownerUsername: "zarina",
    status: "approved",
    views: 231,
    createdAt: "2026-12-01"
  },
  {
    id: "pet-112",
    title: "Bengal mushugi (Qoplon naqshli)",
    category: "Mushuklar",
    breed: "Bengal",
    age: "3 oylik",
    vaccinated: true,
    vip: false,
    sold: false,
    price: 3100000,
    city: "Samarqand",
    location: "Samarqand, Registon",
    phone: "+998 90 456 78 90",
    emoji: "🐆",
    image: "",
    description: "Yaltiroq oltin-qoplon tusli, o'ynoqi va juda aqlli zot. Barcha hujjatlari tayyor.",
    owner: "Rustam Xudoyberdiyev",
    ownerUsername: "rustam",
    status: "approved",
    views: 277,
    createdAt: "2026-12-01"
  },
  {
    id: "pet-113",
    title: "Siam mushukchasi (Ko'k ko'zli)",
    category: "Mushuklar",
    breed: "Siamese",
    age: "2 oylik",
    vaccinated: false,
    vip: false,
    sold: false,
    price: 750000,
    city: "Farg'ona",
    location: "Qo'qon shahri",
    phone: "+998 91 200 30 40",
    emoji: "🐱",
    image: "",
    description: "Egasi bilan muloqot qilishni yaxshi ko'radigan, ozoda va sog'lom mushukcha.",
    owner: "Nilufar Xolmatova",
    ownerUsername: "nilufar",
    status: "approved",
    views: 165,
    createdAt: "2026-11-30"
  },
  {
    id: "pet-114",
    title: "Ko'p qavatli mushuk uy-o'yin kompleksi (140 sm)",
    category: "Aksessuarlar",
    breed: "Kogtetochka va uy",
    age: "Yangi",
    vaccinated: false,
    vip: false,
    sold: false,
    price: 690000,
    city: "Toshkent",
    location: "Toshkent, Olmazor",
    phone: "+998 97 700 10 20",
    emoji: "🏠",
    image: "",
    description: "Yumshoq plyush mato va tabiiy jut arqondan yasalgan 3 qavatli dam olish uyi.",
    owner: "Aziza Karimova",
    ownerUsername: "aziza",
    status: "approved",
    views: 154,
    createdAt: "2026-11-30"
  },
  {
    id: "pet-115",
    title: "Jungar xomyaklari + 2 qavatli g'ildirakli qafas",
    category: "Kemiruvchilar",
    breed: "Djungarian Hamster",
    age: "1.5 oylik",
    vaccinated: false,
    vip: false,
    sold: false,
    price: 180000,
    city: "Toshkent",
    location: "Toshkent, Uchtepa",
    phone: "+998 93 511 22 33",
    emoji: "🐹",
    image: "",
    description: "Bolalar uchun ajoyib sovg'a: 2 ta mitti xomyak, yugurish g'ildiragi, suv idishi va qipiq.",
    owner: "Bekzod Toshmatov",
    ownerUsername: "bekzod",
    status: "approved",
    views: 189,
    createdAt: "2026-11-29"
  },
  {
    id: "pet-116",
    title: "Alabay (O'rta Osiyo ovcharkasi) kuchugi",
    category: "Itlar",
    breed: "Alabai",
    age: "2 oylik",
    vaccinated: true,
    vip: false,
    sold: false,
    price: 2200000,
    city: "Buxoro",
    location: "Buxoro, G'ijduvon",
    phone: "+998 90 715 66 77",
    emoji: "🐻‍❄️",
    image: "",
    description: "Hovli qo'riqlash uchun baquvvat zot, yirik panjali, quloq-dumi kesilgan.",
    owner: "Sherzod Norov",
    ownerUsername: "sherzod",
    status: "pending",
    views: 42,
    createdAt: "2026-12-05"
  },
  {
    id: "pet-117",
    title: "Oltin baliqlar (Oranda va Teleskop) 6 dona",
    category: "Baliqlar",
    breed: "Goldfish",
    age: "4 oylik",
    vaccinated: false,
    vip: false,
    sold: false,
    price: 240000,
    city: "Samarqand",
    location: "Samarqand shahri",
    phone: "+998 94 900 12 12",
    emoji: "🐡",
    image: "",
    description: "Sog'lom, yorqin to'q sariq rangli akvarium baliqlari. Sovuq suvga ham chidamli.",
    owner: "Jamshid Safarov",
    ownerUsername: "jamshid",
    status: "pending",
    views: 29,
    createdAt: "2026-12-05"
  },
  {
    id: "pet-118",
    title: "Avtomatik ozuqa va suv bergich (Smart Feeder)",
    category: "Aksessuarlar",
    breed: "Smart Feeder 4L",
    age: "Yangi",
    vaccinated: false,
    vip: false,
    sold: false,
    price: 520000,
    city: "Toshkent",
    location: "Toshkent, Mirobod",
    phone: "+998 99 404 50 60",
    emoji: "🥣",
    image: "",
    description: "Taymer orqali kuniga 4 martagacha belgilangan miqdorda yem beradi. Mushuk va itlar uchun.",
    owner: "Aziza Karimova",
    ownerUsername: "aziza",
    status: "pending",
    views: 18,
    createdAt: "2026-12-05"
  }
];

const SEED_MESSAGES = [
  {
    id: "msg-1",
    petId: "pet-101",
    petTitle: "Britaniya kalta yungli (British Shorthair)",
    fromUsername: "sardor",
    fromName: "Sardorbek Olimov",
    fromPhone: "+998 94 612 90 00",
    toUsername: "aziza",
    toName: "Aziza Karimova",
    text: "Assalomu alaykum! Mushukchaning vet-pasporti va emlash daftarchasi bormi? Narxini biroz kelishamizmi?",
    createdAt: "2026-12-05 18:20"
  }
];

function escapeHTML(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatPrice(val) {
  const num = Number(val);
  return (Number.isFinite(num) && num >= 0 ? num : 0).toLocaleString("uz-UZ") + " so'm";
}

function safeGetStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function safeSetStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Brauzer xotirasi to'ldi. Eski rasmli e'lonlarni o'chiring yoki JSON eksport qiling."
    };
  }
}

function optimizeImageFile(file, maxWidth = 800, quality = 0.8) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve("");
    if (!file.type.startsWith("image/")) {
      return reject(new Error("Faqat rasm fayli (JPG, PNG, WebP) yuklash mumkin."));
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => reject(new Error("Rasmni qayta ishlashda xatolik."));
      img.src = String(ev.target.result || "");
    };
    reader.onerror = () => reject(new Error("Rasmni o'qishda xatolik."));
    reader.readAsDataURL(file);
  });
}

function getUsersDB() {
  const existing = safeGetStorage(STORAGE_KEYS.USERS, null);
  if (!Array.isArray(existing)) {
    safeSetStorage(STORAGE_KEYS.USERS, []);
    return [];
  }
  return existing;
}

function saveUsersDB(users) {
  return safeSetStorage(STORAGE_KEYS.USERS, users);
}

function createAdminAccount({ username, name, password }) {
  const cleanUser = String(username || "").trim().toLowerCase();
  const cleanName = String(name || "").trim();
  const cleanPass = String(password || "");
  const users = getUsersDB();
  if (users.some((u) => u.role === "admin")) return { ok: false, error: "Administrator hisobi allaqachon sozlangan." };
  if (!/^[a-z0-9_.-]{3,24}$/.test(cleanUser)) return { ok: false, error: "Admin logini 3–24 belgi bo'lsin (lotin harflari va raqamlar)." };
  if (!cleanName) return { ok: false, error: "Ism-familiyani kiriting." };
  if (cleanPass.length < 10) return { ok: false, error: "Xavfsizlik uchun admin paroli kamida 10 belgidan iborat bo'lsin." };
  const admin = { username: cleanUser, name: cleanName, email: `${cleanUser}@petbozor.local`, password: cleanPass, role: "admin", phone: "", city: "Toshkent", avatar: "" };
  users.push(admin);
  const saved = saveUsersDB(users);
  if (!saved.ok) return saved;
  safeSetStorage(STORAGE_KEYS.USER, admin);
  return { ok: true, user: admin };
}

function registerUser({ username, name, email, password, phone, city }) {
  const cleanUser = String(username || "").trim().toLowerCase();
  const cleanName = String(name || "").trim();
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cleanPass = String(password || "");
  const cleanPhone = String(phone || "").trim();
  const cleanCity = String(city || "Toshkent").trim();

  if (!cleanUser || cleanUser.length < 3) {
    return { ok: false, error: "Login (username) kamida 3 ta belgidan iborat bo'lsin." };
  }
  if (!/^[a-z0-9_.-]+$/.test(cleanUser)) {
    return { ok: false, error: "Loginda faqat lotin harflari, raqam va '_', '.', '-' ishlatilsin." };
  }
  if (cleanUser === "admin") {
    return { ok: false, error: "'admin' logini band qilingan. Boshqa login kiriting." };
  }
  if (!cleanName) {
    return { ok: false, error: "Ism familiyani kiriting." };
  }
  if (!cleanPass || cleanPass.length < 8) {
    return { ok: false, error: "Parol kamida 8 ta belgidan iborat bo'lsin." };
  }

  const users = getUsersDB();
  if (users.some((u) => String(u.username).toLowerCase() === cleanUser)) {
    return { ok: false, error: "Bu login allaqachon band. Boshqa login tanlang." };
  }
  if (cleanEmail && users.some((u) => String(u.email || "").toLowerCase() === cleanEmail)) {
    return { ok: false, error: "Bu email allaqachon ro'yxatdan o'tgan." };
  }

  const newUser = {
    username: cleanUser,
    name: cleanName,
    email: cleanEmail || `${cleanUser}@petbozor.uz`,
    password: cleanPass,
    role: "user",
    phone: cleanPhone || "+998 90 000 00 00",
    city: cleanCity,
    avatar: ""
  };

  users.push(newUser);
  const dbRes = saveUsersDB(users);
  if (!dbRes.ok) return dbRes;

  const sessionRes = safeSetStorage(STORAGE_KEYS.USER, newUser);
  if (!sessionRes.ok) return sessionRes;

  return { ok: true, user: newUser };
}

function authenticateUser(loginOrEmail, password) {
  const cleanLogin = String(loginOrEmail || "").trim().toLowerCase();
  const cleanPass = String(password || "");
  const users = getUsersDB();
  const found = users.find((u) =>
    (String(u.username || "").toLowerCase() === cleanLogin || String(u.email || "").toLowerCase() === cleanLogin) &&
    u.password === cleanPass
  );
  if (!found) return { ok: false, error: "Login/email yoki parol noto'g'ri." };
  safeSetStorage(STORAGE_KEYS.USER, found);
  return { ok: true, user: found };
}

function hasAdminAccount() {
  return getUsersDB().some((u) => u.role === "admin");
}

function updateUserProfile(username, updates) {
  const users = getUsersDB();
  const idx = users.findIndex((u) => String(u.username).toLowerCase() === String(username).toLowerCase());
  if (idx < 0) return { ok: false, error: "Foydalanuvchi topilmadi." };

  const updated = { ...users[idx], ...updates };
  users[idx] = updated;
  const dbRes = saveUsersDB(users);
  if (!dbRes.ok) return dbRes;

  const cur = getCurrentUser();
  if (cur && String(cur.username).toLowerCase() === String(updated.username).toLowerCase()) {
    safeSetStorage(STORAGE_KEYS.USER, updated);
  }

  savePets(
    getPets().map((p) => {
      if (p.ownerUsername !== updated.username) return p;
      return {
        ...p,
        owner: updates.name || p.owner,
        phone: updates.phone || p.phone
      };
    })
  );

  return { ok: true, user: updated };
}

function changeUserPassword(username, oldPassword, newPassword) {
  const users = getUsersDB();
  const idx = users.findIndex((u) => String(u.username).toLowerCase() === String(username).toLowerCase());
  if (idx < 0) return { ok: false, error: "Foydalanuvchi topilmadi." };

  if (users[idx].password !== oldPassword) {
    return { ok: false, error: "Joriy parol noto'g'ri kiritildi." };
  }
  if (!newPassword || newPassword.length < 4) {
    return { ok: false, error: "Yangi parol kamida 4 ta belgidan iborat bo'lsin." };
  }

  users[idx].password = newPassword;
  const dbRes = saveUsersDB(users);
  if (!dbRes.ok) return dbRes;

  const cur = getCurrentUser();
  if (cur && String(cur.username).toLowerCase() === String(users[idx].username).toLowerCase()) {
    safeSetStorage(STORAGE_KEYS.USER, users[idx]);
  }
  return { ok: true };
}

function getPets() {
  const existing = safeGetStorage(STORAGE_KEYS.PETS, null);
  if (!Array.isArray(existing) || !existing.length) {
    safeSetStorage(STORAGE_KEYS.PETS, SEED_PETS);
    return SEED_PETS.map((p) => ({ ...p }));
  }
  return existing;
}

function savePets(pets) {
  return safeSetStorage(STORAGE_KEYS.PETS, pets);
}

function getMessages() {
  const existing = safeGetStorage(STORAGE_KEYS.MESSAGES, null);
  if (!Array.isArray(existing)) {
    safeSetStorage(STORAGE_KEYS.MESSAGES, SEED_MESSAGES);
    return SEED_MESSAGES.map((m) => ({ ...m }));
  }
  return existing;
}

function saveMessages(msgs) {
  return safeSetStorage(STORAGE_KEYS.MESSAGES, msgs);
}

function getFavs() {
  const favs = safeGetStorage(STORAGE_KEYS.FAVS, []);
  return Array.isArray(favs) ? favs : [];
}

function toggleFav(id) {
  const favs = getFavs();
  const idx = favs.indexOf(id);
  if (idx >= 0) favs.splice(idx, 1);
  else favs.push(id);
  safeSetStorage(STORAGE_KEYS.FAVS, favs);
  return favs;
}

function getCurrentUser() {
  const u = safeGetStorage(STORAGE_KEYS.USER, null);
  return u && typeof u === "object" ? u : null;
}

function logoutUser() {
  try {
    localStorage.removeItem(STORAGE_KEYS.USER);
  } catch {
    // ignore
  }
}

function getMediaClass(category = "") {
  const c = String(category).toLowerCase();
  if (c.includes("mushuk")) return "media-mushuk";
  if (c.includes("it")) return "media-it";
  if (c.includes("qush")) return "media-qush";
  if (c.includes("baliq")) return "media-baliq";
  if (c.includes("kemir")) return "media-kemiruvchi";
  return "media-aksessuar";
}

function renderNavbar(activePage = "") {
  const navEl = document.getElementById("navbar");
  if (!navEl) return;
  const user = getCurrentUser();
  const favCount = getFavs().length;

  const links = [
    { href: "index.html", label: "Bosh sahifa", key: "home" },
    { href: "pets.html", label: `Sotuvdagi hayvonlar${favCount ? ` (❤️ ${favCount})` : ""}`, key: "pets" }
  ];

  if (user) {
    links.push({
      href: "kabinet.html",
      label: user.role === "admin" ? "Admin" : "Kabinet",
      key: "kabinet"
    });
  }

  const linksHtml = links
    .map(
      (l) =>
        `<a class="nav-link ${activePage === l.key ? "active" : ""}" href="${l.href}">${l.label}</a>`
    )
    .join("");

  const avatarIcon = user && user.avatar
    ? `<img class="nav-avatar" src="${escapeHTML(user.avatar)}" alt="" />`
    : user && user.role === "admin"
      ? "🛡️"
      : "👤";

  const authHtml = user
    ? `<a href="kabinet.html" class="badge ${user.role === "admin" ? "badge-vip" : "badge-approved"}" title="${user.role === "admin" ? "Admin panel" : "Shaxsiy kabinet"}">
         ${avatarIcon} ${user.role === "admin" ? "Administrator" : escapeHTML(user.name)}
       </a>
       <button class="btn btn-sm btn-outline" type="button" id="logoutBtn">Chiqish</button>`
    : `<a class="btn btn-sm" href="login.html">Kirish / Ro'yxatdan o'tish</a>`;

  navEl.innerHTML = `
    <div class="container nav-inner">
      <a class="brand" href="index.html">
        <span class="brand-icon">🐾</span>
        <span>Petbozor</span>
      </a>
      <div class="nav-links">
        ${linksHtml}
        ${authHtml}
      </div>
    </div>
  `;

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      logoutUser();
      window.location.href = "index.html";
    });
  }
}

function renderFooter() {
  const footerEl = document.getElementById("footer");
  if (!footerEl) return;
  footerEl.innerHTML = `
    <div class="container">
      <strong>Petbozor</strong> — O'zbekiston uy hayvonlari va parvarish buyumlari platformasi
    </div>
  `;
}

function ensureDetailModal() {
  if (document.getElementById("petDetailModal")) return;
  const modal = document.createElement("div");
  modal.id = "petDetailModal";
  modal.className = "modal-backdrop";
  modal.innerHTML = `
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-media" id="modalMedia"></div>
      <div class="modal-body" id="modalBody"></div>
    </div>
  `;
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
  document.body.appendChild(modal);
}

function openPetModal(petId) {
  const all = getPets();
  const idx = all.findIndex((p) => p.id === petId);
  if (idx < 0) return;

  all[idx].views = Number(all[idx].views || 0) + 1;
  savePets(all);
  const pet = all[idx];
  const curUser = getCurrentUser();

  ensureDetailModal();
  const modal = document.getElementById("petDetailModal");
  const media = document.getElementById("modalMedia");
  const body = document.getElementById("modalBody");

  media.className = `modal-media ${getMediaClass(pet.category)}`;
  media.innerHTML = pet.image
    ? `<img src="${escapeHTML(pet.image)}" alt="${escapeHTML(pet.title)}" />`
    : escapeHTML(pet.emoji || "🐾");

  const canMessage = curUser && curUser.username !== pet.ownerUsername;

  body.innerHTML = `
    <div class="card-tags" style="justify-content:space-between;align-items:center">
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <span class="badge badge-cat">${escapeHTML(pet.category)}</span>
        ${pet.vip ? `<span class="badge badge-vip">⭐ VIP</span>` : ""}
        ${pet.vaccinated ? `<span class="badge badge-approved">💉 Emlangan</span>` : ""}
        ${pet.sold ? `<span class="badge badge-sold">Sotilgan</span>` : ""}
      </div>
      <button class="btn btn-sm btn-outline" type="button" id="closeModalBtn">✕ Yopish</button>
    </div>
    <h2 style="font-size:1.3rem">${escapeHTML(pet.title)}</h2>
    <div class="price" style="font-size:1.35rem">${formatPrice(pet.price)}</div>
    <div class="card-tags">
      ${pet.breed ? `<span class="tag-chip">Zoti: ${escapeHTML(pet.breed)}</span>` : ""}
      ${pet.age ? `<span class="tag-chip">Yoshi: ${escapeHTML(pet.age)}</span>` : ""}
      <span class="tag-chip">👁 ${pet.views} ko'rilgan</span>
    </div>
    <p style="font-size:0.93rem;color:var(--text)">${escapeHTML(pet.description)}</p>
    <div class="card-meta"><span>📍 ${escapeHTML(pet.location)}</span><span>📅 ${escapeHTML(pet.createdAt || "")}</span></div>
    <div class="card-meta"><span>👤 ${escapeHTML(pet.owner)}</span><span>📞 ${escapeHTML(pet.phone)}</span></div>
    <div class="card-actions" style="margin-top:8px">
      <a class="btn" href="tel:${escapeHTML(String(pet.phone || "").replace(/\s+/g, ""))}">📞 Qo'ng'iroq qilish</a>
      <button class="btn btn-outline" type="button" id="copyPhoneBtn">📋 Raqamni nusxalash</button>
    </div>
    <div class="chat-box">
      <strong>💬 Sotuvchiga savol yuborish</strong>
      ${
        canMessage
          ? `<div id="modalMsgFeedback"></div>
             <div style="display:flex;gap:8px;flex-wrap:wrap">
               <input type="text" id="quickMsgInput" placeholder="Masalan: Narxini kelishamizmi? Hujjatlari bormi?" style="flex:1;min-width:200px" />
               <button class="btn btn-accent btn-sm" type="button" id="sendQuickMsgBtn">Yuborish</button>
             </div>`
          : curUser
            ? `<span class="card-desc">Bu sizning o'z e'loningiz.</span>`
            : `<span class="card-desc">Sotuvchiga ichki xabar yozish uchun <a href="login.html" style="color:var(--primary);font-weight:700">tizimga kiring</a>.</span>`
      }
    </div>
  `;

  document.getElementById("closeModalBtn").addEventListener("click", () => {
    modal.classList.remove("open");
  });
  document.getElementById("copyPhoneBtn").addEventListener("click", (e) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(pet.phone).catch(() => {});
    }
    e.target.textContent = "✓ Nusxalandi";
  });

  const sendBtn = document.getElementById("sendQuickMsgBtn");
  if (sendBtn && curUser) {
    sendBtn.addEventListener("click", () => {
      const inp = document.getElementById("quickMsgInput");
      const fb = document.getElementById("modalMsgFeedback");
      const text = inp.value.trim();
      if (!text) return;
      const msgs = getMessages();
      msgs.unshift({
        id: "msg-" + Date.now(),
        petId: pet.id,
        petTitle: pet.title,
        fromUsername: curUser.username,
        fromName: curUser.name,
        fromPhone: curUser.phone || "",
        toUsername: pet.ownerUsername,
        toName: pet.owner,
        text,
        createdAt: new Date().toISOString().slice(0, 16).replace("T", " ")
      });
      saveMessages(msgs);
      inp.value = "";
      fb.innerHTML = `<div class="alert alert-success" style="margin-bottom:6px;padding:8px 12px">✓ Xabar sotuvchining kabinetiga yuborildi!</div>`;
    });
  }

  modal.classList.add("open");
}

function renderPetCard(pet, opts = {}) {
  const isFav = getFavs().includes(pet.id);
  const statusBadge = pet.sold
    ? `<span class="badge badge-sold">Sotilgan</span>`
    : opts.showStatus
      ? pet.status === "approved"
        ? `<span class="badge badge-approved">Tasdiqlangan</span>`
        : `<span class="badge badge-pending">Tekshiruvda</span>`
      : pet.vip
        ? `<span class="badge badge-vip">⭐ VIP</span>`
        : `<span class="badge badge-cat">${escapeHTML(pet.category)}</span>`;

  const mediaHtml = pet.image
    ? `<img src="${escapeHTML(pet.image)}" alt="${escapeHTML(pet.title)}" />`
    : escapeHTML(pet.emoji || "🐾");

  const actions = [
    `<button class="btn btn-sm btn-outline" type="button" data-view-id="${escapeHTML(pet.id)}">Batafsil</button>`
  ];

  if (opts.onEdit) {
    actions.push(
      `<button class="btn btn-sm btn-outline" type="button" data-edit-id="${escapeHTML(pet.id)}">Tahrirlash</button>`
    );
  }

  if (opts.onToggleSold) {
    actions.push(
      `<button class="btn btn-sm btn-outline" type="button" data-sold-id="${escapeHTML(pet.id)}">${pet.sold ? "Qayta faollashtirish" : "Sotildi"}</button>`
    );
  }

  if (opts.onDelete) {
    actions.push(
      `<button class="btn btn-sm btn-danger" type="button" data-delete-id="${escapeHTML(pet.id)}">O'chirish</button>`
    );
  }

  return `
    <article class="card">
      <div class="card-media ${getMediaClass(pet.category)}">
        <div class="media-top-overlay">
          ${statusBadge}
          <button class="btn-fav ${isFav ? "active" : ""}" type="button" title="Sevimlilarga saqlash" data-fav-id="${escapeHTML(pet.id)}">
            ${isFav ? "❤️" : "🤍"}
          </button>
        </div>
        ${mediaHtml}
      </div>
      <div class="card-body">
        <div class="price">${formatPrice(pet.price)}</div>
        <h3 class="card-title">${escapeHTML(pet.title)}</h3>
        <div class="card-tags">
          <span class="tag-chip">${escapeHTML(pet.category)}</span>
          ${pet.age ? `<span class="tag-chip">${escapeHTML(pet.age)}</span>` : ""}
          ${pet.vaccinated ? `<span class="tag-chip" style="color:#166534;background:#dcfce7">💉 Emlangan</span>` : ""}
        </div>
        <p class="card-desc">${escapeHTML(pet.description)}</p>
        <div class="card-meta">
          <span>📍 ${escapeHTML(pet.location)}</span>
          <span>👁 ${Number(pet.views || 0)}</span>
        </div>
        <div class="card-meta">
          <span>👤 ${escapeHTML(pet.owner)}</span>
          <span>${escapeHTML(pet.createdAt || "")}</span>
        </div>
        <div class="card-actions">${actions.join("")}</div>
      </div>
    </article>
  `;
}

document.addEventListener("click", (e) => {
  const viewBtn = e.target.closest("[data-view-id]");
  if (viewBtn) {
    openPetModal(viewBtn.getAttribute("data-view-id"));
    return;
  }
  const favBtn = e.target.closest("[data-fav-id]");
  if (favBtn) {
    const id = favBtn.getAttribute("data-fav-id");
    const favs = toggleFav(id);
    const active = favs.includes(id);
    favBtn.classList.toggle("active", active);
    favBtn.textContent = active ? "❤️" : "🤍";
    if (typeof window.onFavChanged === "function") window.onFavChanged();
  }
});

function resetDemoData() {
  safeSetStorage(STORAGE_KEYS.PETS, SEED_PETS);
  const admins = getUsersDB().filter((u) => u.role === "admin");
  safeSetStorage(STORAGE_KEYS.USERS, admins);
  safeSetStorage(STORAGE_KEYS.MESSAGES, SEED_MESSAGES);
  window.location.reload();
}
