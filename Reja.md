# "BilimXarita AI" — onlayn ta’lim platformasi rejasi

> Hozirgi bosqich: faqat **HTML, CSS, JavaScript** (frontend prototip).
> Backend, ma’lumotlar bazasi va haqiqiy AI keyinroq qo‘shiladi.
> Platforma oddiy test sayti emas — asosiy maqsadi bilimdagi bo‘shliqlarni aniqlash va keyingi o‘quv yo‘lini ko‘rsatishdir.

---

## 1. Sayt kimlar uchun va nima uchun

Sayt IT sohasini mustaqil o‘rganayotgan boshlang‘ich va o‘rta darajadagi o‘quvchilar uchun mo‘ljallangan. U foydalanuvchining joriy bilimini diagnostika qilib, aynan qaysi mavzularda bo‘shliq borligini aniqlab beradi. Natijada o‘quvchi tartibsiz dars qidirish o‘rniga o‘ziga mos shaxsiy bilim xaritasi va individual o‘quv rejasiga ega bo‘ladi.

---

## 2. Asosiy muammo va yechim

| Muammo | "BilimXarita AI" yechimi |
|---|---|
| O‘rganuvchilar nimadan boshlashni va keyin nima o‘qishni bilmay vaqt yo‘qotadi | Tayyorgarlik darajasiga mos tayyor shaxsiy rivojlanish xaritasini beradi |
| Oddiy testlar faqat umumiy foiz (masalan, `65%`) ko‘rsatadi | Har bir mavzu bo‘yicha kuchli tomonlar va aniq bo‘shliqlarni ajratib ko‘rsatadi |
| Hamma o‘quvchiga bir xil umumiy dastur beriladi | Faqat aniqlangan bo‘shliqlarni yopishga qaratilgan individual o‘quv rejasini tuzadi |

---

## 3. Sahifalar

| # | Fayl | Sahifa | Nima bo‘ladi |
|---|---|---|---|
| 1 | `index.html` | Bosh sahifa | Header (logo, navigatsiya, mavzu almashtirgich), Hero ("Diagnostikani boshlash"), oddiy testdan farqlari, bilim xaritasi demo ko‘rinishi, IT yo‘nalishlar preview, Footer |
| 2 | `directions.html` | Yo‘nalish tanlash | IT yo‘nalishlari katalogi (Frontend, Backend, Python/AI, Mobil), har bir yo‘nalishdagi asosiy mavzular va "Diagnostikani boshlash" tugmasi |
| 3 | `diagnostic.html` | AI Diagnostika | Tanlangan yo‘nalish nomi, progress-bar, mavzu tegli savollar (`#CSSGrid`, `#AsyncJS`), "Bilmayman" varianti va 2–3 soniyalik demo AI tahlil animatsiyasi |
| 4 | `roadmap.html` | Bilim xaritasi | Diagnostika xulosasi, rangli tugunlardan iborat interaktiv bilim xaritasi (yashil / sariq-qizil / kulrang), tugun bosilganda izoh va tavsiya oynasi |
| 5 | `profile.html` | Profil va o‘quv rejasi | Foydalanuvchi darajasi, mavzular bo‘yicha foizlar, aniqlangan bo‘shliqlar ro‘yxati, individual o‘quv rejasi (checklist), bajarilgan vazifalar va natijalar tarixi |
| 6 | `about.html` | Metodologiya | Bo‘shliqlarni aniqlash usuli haqida qisqa tushuntirish, demo rejim haqida eslatma va FAQ |
| 7 | `404.html` | Topilmadi | "Sahifa topilmadi" xabari va bosh sahifaga qaytish tugmasi |

*(Eslatma: Saytda narx, manzil va telefon raqami ko‘rsatilmaydi.)*

---

## 4. Foydalanuvchi yo‘li (saytga kirishdan xaritagacha)

```text
Bosh sahifa -> Yo‘nalish tanlash -> AI Diagnostik test -> Demo AI tahlil -> Shaxsiy bilim xaritasi -> Individual o‘quv rejasi va Profil
```

1. **Kirish:** Foydalanuvchi bosh sahifada platforma mohiyati bilan tanishadi va *"Diagnostikani boshlash"* tugmasini bosadi.
2. **Yo‘nalish:** O‘ziga mos IT sohasini tanlaydi (masalan, Frontend Dasturlash).
3. **Diagnostika:** Mavzularga ajratilgan savollarga javob beradi; bilmagan savollarida taxmin qilmasdan *"Bilmayman"* variantini belgilay oladi.
4. **Demo AI tahlil:** Test tugagach, tizim javoblarni mavzu teglari bo‘yicha hisoblab, kuchli va zaif tomonlarni ajratadi.
5. **Bilim xaritasi:** Foydalanuvchi qaysi mavzuni yaxshi bilishi, qaysilarida bo‘shliq borligi va keyingi bosqich nima ekanini vizual xaritada ko‘radi.
6. **O‘quv rejasi va kuzatuv:** Bo‘shliqlarga qarab tuzilgan shaxsiy reja profilga saqlanadi; foydalanuvchi vazifalarni bajargan sari progressini kuzatib boradi.

---

## 5. Foydalanuvchi profili va bilim darajasi

| Element | Qanday ko‘rsatiladi |
|---|---|
| **Bilim darajasi** | Umumiy ballga qarab nishon (masalan: *Boshlovchi*, *Asosiy poydevor*, *Amaliyotchi*) |
| **Umumiy ko‘rsatkich** | Foiz va progress-bar (masalan: `62%`) |
| **Mavzular kesimi** | Har bir ko‘nikma uchun alohida foiz va holat (masalan: HTML `85%`, CSS `70%`, JS DOM `45%`, Asinxron JS `20%`) |
| **Bo‘shliqlar ro‘yxati** | Qiynalgan mavzular kartochkasi, sababi va tuzatish bo‘yicha qisqa tavsiya |
| **Rivojlanish kuzatuvi** | O‘quv rejasidagi bajarilgan vazifalar (checkbox) va oldingi test natijalari tarixi |

---

## 6. AI diagnostika qanday ishlaydi (demo usul)

Hozircha backend va haqiqiy AI bo‘lmagani uchun diagnostika **JavaScript qoidalar dvigateli (`analyzer.js`)** orqali simulyatsiya qilinadi:

1. **Mavzuli savollar (`data.js`):** Har bir savol `topicId`, qiyinlik darajasi va xato uchun tushuntirish (`gapExplanation`) bilan saqlanadi.
2. **Tahlil qoidasi:** Test yakunida javoblar `topicId` bo‘yicha guruhlanadi:
   - `75%` va undan yuqori — **Yaxshi biladi** (`mastered`)
   - `40% – 74%` — **Qisman bo‘shliq** (`needs_review`)
   - `40%` dan past yoki *"Bilmayman"* — **Aniq bo‘shliq** (`gap`)
3. **UX simulyatsiya:** Test tugaganda 2–3 soniyalik bosqichma-bosqich tahlil animatsiyasi ko‘rsatiladi (*"Mavzular tahlil qilinmoqda..."*, *"Bo‘shliqlar aniqlanmoqda..."*, *"Xarita tuzilmoqda..."*).
4. **Reja generatsiyasi:** Aniqlangan bo‘shliqlar muhimlik darajasiga qarab tartiblanadi va tayyor tavsiya shablonlaridan individual o‘quv rejasi yig‘iladi.

---

## 7. Bitta foydalanuvchining bilim xaritasida saqlanadigan ma’lumotlar

Ma’lumotlar `localStorage` da quyidagi JSON shaklida saqlanadi:

```json
{
  "userId": "demo_user_01",
  "displayName": "Foydalanuvchi",
  "selectedDirection": "frontend",
  "lastUpdated": "2026-11-25T16:20:00Z",
  "overallScore": 62,
  "levelTitle": "Asosiy poydevor",
  "topicScores": [
    { "topicId": "html_css", "title": "HTML & CSS", "score": 85, "status": "mastered" },
    { "topicId": "js_dom", "title": "JavaScript DOM", "score": 45, "status": "needs_review" },
    { "topicId": "js_async", "title": "Asinxron JavaScript", "score": 20, "status": "gap" }
  ],
  "strengths": ["HTML & CSS"],
  "gaps": [
    {
      "topicId": "js_async",
      "title": "Asinxron JavaScript",
      "severity": "critical",
      "recommendation": "Promise va async/await asoslarini takrorlab, Fetch API bilan mashq qiling."
    }
  ],
  "roadmapNodes": [
    { "id": "n1", "title": "HTML & CSS", "status": "mastered" },
    { "id": "n2", "title": "JavaScript DOM", "status": "needs_review" },
    { "id": "n3", "title": "Asinxron JavaScript", "status": "gap" },
    { "id": "n4", "title": "Framework Asoslari", "status": "locked" }
  ],
  "learningPlan": [
    { "taskId": "t1", "topicId": "js_dom", "title": "DOM hodisalari bo‘yicha amaliy mashq", "completed": false },
    { "taskId": "t2", "topicId": "js_async", "title": "Promise va async/await amaliyoti", "completed": false }
  ],
  "diagnosticHistory": [
    { "date": "2026-11-25T16:20:00Z", "direction": "frontend", "overallScore": 62, "gapsCount": 1 }
  ]
}
```

---

## 8. Dizayn, ranglar va foydalanuvchi interfeysi

| Element | Tavsifi |
|---|---|
| **Uslub** | Zamonaviy EdTech / AI SaaS, toza va chalg‘itmaydigan interfeys |
| **Asosiy rang** | Ko‘k-binafsha (`#4F46E5`, `#6366F1`) |
| **Holat ranglari** | Yashil (`#10B981` — biladi), Sariq (`#F59E0B` — takrorlash), Qizil (`#EF4444` — bo‘shliq) |
| **Mavzular** | Light Mode (`#F8FAFC` / `#FFFFFF`) va Dark Mode (`#0F172A` / `#1E293B`) |
| **Shriftlar** | *Inter* yoki *Plus Jakarta Sans* (matn), *JetBrains Mono* (kod va teglar) |
| **Interaktivlik** | Bosiladigan xarita tugunlari, modal/yon panel izohlari, mobil menyu va yumshoq animatsiyalar |

---

## 9. Bosqichma-bosqich ishlab chiqish rejasi

| Bosqich | Nima yaratiladi | Natija |
|---|---|---|
| **1-bosqich** | Loyiha tuzilmasi, `common.css`, `common.js` | Umumiy dizayn tizimi, ranglar, header/footer va Light/Dark rejim |
| **2-bosqich** | `index.html`, `directions.html` | Bosh sahifa va IT yo‘nalishini tanlash funksiyasi |
| **3-bosqich** | `js/data.js`, `diagnostic.html` | Savollar bazasi va ishlaydigan diagnostika testi |
| **4-bosqich** | `js/analyzer.js`, `roadmap.html` | Bo‘shliqlarni aniqlash mantiqi, AI animatsiya va interaktiv bilim xaritasi |
| **5-bosqich** | `js/storage.js`, `profile.html` | Profil sahifasi, individual o‘quv rejasi va progress kuzatuvi |
| **6-bosqich** | `about.html`, `404.html` va umumiy test | Barcha sahifalar bog‘liqligi, mobil moslashuv va yakuniy tekshiruv |

---

## 10. Keyinchalik backend va haqiqiy AI ulashga tayyorgarlik

| Yo‘nalish | Hozir qilinadigan tayyorgarlik |
|---|---|
| **Alohida API qatlami (`js/api.js`)** | Sahifalar ma’lumotni to‘g‘ridan-to‘g‘ri `localStorage` dan emas, `api.js` funksiyalari (`submitDiagnostic`, `getRoadmap`, `updateTask`) orqali oladi; keyin faqat `fetch()` ga almashtiriladi |
| **Tayyor API shartnomalari** | JSON tuzilmasi `GET /api/directions`, `POST /api/diagnostic/analyze`, `GET /api/profile/roadmap`, `PATCH /api/profile/plan/:id` formatlariga mos yoziladi |
| **Haqiqiy AI (LLM) konteksti** | `topicScores` va `gaps` ma’lumotlari AI modeliga prompt sifatida uzatishga tayyor JSON ko‘rinishida shakllantiriladi |
| **Auth o‘rni** | `demo_user_01` tuzilmasi keyinchalik token (JWT) orqali kirish tizimiga UI ni buzmasdan ulanadi |
# BilimXarita AI — IT yo‘nalishini tanlash funksiyasi

## Vazifa: script.js yaratish

1. `script.js` faylini yarat.
2. Uni `index.html` va `katalog.html` sahifalariga `body` tegining yopilishidan oldin ulash.
3. BilimXarita AI loyihasidagi IT yo‘nalishlarini tanlash funksiyasini JavaScript orqali ishlaydigan qil.

### 1. Yo‘nalishlarni tanlash tugmalari

- Har bir IT yo‘nalishi kartasida "Yo‘nalishni tanlash" tugmasi bo‘lsin.
- Har bir tugmada yo‘nalish nomi `data-nomi` atributida va yo‘nalish identifikatori `data-id` atributida saqlansin.
- Misol:

`data-nomi="Backend"`  
`data-id="backend"`

- Yo‘nalishlar: Backend, Frontend, UI/UX Design, Cybersecurity, AI, Data Science va boshqa mavjud IT yo‘nalishlari.

### 2. Header

- Headerda "Tanlangan yo‘nalishlar" yozuvi bo‘lsin.
- Uning yonida tanlangan yo‘nalishlar soni ko‘rsatilsin.
- Boshlang‘ich holati: `Tanlangan yo‘nalishlar (0)`.
- Foydalanuvchi yo‘nalish tanlaganda soni yangilansin.

### 3. Tanlash funksiyasi

Tugma bosilganda:

- Tanlangan yo‘nalish ro‘yxatga qo‘shilsin.
- Tanlangan yo‘nalishlar soni yangilansin.
- Bir yo‘nalishni qayta-qayta tanlashga ruxsat berilmasin.
- Agar yo‘nalish avval tanlangan bo‘lsa, foydalanuvchiga u allaqachon tanlanganligi haqida xabar berilsin.
- Tanlangan yo‘nalish tugmasining matni "Tanlandi" ga o‘zgarsin.

### 4. Diagnostikaga o'tish

- Foydalanuvchi IT yo‘nalishini tanlaganidan keyin pastki qismda 2 soniya davomida xabar chiqsin.
- Xabar namunasi: "Backend yo‘nalishi tanlandi. BilimXarita AI sizning bilim darajangizni aniqlashga tayyor!"
- Tanlangan yo‘nalish foydalanuvchini diagnostika bosqichiga olib borish uchun saqlansin.
- Diagnostika hali mavjud bo‘lmasa, diagnostika funksiyasi uchun keyinchalik ulash mumkin bo‘lgan tartibli struktura tayyorlansin.

### 5. Console

Har bir tanlash jarayonida Console'ga:

- Tanlangan yo‘nalish nomi.
- Tanlangan yo‘nalishlar soni.

chiqarilsin.

### 6. Kod talablari

- O‘zgaruvchi va funksiya nomlari o‘zbek tilida yozilsin.
- JavaScript kodi `script.js` ichida yozilsin.
- Kod `index.html` va `katalog.html` sahifalarida xatosiz ishlasin.
- Mavjud HTML, CSS, dizayn va boshqa funksiyalar buzilmasin.
- Kod takrorlanmasin, tartibli va tushunarli yozilsin.
- Faqat kerakli fayllarni o‘zgartir.
- Ish tugagach, qaysi fayllar o‘zgartirilganini va nima qilinganini yozib ber.