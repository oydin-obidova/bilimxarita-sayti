// BilimXarita AI — JSON'dan IT yo‘nalishlarini yuklash va tanlash moduli

const MANBA_FAYL = "yonalishlar.json";
const SAQLASH_KALITI = "bilimXaritaTanlanganYonalishlar";
const OXIRGI_YONALISH_KALITI = "bilimXaritaOxirgiYonalish";
const MAVZU_KALITI = "bilimXaritaMavzu";
const XABAR_DAVOMIYLIGI = 2000;

const TOIFA_NOMLARI = {
  "web-va-dizayn": "Web va Interfeys dizayni",
  "backend-va-xavfsizlik": "Backend va Kiberxavfsizlik",
  "ai-va-malumotlar": "Sun’iy intellekt va Ma’lumotlar ilmi",
  "mobil-texnologiyalar": "Mobil texnologiyalar"
};

let barchaYonalishlar = [];
let tanlanganYonalishlar = [];
let xabarTaymeri = null;

/**
 * Saqlangan yo‘nalishlar ro‘yxatini localStorage'dan xavfsiz o‘qiydi.
 * @returns {Array<{id: string, nomi: string, tanlanganVaqt: string}>}
 */
function saqlanganYonalishlarniYuklash() {
  try {
    const saqlanganMatn = localStorage.getItem(SAQLASH_KALITI);
    if (!saqlanganMatn) {
      return [];
    }
    const ajratilganRoyxat = JSON.parse(saqlanganMatn);
    return Array.isArray(ajratilganRoyxat) ? ajratilganRoyxat : [];
  } catch (xato) {
    return [];
  }
}

/**
 * Tanlangan yo‘nalishlar ro‘yxatini va oxirgi tanlangan yo‘nalishni saqlaydi.
 * @param {{id: string, nomi: string, tanlanganVaqt: string}|null} oxirgiYonalish
 */
function yonalishlarniSaqlash(oxirgiYonalish = null) {
  try {
    localStorage.setItem(SAQLASH_KALITI, JSON.stringify(tanlanganYonalishlar));
    if (oxirgiYonalish) {
      localStorage.setItem(OXIRGI_YONALISH_KALITI, JSON.stringify(oxirgiYonalish));
    }
  } catch (xato) {
    // Brauzer xotirasi cheklangan bo‘lsa, joriy sessiya bilan davom etadi
  }
}

/**
 * Yuklangan ro‘yxatdan identifikator bo‘yicha yo‘nalish obyektini topadi.
 * @param {string} yonalishId
 * @returns {object|undefined}
 */
function yonalishniTopish(yonalishId) {
  return barchaYonalishlar.find((yonalish) => yonalish.id === yonalishId);
}

/**
 * Berilgan yo‘nalish avval tanlangan-tanlanmaganini tekshiradi.
 * @param {string} yonalishId
 * @returns {boolean}
 */
function yonalishTanlanganmi(yonalishId) {
  return tanlanganYonalishlar.some((yonalish) => yonalish.id === yonalishId);
}

/**
 * Header qismidagi tanlangan yo‘nalishlar sonini yangilaydi.
 */
function sarlavhaSoniniYangilash() {
  const sonElementi = document.getElementById("tanlangan-yonalishlar-soni");
  if (sonElementi) {
    sonElementi.textContent = String(tanlanganYonalishlar.length);
  }
}

/**
 * Yo‘nalish tugmasini tanlangan yoki boshlang‘ich holatga moslashtiradi.
 * @param {HTMLButtonElement} tugma
 * @param {boolean} tanlanganmi
 */
function tugmaHolatiniBelgilash(tugma, tanlanganmi) {
  if (tanlanganmi) {
    tugma.textContent = "Tanlandi";
    tugma.classList.add("tanlandi");
    tugma.setAttribute("aria-pressed", "true");
  } else {
    tugma.textContent = "Yo‘nalishni tanlash";
    tugma.classList.remove("tanlandi");
    tugma.removeAttribute("aria-pressed");
  }
}

/**
 * Sahifadagi barcha yo‘nalish tugmalari holatini joriy tanlovga moslaydi.
 */
function barchaTugmalarniYangilash() {
  const tugmalar = document.querySelectorAll(".yonalish-tanlash-tugma");
  tugmalar.forEach((tugma) => {
    const yonalishId = tugma.dataset.id;
    tugmaHolatiniBelgilash(tugma, Boolean(yonalishId && yonalishTanlanganmi(yonalishId)));
  });
}

/**
 * Tugmada faqat yo‘nalish identifikatorini (data-id) saqlagan holda tugma elementini yasaydi.
 * @param {string} yonalishId
 * @returns {HTMLButtonElement}
 */
function tanlashTugmasiniYasash(yonalishId) {
  const tugma = document.createElement("button");
  tugma.type = "button";
  tugma.className = "button button-primary yonalish-tanlash-tugma";
  tugma.dataset.id = yonalishId;
  tugmaHolatiniBelgilash(tugma, yonalishTanlanganmi(yonalishId));
  return tugma;
}

/**
 * Bosh sahifa uchun ixcham yo‘nalish kartochkasini yaratadi.
 * @param {object} yonalish
 * @returns {HTMLElement}
 */
function boshSahifaKartochkasiniYasash(yonalish) {
  const karta = document.createElement("article");
  karta.className = "direction-card";

  const sarlavha = document.createElement("h3");
  sarlavha.textContent = yonalish.nomi;

  const tavsif = document.createElement("p");
  tavsif.textContent = yonalish.tavsif;

  karta.append(sarlavha, tavsif, tanlashTugmasiniYasash(yonalish.id));
  return karta;
}

/**
 * Katalog sahifasi uchun to‘liq yo‘nalish kartochkasini yaratadi.
 * @param {object} yonalish
 * @returns {HTMLElement}
 */
function katalogKartochkasiniYasash(yonalish) {
  const karta = document.createElement("article");
  karta.className = "direction-product-card";

  const rasm = document.createElement("img");
  rasm.src = yonalish.rasm;
  rasm.alt = `${yonalish.nomi} yo‘nalishi`;

  const sarlavha = document.createElement("h3");
  sarlavha.textContent = yonalish.nomi;

  const tavsif = document.createElement("p");
  tavsif.textContent = yonalish.tavsif;

  const malumot = document.createElement("p");
  const malumotYorligi = document.createElement("strong");
  malumotYorligi.textContent = "Diagnostika hajmi: ";
  malumot.append(malumotYorligi, `${yonalish.savollarSoni} ta savol`);

  karta.append(rasm, sarlavha, tavsif, malumot, tanlashTugmasiniYasash(yonalish.id));
  return karta;
}

/**
 * Katalog sahifasida yo‘nalishlarni toifalar bo‘yicha bo‘limlarga ajratib chizadi.
 * @param {HTMLElement} konteyner
 * @param {Array<object>} yonalishlar
 */
function katalogBolimlariniChizish(konteyner, yonalishlar) {
  const toifalar = new Map();
  yonalishlar.forEach((yonalish) => {
    if (!toifalar.has(yonalish.toifa)) {
      toifalar.set(yonalish.toifa, []);
    }
    toifalar.get(yonalish.toifa).push(yonalish);
  });

  konteyner.textContent = "";
  toifalar.forEach((toifaYonalishlari, toifaKaliti) => {
    const bolim = document.createElement("section");
    bolim.className = "catalog-section";
    bolim.id = toifaKaliti;

    const sarlavhaId = `${toifaKaliti}-sarlavha`;
    bolim.setAttribute("aria-labelledby", sarlavhaId);

    const sarlavha = document.createElement("h2");
    sarlavha.id = sarlavhaId;
    sarlavha.textContent = TOIFA_NOMLARI[toifaKaliti] || toifaKaliti;
    bolim.appendChild(sarlavha);

    toifaYonalishlari.forEach((yonalish) => {
      bolim.appendChild(katalogKartochkasiniYasash(yonalish));
    });

    konteyner.appendChild(bolim);
  });
}

/**
 * Sahifa turiga qarab bosh sahifada faqat mashhurlarni, katalogda barcha yo‘nalishlarni chizadi.
 */
function kartochkalarniChizish() {
  const konteyner = document.getElementById("yonalishlar-royxati");
  if (!konteyner) {
    return;
  }

  const korinish = konteyner.dataset.korinish;
  if (korinish === "mashhur") {
    const mashhurYonalishlar = barchaYonalishlar.filter((yonalish) => yonalish.mashhur === true);
    konteyner.textContent = "";
    mashhurYonalishlar.forEach((yonalish) => {
      konteyner.appendChild(boshSahifaKartochkasiniYasash(yonalish));
    });
    return;
  }

  katalogBolimlariniChizish(konteyner, barchaYonalishlar);
}

/**
 * Pastki qismdagi xabar oynasini topadi yoki yaratadi.
 * @returns {HTMLDivElement}
 */
function xabarQutisiniOlish() {
  let quti = document.getElementById("yonalish-xabar-qutisi");
  if (!quti) {
    quti = document.createElement("div");
    quti.id = "yonalish-xabar-qutisi";
    quti.className = "xabar-qutisi";
    quti.setAttribute("role", "status");
    quti.setAttribute("aria-live", "polite");
    document.body.appendChild(quti);
  }
  return quti;
}

/**
 * Foydalanuvchiga 2 soniyalik pastki xabar ko‘rsatadi.
 * @param {string} matn
 * @param {boolean} ogohlantirishmi
 */
function xabarKorsatish(matn, ogohlantirishmi = false) {
  const quti = xabarQutisiniOlish();
  quti.textContent = matn;
  quti.classList.toggle("ogohlantirish", ogohlantirishmi);
  quti.classList.add("korinadigan");

  if (xabarTaymeri) {
    clearTimeout(xabarTaymeri);
  }

  xabarTaymeri = setTimeout(() => {
    quti.classList.remove("korinadigan");
  }, XABAR_DAVOMIYLIGI);
}

/**
 * IT yo‘nalishini identifikatori orqali tanlash jarayonini bajaradi.
 * @param {string} yonalishId
 */
function yonalishniTanlash(yonalishId) {
  const yonalish = yonalishniTopish(yonalishId);
  if (!yonalish) {
    return;
  }

  if (yonalishTanlanganmi(yonalish.id)) {
    xabarKorsatish(`${yonalish.nomi} yo‘nalishi allaqachon tanlangan.`, true);
    console.log(
      "Allaqachon tanlangan yo‘nalish:",
      yonalish.nomi,
      "| Jami tanlangan yo‘nalishlar soni:",
      tanlanganYonalishlar.length
    );
    return;
  }

  const yangiTanlov = {
    id: yonalish.id,
    nomi: yonalish.nomi,
    tanlanganVaqt: new Date().toISOString()
  };

  tanlanganYonalishlar.push(yangiTanlov);
  yonalishlarniSaqlash(yangiTanlov);
  sarlavhaSoniniYangilash();
  barchaTugmalarniYangilash();

  xabarKorsatish(
    `${yonalish.nomi} yo‘nalishi tanlandi. BilimXarita AI sizning bilim darajangizni aniqlashga tayyor!`
  );

  console.log(
    "Tanlangan yo‘nalish:",
    yonalish.nomi,
    "| Tanlangan yo‘nalishlar soni:",
    tanlanganYonalishlar.length
  );
}

/**
 * Konteyner ichidagi "Yo‘nalishni tanlash" tugmalari bosilishini ushlaydi.
 */
function tugmalarniFaollashtirish() {
  const konteyner = document.getElementById("yonalishlar-royxati");
  if (!konteyner) {
    return;
  }

  konteyner.addEventListener("click", (hodisa) => {
    const tugma = hodisa.target.closest(".yonalish-tanlash-tugma");
    if (!tugma) {
      return;
    }
    const yonalishId = tugma.dataset.id;
    if (yonalishId) {
      yonalishniTanlash(yonalishId);
    }
  });
}

/**
 * yonalishlar.json faylini fetch orqali o‘qib, kartochkalarni sahifaga chiqaradi.
 */
async function yonalishlarniYuklash() {
  const konteyner = document.getElementById("yonalishlar-royxati");
  if (!konteyner) {
    return;
  }

  try {
    const javob = await fetch(MANBA_FAYL);
    if (!javob.ok) {
      throw new Error(`HTTP xatolik: ${javob.status}`);
    }
    const malumotlar = await javob.json();
    barchaYonalishlar = Array.isArray(malumotlar) ? malumotlar : [];
    kartochkalarniChizish();
  } catch (xato) {
    console.error("Yo‘nalishlarni yuklashda xatolik:", xato);
    konteyner.textContent = "";
    const xatoMatni = document.createElement("p");
    xatoMatni.textContent = "Yo‘nalishlar ro‘yxatini yuklab bo‘lmadi. Iltimos, sahifani mahalliy server orqali oching.";
    konteyner.appendChild(xatoMatni);
  }
}

/**
 * Keyinchalik diagnostika sahifasi va tahlil dvigatelini ulash uchun tayyor struktura.
 */
const diagnostikaBoshqaruvi = {
  tanlanganYonalishlarniOlish() {
    return [...tanlanganYonalishlar];
  },

  oxirgiYonalishniOlish() {
    if (tanlanganYonalishlar.length > 0) {
      return tanlanganYonalishlar[tanlanganYonalishlar.length - 1];
    }
    try {
      const saqlangan = localStorage.getItem(OXIRGI_YONALISH_KALITI);
      return saqlangan ? JSON.parse(saqlangan) : null;
    } catch (xato) {
      return null;
    }
  },

  diagnostikagaTayyorlash(yonalishId) {
    const topilganYonalish = tanlanganYonalishlar.find(
      (yonalish) => yonalish.id === yonalishId
    );
    if (!topilganYonalish) {
      return null;
    }
    yonalishlarniSaqlash(topilganYonalish);
    return topilganYonalish;
  },

  tanlovniTozalash() {
    tanlanganYonalishlar = [];
    try {
      localStorage.removeItem(SAQLASH_KALITI);
      localStorage.removeItem(OXIRGI_YONALISH_KALITI);
    } catch (xato) {
      // Xotira tozalanmasa ham holat yangilanadi
    }
    sarlavhaSoniniYangilash();
    barchaTugmalarniYangilash();
  }
};

window.BilimXaritaDiagnostika = diagnostikaBoshqaruvi;

/**
 * Saqlangan mavzuni (yorug‘ yoki qorong‘u) localStorage'dan o‘qiydi.
 * @returns {"yorug"|"qorongu"}
 */
function saqlanganMavzuniYuklash() {
  try {
    const saqlanganMavzu = localStorage.getItem(MAVZU_KALITI);
    return saqlanganMavzu === "qorongu" ? "qorongu" : "yorug";
  } catch (xato) {
    return "yorug";
  }
}

/**
 * Tanlangan mavzuni sahifaga qo‘llaydi va Light / Dark tugmalari matnini yangilaydi.
 * @param {"yorug"|"qorongu"} mavzu
 */
function mavzuniQollash(mavzu) {
  const qorongumi = mavzu === "qorongu";
  document.documentElement.classList.toggle("qorongu-mavzu", qorongumi);

  const mavzuTugmalari = document.querySelectorAll(".theme-button");
  mavzuTugmalari.forEach((tugma) => {
    tugma.textContent = qorongumi ? "☀️ Light" : "🌙 Dark";
    tugma.setAttribute("aria-pressed", qorongumi ? "true" : "false");
    tugma.setAttribute(
      "aria-label",
      qorongumi ? "Yorug‘ rejimga o‘tish" : "Qorong‘u rejimga o‘tish"
    );
  });
}

/**
 * Yorug‘ va qorong‘u mavzu orasida almashadi hamda tanlovni saqlaydi.
 */
function mavzuniAlmashtirish() {
  const hozirQorongumi = document.documentElement.classList.contains("qorongu-mavzu");
  const yangiMavzu = hozirQorongumi ? "yorug" : "qorongu";

  mavzuniQollash(yangiMavzu);
  try {
    localStorage.setItem(MAVZU_KALITI, yangiMavzu);
  } catch (xato) {
    // Brauzer xotirasi cheklangan bo‘lsa ham joriy sahifada mavzu almashadi
  }
}

/**
 * Sahifadagi barcha Light / Dark tugmalariga bosish hodisasini ulaydi.
 */
function mavzuTugmalariniFaollashtirish() {
  const mavzuTugmalari = document.querySelectorAll(".theme-button");
  mavzuTugmalari.forEach((tugma) => {
    tugma.addEventListener("click", mavzuniAlmashtirish);
  });
}

/**
 * Sahifa yuklanganda saqlangan holatni tiklaydi, JSON'ni yuklaydi va hodisalarni ulaydi.
 */
async function ilovaniIshgaTushirish() {
  mavzuniQollash(saqlanganMavzuniYuklash());
  mavzuTugmalariniFaollashtirish();

  tanlanganYonalishlar = saqlanganYonalishlarniYuklash();
  sarlavhaSoniniYangilash();
  tugmalarniFaollashtirish();
  await yonalishlarniYuklash();
}

document.addEventListener("DOMContentLoaded", ilovaniIshgaTushirish);
