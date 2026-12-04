/* =====================================================
   1) إعدادات الموقع
   ===================================================== */

const CONFIG = {
  whatsappNumber: "201040275280",

  /* العملة اللي بتظهر جنب السعر */
  currency: { ar: "ج.م", en: "EGP" },

  socialLinks: [
    {
      name: "Instagram",
      url: "https://www.instagram.com/4u_celebrations/",
      color: "#E9A1D5",
      icon: "instagram"
    },
    {
      name: "TikTok",
      url: "https://www.tiktok.com/@4u_celebrations",
      color: "#FFFFFF",
      icon: "tiktok"
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/profile.php?id=100089993876704",
      color: "#8FB9FF",
      icon: "facebook"
    }
  ]
};


/* =====================================================
   2) التصنيفات + التصميمات المتاحة
   =====================================================

   لإضافة تصميم جديد: انسخ أي عنصر من اللي تحت وغيّر بياناته.
   - id        : اسم إنجليزي قصير بدون مسافات ومش بيتكرر (بيتستخدم في لينك التصميم)
   - price     : السعر بالأرقام فقط (لو سيبته فاضي هيظهر "اسأل عن السعر")
   - oldPrice  : (اختياري) سعر قبل الخصم، بيظهر متشطّب جنب السعر
   - note      : (اختياري) ملاحظة بتظهر فوق المعاينة، زي باسوورد التجربة
   - ar / en   : النصوص بالعربي والإنجليزي
*/

const CATEGORIES = {
  birthday:       { ar: "أعياد الميلاد", en: "Birthdays" },
  love:           { ar: "اعياد حب",      en: "Love & memories" },
  achievement:    { ar: "الإنجازات",     en: "Achievements" },
  Reconciliation: { ar: "مصالحه",        en: "Reconciliation" },
  Confessions:    { ar: "اعترافات",      en: "Confessions" }
};

const templates = [
  {
    id: "letter-password",
    category: "birthday",
    price: 200,
    oldPrice: 250,
    isNew: true,
    emoji: "🎂",
    miniBrand: "HAPPY BIRTHDAY",
    previewTitle: "It's your day",
    previewCaption: "A little magic just for you",
    theme: "theme-anniversary-4",
    url: "https://mohvmed-imvm.github.io/Letter-Password/",
    note: { ar: "باسوورد الموديل: 25112025", en: "Preview password: 25112025" },
    ar: {
      title: "Letter Password",
      description: "ديزاين جواب رقيق، باسوورد، ورقه جواب فيها مسدج كبيره، اسمك واسمه، صور، اغنيه❤️",
      type: "مناسبة شخصية"
    },
    en: {
      title: "Letter Password",
      description: "A gentle letter design with a password screen, a long message, both your names, photos, and a song.",
      type: "Personal occasion"
    }
  },
  {
    id: "birthday-boy",
    category: "birthday",
    price: 150,
    oldPrice: 200,
    emoji: "🎂",
    miniBrand: "HAPPY BIRTHDAY",
    previewTitle: "It's your day",
    previewCaption: "A little magic just for you",
    theme: "theme-birthday-boy",
    url: "https://mohvmed-imvm.github.io/Omar-Rawan/",
    ar: {
      title: "Midnight",
      description: "ديزاين ازرق هادي، عد تنازلي، صندوق هديه، صور، اغنيه، مسدج، اسمكو انتو الاتنين جنب بعض❤️",
      type: "مناسبة شخصية"
    },
    en: {
      title: "Midnight",
      description: "A gift with a countdown, a present, a message, photos, and music of your choice.",
      type: "Personal occasion"
    }
  },
  {
    id: "love-confession-letter",
    category: "Confessions",
    price: 250,
    oldPrice: 300,
    emoji: "💍",
    miniBrand: "OUR STORY",
    previewTitle: "♡Love Confessions",
    previewCaption: "Every moment means something",
    theme: "theme-anniversary-5",
    url: "https://mohvmed-imvm.github.io/Gift/",
    ar: {
      title: "Chat",
      description: "ديزاين شات، عدد مفتوح من المسدجات، عدد مفتوح من الصور، ريكورد بصوتك او اغنيه او الاتنين، تاريخ المناسبه، مسدج كبيره❤️",
      type: "مناسبة خاصة"
    },
    en: {
      title: "Chat",
      description: "A chat-style design with an open number of messages and photos, a voice note or a song, the date of the occasion, and a long message.",
      type: "Special occasion"
    }
  },
  {
    id: "reconciliation-book",
    category: "Reconciliation",
    price: 200,
    emoji: "❤️‍🩹",
    miniBrand: "OUR STORY",
    previewTitle: "♡Sorry",
    previewCaption: "Every moment means something",
    theme: "theme-anniversary-4",
    url: "https://mohvmed-imvm.github.io/Youssef-Hana/",
    ar: {
      title: "Book",
      description: "ديزاين كتاب، صوره قصادها مسدج بتاريخ الصوره المميز، اغنيه، مسدج صغيره❤️",
      type: "مناسبة خاصة"
    },
    en: {
      title: "Book",
      description: "A storybook design to make up through your story: every photo comes with a message and the date of that special day.",
      type: "Special occasion"
    }
  },
  {
    id: "love-letter",
    category: "Confessions",
    price: 250,
    emoji: "💍",
    miniBrand: "OUR STORY",
    previewTitle: "♡Love",
    previewCaption: "Every moment means something",
    theme: "theme-anniversary-5",
    url: "https://mohvmed-imvm.github.io/Hossam-Malak/",
    ar: {
      title: "Letter",
      description: "ديزاين جواب، مسدج ف الجواب كل سطر بيظهر لما بندوس ع الزرار، صور، اغنيه، مسدج صغيره❤️",
      type: "مناسبة خاصة"
    },
    en: {
      title: "Letter",
      description: "A love-letter design: every tap reveals another word of the letter, along with your photos together.",
      type: "Special occasion"
    }
  },
  {
    id: "birthday-boy-call",
    category: "birthday",
    price: 250,
    emoji: "🎂",
    miniBrand: "HAPPY BIRTHDAY",
    previewTitle: "Your day",
    previewCaption: "A little magic just for you",
    theme: "theme-birthday-boy",
    url: "https://mohvmed-imvm.github.io/Hazem-Manar/",
    note: { ar: "باسوورد الموديل: LOVE", en: "Preview password: LOVE" },
    ar: {
      title: "Blue Call",
      description: "ديزاين فون، كول باسمك وصورتك، باسوورد، صور، مسدج، اغنيه❤️ (password:LOVE)",
      type: "مناسبة شخصية"
    },
    en: {
      title: "Blue Call",
      description: "A phone-style gift: a call with your name and photo, a password, photos, a message, and a song. (password:LOVE)",
      type: "Personal occasion"
    }
  },
  {
    id: "birthday-girl-call",
    category: "birthday",
    price: 250,
    emoji: "🎂",
    miniBrand: "HAPPY BIRTHDAY",
    previewTitle: "Call Gift",
    previewCaption: "A little magic just for you",
    theme: "theme-birthday-girl-2",
    url: "https://mohvmed-imvm.github.io/Ahmed-Amira/",
    note: { ar: "باسوورد الموديل: 1111", en: "Preview password: 1111" },
    ar: {
      title: "Pink Call",
      description: "هدية كيوت ديزاين موبايل لازم ترد وتكتب الباسوورد عشان الجيفت تفتح. (password:1111)",
      type: "مناسبة شخصية"
    },
    en: {
      title: "Pink Call",
      description: "A cute mobile-style gift: answer the call and enter the password to unlock the gift. (password:1111)",
      type: "Personal occasion"
    }
  },
  {
    id: "vintage-radio",
    category: "Confessions",
    price: 300,
    oldPrice:350,
    emoji: "📻",
    miniBrand: "OUR STORY",
    previewTitle: "♡Love Confessions",
    previewCaption: "Every moment means something",
    theme: "theme-anniversary-5",
    url: "https://mohvmed-imvm.github.io/4u-vintage-radio/",
    ar: {
      title: "Radio",
      description: "ديزاين راديو، صور بريكورد بيشتغلو مع بعض، ورقه فيها مسدجات وصور، اغنيه❤️",
      type: "مناسبة خاصة"
    },
    en: {
      title: "Radio",
      description: "A nostalgic vintage-radio design to deliver your message and confession in a different way.",
      type: "Special occasion"
    }
  },
  {
    id: "birthday-football",
    category: "birthday",
    price: 300,
    oldPrice: 350,
    emoji: "⚽",
    miniBrand: "HAPPY BIRTHDAY",
    previewTitle: "Penalty",
    previewCaption: "A little magic just for you",
    theme: "theme-birthday-boy",
    url: "https://mohvmed-imvm.github.io/football-birthday/",
    ar: {
      title: "Football",
      description: "ديزاين لاعب كوره، انيميشن وضربه جزاء حقيقيه، اسمه وسنه ع الكاس، مسدج علي ورقه الكاس، اغنيه❤️",
      type: "مناسبة شخصية"
    },
    en: {
      title: "Football",
      description: "A football-themed birthday gift for football fans.",
      type: "Personal occasion"
    }
  },
  {
    id: "birthday-girl-cute",
    category: "birthday",
    price: 100,
    oldPrice:150,
    emoji: "🎂",
    miniBrand: "HAPPY BIRTHDAY",
    previewTitle: "Cute Gift",
    previewCaption: "A little magic just for you",
    theme: "theme-birthday-girl-1",
    url: "https://mohvmed-imvm.github.io/birthdayGirl-1/",
    ar: {
      title: "Pink Box",
      description: "ديزاين بينك هادي، صندوق هديه، مسدج، اغنيه❤️",
      type: "مناسبة شخصية"
    },
    en: {
      title: "Pink Box",
      description: "A calm pink design with a gift box, a message, and a song.",
      type: "Personal occasion"
    }
  },
  {
    id: "anniversary",
    category: "love",
    price: 150,
    emoji: "💐",
    miniBrand: "OUR STORY",
    previewTitle: "Forever Us",
    previewCaption: "Every moment means something",
    theme: "theme-anniversary-1",
    url: "https://mohvmed-imvm.github.io/ValentineDay-1/",
    ar: {
      title: "Burgundy Box",
      description: "ديزاين بيرجندي هادي، صندوق هديه، صور ع شكل بوكيه، مسدج، اغنيه❤️",
      type: "ذكرى خاصة"
    },
    en: {
      title: "Burgundy Box",
      description: "A calm burgundy design with a gift box, photos arranged as a bouquet, a message, and a song.",
      type: "Special anniversary"
    }
  },
  {
    id: "valentine",
    category: "love",
    price: 150,
    emoji: "🌹",
    miniBrand: "OUR STORY",
    previewTitle: "♡Us, Always",
    previewCaption: "Every moment means something",
    theme: "theme-anniversary-2",
    url: "https://mohvmed-imvm.github.io/ValentineDay-2/",
    ar: {
      title: "Valentine Box",
      description: "ديزاين هادي، صندوق هديه، صور ع شكل بوكيه، مسدج، اغنيه❤️",
      type: "ذكرى خاصة"
    },
    en: {
      title: "Valentine Box",
      description: "A calm design with a gift box, photos arranged as a bouquet, a message, and a song.",
      type: "Special anniversary"
    }
  },
  {
    id: "love-day",
    category: "love",
    price: 200,
    emoji: "🌹",
    miniBrand: "OUR STORY",
    previewTitle: "♡Us, Always",
    previewCaption: "Every moment means something",
    theme: "theme-anniversary-3",
    url: "https://mohvmed-imvm.github.io/ValentineDay-3/",
    ar: {
      title: "Valentine Letter",
      description: "ديزاين جواب احمر, مسدج جوه الجواب, اغنيه, صور❤️",
      type: "ذكرى خاصة"
    },
    en: {
      title: "Valentine Letter",
      description: "A red letter design with a message inside the letter, a song, and photos.",
      type: "Special anniversary"
    }
  },
  {
    id: "graduation-boy",
    category: "achievement",
    price: 150,
    emoji: "🎓",
    miniBrand: "YOU DID IT",
    previewTitle: "The Next Chapter",
    previewCaption: "Your hard work deserves a moment",
    theme: "theme-graduation-boy",
    url: "https://mohvmed-imvm.github.io/GraduationBoy-1/",
    ar: {
      title: "Graduation Boy",
      description: "هدية تخرج لولد: شريط من 0 ل 100 بيدل على اتمام إنجازاته ورسايل للاحتفال بيه.",
      type: "إنجاز مهم"
    },
    en: {
      title: "Graduation Boy",
      description: "A graduation gift for him: a 0-to-100 progress bar that tracks his achievements, with messages to celebrate him.",
      type: "Important achievement"
    }
  },
  {
    id: "graduation-girl",
    category: "achievement",
    price: 200,
    emoji: "🎓",
    miniBrand: "YOU DID IT",
    previewTitle: "The Next Chapter",
    previewCaption: "Your hard work deserves a moment",
    theme: "theme-graduation-girl",
    url: "https://mohvmed-imvm.github.io/GraduationGirl-1/",
    ar: {
      title: "Purple Book",
      description: "ديزاين كتاب، صوره قصادها مسدج بتاريخ الصوره المميز، اغنيه، مسدج صغيره❤️",
      type: "إنجاز مهم"
    },
    en: {
      title: "Purple Book",
      description: "A graduation gift for her: a book whose pages are her photos and personal messages from you.",
      type: "Important achievement"
    }
  }
];



/* حماية: لو حطيت id مكرر بالغلط، الموقع بيغيره تلقائي عشان كل معاينة تفتح التصميم الصح */
(function ensureUniqueIds() {
  const seen = new Set();

  templates.forEach(item => {
    const base = item.id;
    let id = base;
    let n = 2;

    while (seen.has(id)) id = base + "-" + n++;

    if (id !== base) {
      console.warn("[4U] id مكرر اتغير تلقائي:", base, "->", id);
      item.id = id;
    }

    seen.add(id);
  });
})();


/* =====================================================
   3) اللغة الحالية
   ===================================================== */

let currentLanguage = localStorage.getItem("4u-language") || "ar";

if (!["ar", "en"].includes(currentLanguage)) {
  currentLanguage = "ar";
}


/* =====================================================
   4) توليد كروت التصميمات تلقائيًا
   ===================================================== */

const grid = document.getElementById("templatesGrid");
const countLabel = document.getElementById("templateCount");

const waIcon = `
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
    <path d="M20.5 11.8a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.4-4.9A8.4 8.4 0 1 1 20.5 11.8Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M8.4 7.8c.3-.5.6-.5.9-.5h.5c.2 0 .4.1.5.5l.7 1.6c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4-.1.6.5 1 1.3 1.8 2.3 2.3.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5-.1.7-.4 1.4-.9 1.7-.5.4-1.2.6-2 .4-1.2-.3-2.6-1-4-2.4-1.4-1.4-2.1-2.8-2.3-4-.1-.7.2-1.3.5-1.7Z" fill="currentColor"/>
  </svg>
`;

const eyeIcon = `
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none"
       stroke="currentColor" stroke-width="1.8"
       stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
`;

function isConfiguredUrl(url) {
  if (!url || url === "#") return false;

  try {
    const parsed = new URL(url);

    return (
      parsed.protocol === "https:" &&
      !/YOUR_USERNAME|ضع-رابط|example\.com/i.test(url)
    );
  } catch {
    return false;
  }
}

/* نص التصميم حسب اللغة الحالية */
function tx(item) {
  return item[currentLanguage] || item.ar;
}

function categoryLabel(item) {
  const category = CATEGORIES[item.category];
  return category ? (category[currentLanguage] || category.ar) : "";
}

function formatPrice(value) {
  const number = Number(value);

  if (!Number.isFinite(number) || number <= 0) return "";

  return `${number.toLocaleString("en-US")} ${CONFIG.currency[currentLanguage] || CONFIG.currency.ar}`;
}

function priceText(item) {
  return formatPrice(item.price);
}

function priceHTML(item) {
  const price = priceText(item);
  const old = formatPrice(item.oldPrice);

  if (!price) {
    return `<strong class="ask">${
      currentLanguage === "en" ? "Ask for price" : "اسأل عن السعر"
    }</strong>`;
  }

  return `
    <strong><bdi>${price}</bdi></strong>
    ${old ? `<del><bdi>${old}</bdi></del>` : ""}
  `;
}

function renderTemplates() {
  if (!grid || !countLabel) return;

  const isEnglish = currentLanguage === "en";

  const labels = isEnglish
    ? {
        price: "Price",
        preview: "Preview",
        order: "Order",
        cta: "Live preview"
      }
    : {
        price: "السعر",
        preview: "شوف السايت",
        order: "اطلب",
        cta: "شوف المعاينة"
      };

  grid.innerHTML = templates.map((item, index) => {
    const d = tx(item);
    const ready = isConfiguredUrl(item.url);
    const number = String(index + 1).padStart(2, "0");

    const previewAttrs = ready
      ? `data-preview="${item.id}" role="button" tabindex="0"
         aria-label="${labels.preview}: ${d.title}"`
      : "";

    return `
      <article class="template-card reveal"
               data-id="${item.id}"
               data-category="${item.category}"
               style="transition-delay:${(index % 3) * 100}ms">

        <div class="template-preview ${item.theme}" ${previewAttrs}
             data-slides="${slideFolder(item)}">
          <span class="preview-number">${number}</span>

          ${item.isNew ? `<span class="new-ribbon" aria-label="NEW"><span>NEW</span></span>` : ""}

          <div class="preview-art">
            <span class="mini-brand">${item.miniBrand}</span>
            <span class="emoji">${item.emoji}</span>
            <h3>${item.previewTitle}</h3>
            <p>${item.previewCaption}</p>
          </div>

          <div class="preview-slides" aria-hidden="true"></div>

          ${ready ? `<span class="preview-cta">${eyeIcon}${labels.cta}</span>` : ""}
        </div>

        <div class="card-content">

          <div class="card-topline">
            <span class="category">${categoryLabel(item)}</span>
            <span class="card-index">
              ${number} /
              ${String(templates.length).padStart(2, "0")}
            </span>
          </div>

          <h3>${d.title}</h3>

          <p class="card-description">${d.description}</p>

          ${item.note ? `<p class="card-note">${item.note[currentLanguage] || item.note.ar}</p>` : ""}

          <div class="card-footer">
            <div class="card-price">
              <small>${labels.price}</small>
              <div class="price-line">${priceHTML(item)}</div>
            </div>

            <span class="card-type">${d.type}</span>
          </div>

          <div class="card-actions ${ready ? "" : "single"}">
            ${ready ? `
              <button type="button" class="card-btn card-btn-preview"
                      data-preview="${item.id}">
                ${eyeIcon}
                ${labels.preview}
              </button>
            ` : ""}

            <a class="card-btn card-btn-order"
               href="${waLink(buildOrderMessage(item))}"
               target="_blank" rel="noopener noreferrer">
              ${waIcon}
              ${labels.order}
            </a>
          </div>

        </div>
      </article>
    `;
  }).join("");

  countLabel.textContent = isEnglish
    ? `${String(templates.length).padStart(2, "0")} DESIGNS`
    : `${String(templates.length).padStart(2, "0")} تصميمات`;

  observeReveals(grid);
  applyCurrentFilter();
  initCardSlides();
}


/* =====================================================
   صور القوالب: تظهر وتتقلب تلقائي بمجرد ما الكارت يظهر كله على الشاشة (من غير هوفر)

   - صور كل قالب بتتحط في فولدر جوه فولدر images
   - اسم الفولدر = الاسم الإنجليزي للقالب (title.en) بحروف صغيرة
     ومسافات بتتحول لشرطة:  Midnight -> images/midnight
                            Blue Call -> images/blue-call
   - أسماء الصور: 1 ثم 2 ثم 3 ... (jpg أو jpeg أو png أو webp) من غير حد أقصى ثابت
     (الموقع بيكمل لحد أول رقم ناقص، فالأرقام لازم تكون ورا بعض، وحد أمان 40 صورة)
   - لو القالب مفيهوش فولدر صور، بيفضل بالشكل القديم
   - لو عايز فولدر باسم مختلف: ضيف في القالب imagesFolder: "images/اسم"
   ===================================================== */

const SLIDE_EXTS = ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG", "WEBP"];
const SLIDE_DELAY = 1500;
const SLIDE_MAX = 40;
const SLIDE_INTERVAL = 2000;

const slideStates = new Map();
let slidesObserver = null;

function slideFolder(item) {
  if (item.imagesFolder) return item.imagesFolder.replace(/\/+$/, "");

  const name = String((item.en && item.en.title) || item.id || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return "images/" + name;
}

function getSlideState(folder) {
  let state = slideStates.get(folder);
  if (state) return state;

  state = { urls: [] };

  const exts = SLIDE_EXTS.slice();

  const tryLoad = url => new Promise(resolve => {
    const probe = new Image();
    probe.onload = () => resolve(true);
    probe.onerror = () => resolve(false);
    probe.src = url;
  });

  let resolveFirst;
  state.first = new Promise(resolve => { resolveFirst = resolve; });

  let resolveDone;
  state.done = new Promise(resolve => { resolveDone = resolve; });

  (async () => {
    let stoppedAt = SLIDE_MAX + 1;

    for (let number = 1; number <= SLIDE_MAX; number++) {
      let found = false;

      for (let i = 0; i < exts.length; i++) {
        const url = `${folder}/${number}.${exts[i]}`;

        if (await tryLoad(url)) {
          state.urls.push(url);

          /* الامتداد اللي نجح بيتجرب الأول في الصور اللي بعدها */
          if (i > 0) exts.unshift(exts.splice(i, 1)[0]);

          found = true;
          break;
        }
      }

      if (number === 1) resolveFirst();

      if (!found) {
        stoppedAt = number;
        break;
      }
    }

    resolveFirst();
    resolveDone(stoppedAt);
  })();

  slideStates.set(folder, state);
  return state;
}

/* لو فتحت الموقع بالشكل ده: موقعك/?debug  هتلاقي على كل كارت كام صورة اتلقت */
function reportSlides(folder, state, stoppedAt) {
  document
    .querySelectorAll(`.template-preview[data-slides="${folder}"]`)
    .forEach(el => {
      let tag = el.querySelector(".slides-debug");

      if (!tag) {
        tag = document.createElement("div");
        tag.className = "slides-debug";
        tag.style.cssText =
          "position:absolute;z-index:9;left:8px;top:8px;max-width:calc(100% - 70px);" +
          "padding:4px 8px;border-radius:8px;background:rgba(0,0,0,.78);color:#fff;" +
          "font:11px/1.6 monospace;direction:ltr;text-align:left;pointer-events:none";
        el.appendChild(tag);
      }

      tag.textContent =
        `${folder}: found ${state.urls.length}` +
        (stoppedAt <= SLIDE_MAX ? ` | no file named ${stoppedAt}` : "");
    });
}

function initCardSlides() {
  if (slidesObserver) {
    slidesObserver.disconnect();
    slidesObserver = null;
  }

  const previews = grid.querySelectorAll(".template-preview[data-slides]");

  if (!previews.length || !("IntersectionObserver" in window)) return;

  if (/[?&]debug\b/.test(location.search)) {
    previews.forEach(el => {
      const folder = el.dataset.slides;
      const state = getSlideState(folder);
      state.done.then(stoppedAt => reportSlides(folder, state, stoppedAt));
    });
  }

  const stop = el => {
    clearInterval(el._slideTimer);
    el._slideTimer = null;
  };

  const end = el => {
    el._inView = false;
    clearTimeout(el._delayTimer);
    stop(el);
    el.classList.remove("slides-on");
  };

  const start = el => {
    el._inView = true;

    /* التحميل يبدأ فورًا، والظهور بعد تأخير ثانيتين */
    const state = getSlideState(el.dataset.slides);

    clearTimeout(el._delayTimer);

    el._delayTimer = setTimeout(() => {
      state.first.then(() => {
        /* العميل مشي من قدام الكارت أو مفيش صور: نسيب الشكل القديم */
        if (!el._inView || !state.urls.length) return;

        const layer = el.querySelector(".preview-slides");
        if (!layer) return;

        /* بنضيف أي صور اتلقت لحد دلوقتي (الصور الجديدة بتتضاف لوحدها) */
        const sync = () => {
          for (let i = layer.children.length; i < state.urls.length; i++) {
            const img = document.createElement("img");
            img.className = "slide";
            img.alt = "";
            img.decoding = "async";
            img.src = state.urls[i];
            layer.appendChild(img);
          }

          return [...layer.children];
        };

        let imgs = sync();
        let index = 0;

        imgs.forEach((img, i) => img.classList.toggle("active", i === 0));
        el.classList.add("slides-on");

        stop(el);

        el._slideTimer = setInterval(() => {
          if (!el.isConnected) {
            stop(el);
            return;
          }

          imgs = sync();
          if (imgs.length < 2) return;

          index = (index + 1) % imgs.length;
          imgs.forEach((img, i) => img.classList.toggle("active", i === index));
        }, SLIDE_INTERVAL);
      });
    }, SLIDE_DELAY);
  };

  slidesObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const el = entry.target;

      if (entry.intersectionRatio >= 0.99) {
        if (!el._inView) start(el);
      } else if (entry.intersectionRatio < 0.5) {
        if (el._inView) end(el);
      }
    });
  }, {
    threshold: [0, 0.5, 0.99]
  });

  previews.forEach(el => slidesObserver.observe(el));
}


/* =====================================================
   5) فلاتر المناسبات
   ===================================================== */

let currentFilter = "all";

function applyCurrentFilter() {
  if (!grid || !countLabel) return;

  const cards = grid.querySelectorAll(".template-card");

  cards.forEach(card => {
    const matches =
      currentFilter === "all" ||
      card.dataset.category === currentFilter;

    card.classList.toggle("hidden", !matches);
  });

  const visibleCount = [...cards].filter(card =>
    !card.classList.contains("hidden")
  ).length;

  countLabel.textContent = currentLanguage === "ar"
    ? `${String(visibleCount).padStart(2, "0")} / ${String(templates.length).padStart(2, "0")} تصميمات`
    : `${String(visibleCount).padStart(2, "0")} / ${String(templates.length).padStart(2, "0")} DESIGNS`;
}

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.toggle("active", btn === button);
    });

    applyCurrentFilter();
  });
});


/* =====================================================
   6) واتساب
   ===================================================== */

function waLink(message) {
  return (
    "https://wa.me/" +
    CONFIG.whatsappNumber +
    "?text=" +
    encodeURIComponent(message)
  );
}

function openWhatsApp(message) {
  if (!/^\d{10,15}$/.test(CONFIG.whatsappNumber)) {
    alert(
      currentLanguage === "ar"
        ? "لسه محتاج تضيف رقم واتساب الصحيح في إعدادات الموقع"
        : "Please add your correct WhatsApp number in the site settings first"
    );

    return;
  }

  window.open(waLink(message), "_blank", "noopener,noreferrer");
}

/* رسالة عامة (للزراير اللي مش مرتبطة بتصميم معين) */
function generalMessage() {
  return currentLanguage === "ar"
    ? "عايز اعمل اوردر"
    : "I want to order website";
}

/* رسالة الطلب التلقائية الخاصة بكل تصميم */
function buildOrderMessage(item) {
  const d = tx(item);
  const number = String(templates.indexOf(item) + 1).padStart(2, "0");
  const price = priceText(item);
  const hasUrl = isConfiguredUrl(item.url);

  if (currentLanguage === "en") {
    return [
      `I want to order ${d.title}`,
    ].filter(Boolean).join("\n");
  }

  return [
    `عايز اطلب ديزاين ${d.title}`,
  ].filter(Boolean).join("\n");
}

const mainWhatsApp = document.getElementById("mainWhatsApp");

if (mainWhatsApp) {
  mainWhatsApp.addEventListener("click", event => {
    event.preventDefault();
    openWhatsApp(generalMessage());
  });
}


/* =====================================================
   7) أيقونات وروابط السوشيال ميديا
   ===================================================== */

const socialIcons = {
  instagram: `
    <svg viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="1.8"
         stroke-linecap="round" stroke-linejoin="round"
         aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5"/>
      <circle cx="12" cy="12" r="4"/>
      <path d="M17.5 6.5h.01"/>
    </svg>
  `,

  tiktok: `
    <svg viewBox="0 0 24 24" fill="currentColor"
         aria-hidden="true">
      <path d="M19.6 7.1a6.2 6.2 0 0 1-3.9-1.4v8.1a6 6 0 1 1-6-6c.4 0 .8 0 1.2.1v3.3a2.8 2.8 0 1 0 1.7 2.6V2.5h3.1a6.2 6.2 0 0 0 3.9 4.6v3.1Z"/>
    </svg>
  `,

  facebook: `
    <svg viewBox="0 0 24 24" fill="currentColor"
         aria-hidden="true">
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8Z"/>
    </svg>
  `,

  youtube: `
    <svg viewBox="0 0 24 24" fill="currentColor"
         aria-hidden="true">
      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.5 15.5v-7l6 3.5Z"/>
    </svg>
  `
};

function renderSocialLinks() {
  const container = document.getElementById("socialLinks");
  if (!container) return;

  container.innerHTML = CONFIG.socialLinks.map(social => {
    const icon = socialIcons[social.icon] || "♡";
    const ready = isConfiguredUrl(social.url);

    return `
      <a
        class="social-link"
        href="${ready ? social.url : "#"}"
        ${ready ? 'target="_blank" rel="noopener noreferrer"' : ""}
        ${ready ? "" : `data-social="${social.name}"`}
        style="--social-color:${social.color || "#ffffff"}"
        aria-label="${social.name}"
      >
        <span style="color:var(--social-color)">${icon}</span>
        ${social.name}
      </a>
    `;
  }).join("");

  container.querySelectorAll("[data-social]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();

      alert(
        currentLanguage === "ar"
          ? "ضيف رابط حساب " + link.dataset.social + " في إعدادات الموقع الأول"
          : "Add your " + link.dataset.social + " account link in the site settings first"
      );
    });
  });
}


/* =====================================================
   8) ظهور العناصر عند السكرول
   ===================================================== */

let revealObserver;

function observeReveals(root = document) {
  const elements = root.querySelectorAll(
    ".reveal:not(.visible), .reveal-left:not(.visible), .reveal-right:not(.visible)"
  );

  if (!("IntersectionObserver" in window)) {
    elements.forEach(el => el.classList.add("visible"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          target.classList.add("visible");
          observer.unobserve(target);

          if (target.style.transitionDelay) {
            setTimeout(() => { target.style.transitionDelay = ""; }, 1100);
          }
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: "0px 0px -35px 0px"
    });
  }

  elements.forEach(el => revealObserver.observe(el));
}


/* =====================================================
   9) عدادات الإحصائيات
   ===================================================== */

if ("IntersectionObserver" in window) {
  const statObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const element = entry.target;
      const target = Number(element.dataset.count);
      const suffix = element.dataset.suffix || "";
      const duration = 1200;
      const startTime = performance.now();

      function updateCount(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);

        element.textContent =
          Math.round(target * eased) + suffix;

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        }
      }

      requestAnimationFrame(updateCount);
      observer.unobserve(element);
    });
  }, { threshold: 0.6 });

  document.querySelectorAll("[data-count]").forEach(el => {
    statObserver.observe(el);
  });
}


/* =====================================================
   10) حركة الماوس على الكمبيوتر فقط
   ===================================================== */

const glow = document.getElementById("cursorGlow");
const finePointer = window.matchMedia("(pointer: fine)").matches;

if (glow && finePointer) {
  window.addEventListener("pointermove", event => {
    glow.style.left = event.clientX + "px";
    glow.style.top = event.clientY + "px";
  }, { passive: true });
} else if (glow) {
  glow.style.display = "none";
}


/* =====================================================
   11) تشغيل الصفحة
   ===================================================== */

const statDesigns = document.getElementById("statDesigns");
const statOccasions = document.getElementById("statOccasions");

if (statDesigns) {
  statDesigns.dataset.count = templates.length;
  statDesigns.dataset.suffix = "";
}

if (statOccasions) {
  statOccasions.dataset.count = Object.keys(CATEGORIES).length;
  statOccasions.dataset.suffix = "";
}

renderTemplates();
renderSocialLinks();
observeReveals();


/* =====================================================
   12) إعدادات اللغة والمظهر
   ===================================================== */

(() => {
  const toggle = document.getElementById("settingsToggle");
  const panel = document.getElementById("settingsPanel");

  if (!toggle || !panel) {
    console.warn("Settings elements were not found.");
    return;
  }

  const settingsWrap = toggle.closest(".settings-wrap");

  let language = currentLanguage;
  let theme = localStorage.getItem("4u-theme") || "dark";

  if (!["dark", "light"].includes(theme)) {
    theme = "dark";
  }

  /*
    مهم:
    بنحفظ محتوى العناصر الصغيرة فقط.
    ممنوع نحفظ header أو main أو footer بالكامل،
    لأن استرجاع innerHTML ليهم بيحذف الأحداث المرتبطة بأزرارهم.
  */

  const originalHTML = new Map();
  const originalTextNodes = new Map();

  function remember(selector) {
    document.querySelectorAll(selector).forEach(el => {
      if (!originalHTML.has(el)) {
        originalHTML.set(el, el.innerHTML);
      }
    });
  }

  function rememberTextNodes() {
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT
    );

    while (walker.nextNode()) {
      const node = walker.currentNode;

      if (!originalTextNodes.has(node)) {
        originalTextNodes.set(node, node.nodeValue);
      }
    }
  }

  function restoreOriginalContent() {
    /*
      استرجاع النصوص الأصلية من غير استبدال عناصر الصفحة.
    */
    originalTextNodes.forEach((text, node) => {
      if (node.isConnected) {
        node.nodeValue = text;
      }
    });

    /*
      استرجاع محتوى العناصر الصغيرة التي نغيرها باستخدام
      textContent أو innerHTML أثناء الترجمة.
    */
    originalHTML.forEach((html, el) => {
      if (el.isConnected) {
        el.innerHTML = html;
      }
    });
  }

  function replaceExactText(root, dictionary) {
    if (!root) return;

    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT
    );

    const nodes = [];

    while (walker.nextNode()) {
      nodes.push(walker.currentNode);
    }

    nodes.forEach(node => {
      const original = node.nodeValue;
      const trimmed = original.trim();

      if (!trimmed || !dictionary[trimmed]) return;

      const start = original.search(/\S/);
      const end = original.length - original.trimEnd().length;

      node.nodeValue =
        original.slice(0, start) +
        dictionary[trimmed] +
        (end ? original.slice(original.length - end) : "");
    });
  }


  /* -----------------------------------------------------
     كروت التصميمات بتتترجم من بيانات templates نفسها
     ----------------------------------------------------- */

  function translateDynamicCards() {
    currentLanguage = language;
    renderTemplates();
  }


  /* -----------------------------------------------------
     النصوص الأساسية
     ----------------------------------------------------- */

  const replacements = {
    "الرئيسية": "Home",
    "التصميمات": "Designs",
    "مميزاتنا": "Features",
    "طريقة الطلب": "How to order",
    "خلينا نبدأ": "Let's start",
    "كل مناسبة تستاهل حاجة مختلفة": "Every occasion deserves something different",
    "مش مجرد هدية": "More than just a gift",
    "ذكرى بتعيش": "A memory that lasts",
    "شوف التصميمات": "Explore designs",
    "اعمل هديتك علي مزاجك": "Create your own gift",
    "تصميمات متاحة حاليًا": "Designs currently available",
    "أنواع مناسبات ممكنة": "Possible occasion types",
    "رابط تقدر تشاركه": "A link you can share",
    "اختار الهدية اللي": "Choose the gift that",
    "تناسبك": "suits you",
    "كل التصميمات": "All designs",
    "أعياد الميلاد": "Birthdays",
    "اعياد حب": "Love & memories",
    "الإنجازات": "Achievements",
    "مصالحه": "Reconciliation",
    "اعترافات": "Confessions",
    "لسه في تصميمات جاية": "More designs are coming",
    "التفاصيل الصغيرة هي اللي": "The little details make the",
    "بتفرق": "difference",
    "خصوصية كاملة": "Complete privacy",
    "تصميم مميز": "Unique design",
    "رسالتك وصوركم": "Your message and photos",
    "بدون إعلانات": "Ad-free",
    "رابط سهل المشاركة": "Easy-to-share link",
    "تخصيص حسب طلبك": "Customized for you",
    "تجربة تفاعلية": "Interactive experience",
    "من الفكرة لحد": "From an idea to the",
    "المفاجأة": "surprise",
    "اختار التصميم": "Choose a design",
    "ابعت التفاصيل": "Send the details",
    "استلم رابط هديتك": "Receive your gift link",
    "عندك مناسبة في بالك؟": "Have an occasion in mind?",
    "يلا نعملها هدية": "Let's make it a gift",
    "كلمنا على واتساب": "Contact us on WhatsApp",
    "شوف التصميمات تاني": "Browse designs again",
    "خليك قريب من 4U": "Stay connected with 4U",
    "تابعنا وشوف أحدث التصميمات والأفكار الجديدة": "Follow us for new designs and ideas",
    "ارجع لفوق ↑": "Back to top ↑",
    "مناسبة شخصية": "Personal occasion",
    "ذكرى خاصة": "Special anniversary",
    "ذكرى مناسبة": "Special anniversary",
    "إنجاز مهم": "Important achievement",
    "افتح المعاينة": "View preview",
    "اطلب التصميم": "Order design"
  };

  const featureTranslations = [
    [
      "خصوصية كاملة",
      "Complete privacy",
      "خصوصيتك أولويتنا؛ لا نحتفظ بالصور أو المعلومات الشخصية، ولا يمكن لأحد رؤيتها. يتم حذف موقعك وبياناته من منصتنا خلال 10 أيام من إصداره.",
      "Your privacy comes first. We don't retain photos or personal information, and no one else can view them. Your website and its data are deleted from our platform within 10 days of creation."
    ],
    [
      "تصميم مميز",
      "Unique design",
      "ألوان وحركات وتفاصيل بصرية مناسبة لجو المناسبة بدل شكل تقليدي مكرر.",
      "Colors, animations, and visual details tailored to the occasion instead of a generic design."
    ],
    [
      "رسالتك وصوركم",
      "Your message and photos",
      "خلي الموقع يحكي حكايتكم برسالة خاصة وصور ولحظات تختارها بنفسك.",
      "Tell your story with a personal message, photos, and moments you choose."
    ],
    [
      "بدون إعلانات",
      "Ad-free",
      "تجربة مريحة بدون إعلانات تزعج اللي بيتفرج علي الهدية",
      "Enjoy a clean experience with no ads or annoying pop-ups."
    ],
    [
      "رابط سهل المشاركة",
      "Easy-to-share link",
      "تقدر تبعت رابط الموقع للشخص اللي هتقدم له الهدية على واتساب أو غيره.",
      "Send the gift website link through WhatsApp or any other platform."
    ],
    [
      "تخصيص حسب طلبك",
      "Customized for you",
      "نتفق على التفاصيل والرسالة والألوان والصور المناسبة قبل تجهيز نسختك.",
      "We agree on the details, message, colors, and photos before creating your version."
    ],
    [
      "تجربة تفاعلية",
      "Interactive experience",
      "مفاجآت وحركات وانتقالات تخلي اكتشاف الهدية جزءًا من متعتها.",
      "Surprises and transitions that make discovering the gift part of the fun."
    ],
  ];

  const stepTranslations = [
    [
      "اختار التصميم",
      "Choose a design",
      "اتفرج على المعاينات واختار الشكل الأقرب للمناسبة اللي في بالك.",
      "Browse the previews and choose the design that fits your occasion."
    ],
    [
      "ابعت التفاصيل",
      "Send the details",
      "كلمنا على واتساب عشان نتفق على الاسم والرسالة والصور وأي تعديلات.",
      "Message us on WhatsApp to share the name, message, photos, and any changes."
    ],
    [
      "استلم رابط هديتك",
      "Receive your gift link",
      " بعد الاتفاق على التفاصيل والسعر , تستلم رابط موقعك في نص ساعه وتقدر تشاركه.",
      "Once we agree on the details, price, you will receive the link to your website within half an hour and can share it."
    ]
  ];

  const staticText = [
    [
      ".hero-description",
      "Imagine gifting someone you love a website made just for them, with your message, photos,songs you both love and meaningful details. An interactive experience that makes their moment truly special. That's what we create at 4U celebrations."
    ],
    [
      ".hero-note",
      "✦ Birthday · Anniversary · Graduation · Achievements & special occasions"
    ],
    [
      ".showcase-caption",
      "A little website. A lifetime memory."
    ],
    [
      ".floating-badge.first .badge-text strong",
      "Custom design"
    ],
    [
      ".floating-badge.first .badge-text span",
      "Every detail your way"
    ],
    [
      ".floating-badge.second .badge-text strong",
      "A special memory"
    ],
    [
      ".floating-badge.second .badge-text span",
      "Worth opening again and again"
    ],
    [
      ".add-note strong",
      "More designs are coming"
    ],
    [
      ".add-note div",
      "This collection is constantly growing. New designs for different occasions will be added here."
    ],
    [
      ".contact-banner p",
      "Can't find the right design? Have a different idea? Message us on WhatsApp and tell us about your occasion so we can find the best way to bring it to life."
    ],
    [
      ".social-title",
      "Stay connected with 4U"
    ],
    [
      ".social-description",
      "Follow us for the latest designs and new ideas"
    ],
    [
      ".footer-note",
      "Made with ♡ for your special moments"
    ]
  ];


  /* -----------------------------------------------------
     تطبيق اللغة
     ----------------------------------------------------- */

  function applyLanguage() {
    currentLanguage = language;

    /*
      أهم إصلاح:
      استرجاع النصوص الأصلية من غير إعادة بناء الهيدر
      أو المحتوى الرئيسي أو الفوتر.
    */
    restoreOriginalContent();

    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    const isEnglish = language === "en";

    if (isEnglish) {
      replaceExactText(document.querySelector("header"), replacements);
      replaceExactText(document.querySelector("main"), replacements);
      replaceExactText(document.querySelector("footer"), replacements);

      staticText.forEach(([selector, english]) => {
        const el = document.querySelector(selector);
        if (el) el.textContent = english;
      });

      document.querySelectorAll(".feature").forEach((el, i) => {
        const data = featureTranslations[i];
        if (!data) return;

        const heading = el.querySelector("h3");
        const paragraph = el.querySelector("p");

        if (heading) heading.textContent = data[1];
        if (paragraph) paragraph.textContent = data[3];
      });

      document.querySelectorAll(".step").forEach((el, i) => {
        const data = stepTranslations[i];
        if (!data) return;

        const heading = el.querySelector("h3");
        const paragraph = el.querySelector("p");

        if (heading) heading.textContent = data[1];
        if (paragraph) paragraph.textContent = data[3];
      });

      const heroTitle = document.querySelector(".hero h1");

      if (heroTitle) {
        heroTitle.innerHTML =
          'More than a gift<br><span class="gradient-text">A memory that lasts</span>';
      }

      const sectionTitles = [
        [
          ".section#templates .section-heading h2",
          'Choose a gift that <span class="gradient-text">feels like you</span>'
        ],
        [
          ".section#features .section-heading h2",
          'The little details make the <span class="gradient-text">difference</span>'
        ],
        [
          ".section#how .section-heading h2",
          'From idea to <span class="gradient-text">surprise</span>'
        ]
      ];

      sectionTitles.forEach(([selector, html]) => {
        const el = document.querySelector(selector);
        if (el) el.innerHTML = html;
      });

      const sectionDescriptions = [
        [
          ".section#templates .section-heading p",
          "Browse the designs and preview them right here without leaving the page. Every design shows its price. Found one you like? Order it in one tap on WhatsApp."
        ],
        [
          ".section#features .section-heading p",
          "We don't just provide a link. We create a digital experience tailored to the occasion and the person you're celebrating."
        ],
        [
          ".section#how .section-heading p",
          "Simple steps to create a special gift without complications."
        ]
      ];

      sectionDescriptions.forEach(([selector, text]) => {
        const el = document.querySelector(selector);
        if (el) el.textContent = text;
      });

      const contactTitle = document.querySelector(".contact-banner h2");

      if (contactTitle) {
        contactTitle.innerHTML =
          'Have an occasion in mind?<br><span class="gradient-text">Let’s make it a memory</span>';
      }

      const eyebrow = document.querySelector(".hero .eyebrow");

      if (eyebrow) {
        eyebrow.innerHTML =
          '<span class="eyebrow-dot"></span>Every occasion deserves something different';
      }

      const filters = {
        all: "All designs",
        birthday: "Birthdays",
        love: "Love & memories",
        achievement: "Achievements",
        Reconciliation:"Reconciliation",
        Confessions:"Love Confessions"
      };

      document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.textContent = filters[btn.dataset.filter] || btn.textContent;
      });

      const showcaseTitle = document.querySelector(".showcase-title");
      if (showcaseTitle) showcaseTitle.textContent = "Made for you";

      const showcaseCaption = document.querySelector(".showcase-caption");
      if (showcaseCaption) {
        showcaseCaption.textContent = "A little website. A lifetime memory.";
      }

    } else {
      const arabic = [
        [
          ".hero-description",
          "تخيل إنك تهدي شخص بتحبه موقع معمول مخصوص عشانه فيه رسالتك وصوركم وتفاصيلكم المميزة واغاني بتحبوها سوا كل ده في تجربة تفاعلية تخلي لحظته مختلفة فعلًا وده بالظبط اللي بنعمله في 4U celebrations"
        ],
        [
          ".hero-note",
          "✦ عيد ميلاد · ذكرى سنوية · تخرج · إنجازات ومناسبات خاصة"
        ],
        [
          ".section#templates .section-heading p",
          "شوف التصميمات المتاحة وجرّب المعاينة بنفسك من غير ما تسيب الصفحة، وكل تصميم مكتوب عليه سعره. عجبك واحد؟ اطلبه بضغطة على واتساب"
        ],
        [
          ".section#features .section-heading p",
          "مش بنقدم مجرد لينك، بنصمم تجربة رقمية متفصلة على المناسبة والشخص اللي هتفرحه"
        ],
        [
          ".section#how .section-heading p",
          "خطوات بسيطة عشان توصل لهدية مختلفة من غير تعقيد"
        ],
        [
          ".contact-banner p",
          "مش لاقي التصميم المناسب؟ عندك فكرة مختلفة؟ ابعتلنا على واتساب واحكيلنا عن المناسبة ونشوف أنسب طريقة ننفذ بيها فكرتك"
        ],
        [
          ".social-title",
          "خليك قريب من 4U"
        ],
        [
          ".social-description",
          "تابعنا وشوف أحدث التصميمات والأفكار الجديدة"
        ],
        [
          ".footer-note",
          "Made with ♡ for your special moments"
        ]
      ];

      arabic.forEach(([selector, text]) => {
        const el = document.querySelector(selector);
        if (el) el.textContent = text;
      });

      const heroTitle = document.querySelector(".hero h1");

      if (heroTitle) {
        heroTitle.innerHTML =
          'مش مجرد هدية<br>دي <span class="gradient-text">ذكرى بتعيش</span>';
      }

      const contactTitle = document.querySelector(".contact-banner h2");

      if (contactTitle) {
        contactTitle.innerHTML =
          'عندك مناسبة في بالك؟<br><span class="gradient-text">يلا نعملها هدية </span>';
      }

      const eyebrow = document.querySelector(".hero .eyebrow");

      if (eyebrow) {
        eyebrow.innerHTML =
          '<span class="eyebrow-dot"></span>كل مناسبة تستاهل حاجة مختلفة';
      }

      const filters = {
        all: "كل التصميمات",
        birthday: "أعياد الميلاد",
        love: "اعياد حب",
        achievement: "الإنجازات",
        Reconciliation:"مصالحه",
        Confessions:"اعترافات"
      };

      document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.textContent = filters[btn.dataset.filter] || btn.textContent;
      });

      document.querySelectorAll(".feature").forEach((el, i) => {
        const data = featureTranslations[i];
        if (!data) return;

        const heading = el.querySelector("h3");
        const paragraph = el.querySelector("p");

        if (heading) heading.textContent = data[0];
        if (paragraph) paragraph.textContent = data[2];
      });

      document.querySelectorAll(".step").forEach((el, i) => {
        const data = stepTranslations[i];
        if (!data) return;

        const heading = el.querySelector("h3");
        const paragraph = el.querySelector("p");

        if (heading) heading.textContent = data[0];
        if (paragraph) paragraph.textContent = data[2];
      });
    }


    /* -----------------------------------------------------
       عناصر الإعدادات
       ----------------------------------------------------- */

    const settingTitle = document.querySelector("[data-setting-title]");
    const languageLabel = document.querySelector("[data-language-label]");
    const themeLabel = document.querySelector("[data-theme-label]");
    const darkButton = document.querySelector('[data-theme="dark"]');
    const lightButton = document.querySelector('[data-theme="light"]');

    if (settingTitle) {
      settingTitle.textContent = isEnglish ? "Settings" : "الإعدادات";
    }

    if (languageLabel) {
      languageLabel.textContent = isEnglish ? "Website language" : "لغة الموقع";
    }

    if (themeLabel) {
      themeLabel.textContent = isEnglish ? "Appearance" : "مظهر الموقع";
    }
const darkLabel = document.querySelector("[data-theme-dark-label]");
const lightLabel = document.querySelector("[data-theme-light-label]");

if (darkLabel) {
  darkLabel.textContent = isEnglish ? "Dark" : "داكن";
}

if (lightLabel) {
  lightLabel.textContent = isEnglish ? "Light" : "فاتح";
}

    document.querySelectorAll("[data-language]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.language === language);
    });

    document.querySelectorAll(".nav a").forEach((link, i) => {
      const arabicNav = [
        "الرئيسية",
        "التصميمات",
        "مميزاتنا",
        "طريقة الطلب"
      ];

      const englishNav = [
        "Home",
        "Designs",
        "Features",
        "How to order"
      ];

      link.textContent = isEnglish
        ? (englishNav[i] || link.textContent)
        : (arabicNav[i] || link.textContent);
    });

    const headerCTA = document.querySelector(".header-cta");

    if (headerCTA) {
      headerCTA.innerHTML =
        (isEnglish ? "Let's start" : "خلينا نبدأ") +
        " <span>↙</span>";
    }

    const heroButtons = document.querySelectorAll(".hero-actions .btn");

    if (heroButtons[0]) {
      heroButtons[0].innerHTML =
        (isEnglish ? "Explore designs" : "شوف التصميمات") +
        " <span>↓</span>";
    }

    if (heroButtons[1]) {
      heroButtons[1].innerHTML =
        '<span>♡</span> ' +
        (isEnglish ? "Create your own gift" : "اعمل هديتك علي مزاجك");
    }

    const mainContactButton = document.querySelector("#mainWhatsApp");

    if (mainContactButton) {
      const label = mainContactButton.lastChild;

      if (label && label.nodeType === Node.TEXT_NODE) {
        label.nodeValue = isEnglish
          ? "\n            Contact us on WhatsApp\n          "
          : "\n            كلمنا على واتساب\n          ";
      }
    }

    const backTop = document.querySelector(".back-top");

    if (backTop) {
      backTop.textContent = isEnglish
        ? "Back to top ↑"
        : "ارجع لفوق ↑";
    }

    translateDynamicCards();

    const count = document.getElementById("templateCount");

    if (count) {
      applyCurrentFilter();
    }

    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute(
        "content",
        theme === "dark" ? "#100c1c" : "#faf7ff"
      );

    localStorage.setItem("4u-language", language);

    document.dispatchEvent(new CustomEvent("4u:languagechange"));
  }


  /* -----------------------------------------------------
     تطبيق المظهر
     ----------------------------------------------------- */

  function applyTheme() {
    document.body.classList.toggle(
      "light-mode",
      theme === "light"
    );

    document.querySelectorAll("[data-theme]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.theme === theme);
    });

    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute(
        "content",
        theme === "dark" ? "#100c1c" : "#faf7ff"
      );

    localStorage.setItem("4u-theme", theme);
  }


  /* -----------------------------------------------------
     حفظ المحتوى الأصلي مرة واحدة
     مهم: من غير header أو main أو footer
     ----------------------------------------------------- */

  [
    ".hero-description",
    ".hero-note",
    ".showcase-caption",
    ".floating-badge.first .badge-text strong",
    ".floating-badge.first .badge-text span",
    ".floating-badge.second .badge-text strong",
    ".floating-badge.second .badge-text span",
    ".add-note strong",
    ".add-note div",
    ".section-heading p",
    ".section-heading h2",
    ".contact-banner p",
    ".contact-banner h2",
    ".social-title",
    ".social-description",
    ".footer-note",
    ".hero h1",
    ".hero .eyebrow",
    ".feature h3",
    ".feature p",
    ".step h3",
    ".step p",
    ".nav a",
    ".header-cta",
    ".hero-actions .btn",
    "#mainWhatsApp",
    ".back-top",
    ".filter-btn",
    ".showcase-title",
    "[data-setting-title]",
    "[data-language-label]",
    "[data-theme-label]",
    '[data-theme="dark"]',
    '[data-theme="light"]'
  ].forEach(remember);

  rememberTextNodes();


  /* -----------------------------------------------------
     أحداث قائمة الإعدادات
     ----------------------------------------------------- */

  toggle.addEventListener("click", event => {
    event.preventDefault();
    event.stopPropagation();

    const isOpen = panel.classList.toggle("open");

    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  panel.addEventListener("click", event => {
    event.stopPropagation();
  });

  /*
    حدث واحد فقط لإغلاق القائمة عند الضغط خارجها.
  */
  document.addEventListener("click", event => {
    if (settingsWrap && settingsWrap.contains(event.target)) {
      return;
    }

    panel.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });

  document.querySelectorAll("[data-language]").forEach(btn => {
    btn.addEventListener("click", () => {
      language = btn.dataset.language;
      currentLanguage = language;

      applyLanguage();
    });
  });

  document.querySelectorAll("[data-theme]").forEach(btn => {
    btn.addEventListener("click", () => {
      theme = btn.dataset.theme;
      applyTheme();
    });
  });


  /* -----------------------------------------------------
     تشغيل الإعدادات عند فتح الصفحة
     ----------------------------------------------------- */

  applyTheme();
  applyLanguage();

})();



/* =====================================================
   13) مشترياتي - 4U celebrations
   ===================================================== */

(() => {
  "use strict";

  const API_URL =
    "https://dgnigcvomzhpdfzccbem.supabase.co/functions/v1/smooth-action";

  const LOCK_KEY = "4u-purchases-server-lock-until";
  const CLIENT_KEY = "4u-purchase-client-key";

  let activeTimer = null;
  let lockTimer = null;
  let serverLockUntil = 0;
  let lastResult = null;
  let currentRequest = false;

  const getLanguage = () =>
    document.documentElement.lang === "en" ? "en" : "ar";

  const isEnglish = () => getLanguage() === "en";

  const words = {
    ar: {
      nav: "مشترياتي",
      title: "مشترياتي",
      subtitle: "معاك كود الدخول اللي وصلك من 4U؟ اكتبه هنا عشان تشوف هديتك",
      label: "كود الدخول",
      placeholder: "اكتب كود الدخول هنا",
      submit: "عرض مشترياتي",
      loading: "بنتحقق من الكود...",
      invalid: "كود الدخول غير صحيح. راجع الكود وجرب تاني.",
      serverError: "حصلت مشكلة أثناء الاتصال. جرب كمان شوية.",
      networkError: "مش قادرين نتصل بالخدمة دلوقتي. اتأكد من الإنترنت وجرب تاني.",
      active: "هديتك جاهزة 🎁",
      design: "نوع التصميم",
      expires: "تاريخ انتهاء الصلاحية",
      remaining: "الوقت المتبقي",
      open: "افتح هديتك",
      expiredTitle: "انتهت صلاحية هديتك",
      expiredText: "انتهت مدة إتاحة الموقع. تقدر تجدد طلبك وتحصل على خصم 30% بصفتك من عملاء 4U السابقين.",
      renew: "جدد هديتك بخصم 30%",
      days: "يوم",
      hours: "ساعة",
      minutes: "دقيقة",
      seconds: "ثانية",
      lessThanMinute: "أقل من دقيقة",
      invalidResponse: "وصلتنا استجابة غير متوقعة. حاول تاني بعد شوية.",
      locked: "تم إيقاف المحاولات مؤقتًا بسبب إدخال كود خاطئ 3 مرات.",
      lockRemaining: "تقدر تحاول تاني بعد",
      lockExpired: "تقدر تجرب كود الدخول دلوقتي."
    },

    en: {
      nav: "My Purchases",
      title: "My Purchases",
      subtitle: "Enter the access code you received from 4U to view your gift.",
      label: "Access code",
      placeholder: "Enter your access code",
      submit: "View my purchase",
      loading: "Checking your code...",
      invalid: "This access code is incorrect. Check it and try again.",
      serverError: "Something went wrong. Please try again shortly.",
      networkError: "We couldn't connect to the service. Check your internet and try again.",
      active: "Your gift is ready 🎁",
      design: "Design",
      expires: "Expiration date",
      remaining: "Time remaining",
      open: "Open your gift",
      expiredTitle: "Your gift has expired",
      expiredText: "Your website is no longer available. As a returning 4U customer, you can renew your order with a 30% discount.",
      renew: "Renew with 30% off",
      days: "days",
      hours: "hours",
      minutes: "minutes",
      seconds: "seconds",
      lessThanMinute: "Less than a minute",
      invalidResponse: "We received an unexpected response. Please try again shortly.",
      locked: "Attempts have been temporarily blocked after 3 incorrect codes.",
      lockRemaining: "You can try again in",
      lockExpired: "You can try your access code now."
    }
  };

  const t = key => words[getLanguage()][key] || key;

  /* ---------- مفتاح العميل والقفل من السيرفر ---------- */

  function getClientKey() {
    let key = localStorage.getItem(CLIENT_KEY);

    if (key && /^[A-Za-z0-9-]{16,100}$/.test(key)) {
      return key;
    }

    if (
      typeof crypto !== "undefined" &&
      typeof crypto.randomUUID === "function"
    ) {
      key = crypto.randomUUID();
    } else {
      const randomPart = Array.from(
        { length: 4 },
        () => Math.random().toString(36).slice(2)
      ).join("");

      key = "4u-" + randomPart + "-" + Date.now().toString(36);
    }

    localStorage.setItem(CLIENT_KEY, key);
    return key;
  }

  function getLockUntil() {
    const value = Number(localStorage.getItem(LOCK_KEY) || 0);
    return Number.isFinite(value) ? value : 0;
  }

  function isLocked() {
    return serverLockUntil > Date.now();
  }

  function resetAttempts() {
    serverLockUntil = 0;
    localStorage.removeItem(LOCK_KEY);

    if (lockTimer !== null) {
      clearInterval(lockTimer);
      lockTimer = null;
    }

    input.disabled = false;
    submit.disabled = currentRequest;
  }

  function formatLockRemaining(milliseconds) {
    const totalSeconds = Math.max(
      0,
      Math.ceil(milliseconds / 1000)
    );

    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  }

  function updateLockUI() {
    const remaining = serverLockUntil - Date.now();

    if (remaining <= 0) {
      serverLockUntil = 0;
      localStorage.removeItem(LOCK_KEY);

      input.disabled = false;
      submit.disabled = currentRequest;
      submit.textContent = currentRequest ? t("loading") : t("submit");

      return false;
    }

    input.disabled = true;
    submit.disabled = true;
    submit.textContent = t("locked");

    setStatus(
      `${t("locked")} ${t("lockRemaining")} ${formatLockRemaining(remaining)}`,
      "error"
    );

    return true;
  }

  function startLock(lockedUntil) {
    const timestamp = new Date(lockedUntil).getTime();

    if (!Number.isFinite(timestamp) || timestamp <= Date.now()) {
      setStatus(t("locked"), "error");
      return;
    }

    serverLockUntil = timestamp;

    localStorage.setItem(LOCK_KEY, String(timestamp));

    updateLockUI();

    if (lockTimer !== null) {
      clearInterval(lockTimer);
    }

    lockTimer = setInterval(() => {
      const stillLocked = updateLockUI();

      if (!stillLocked) {
        clearInterval(lockTimer);
        lockTimer = null;
      }
    }, 1000);
  }

  function initializeLock() {
    const savedLock = getLockUntil();

    if (savedLock > Date.now()) {
      serverLockUntil = savedLock;

      updateLockUI();

      lockTimer = setInterval(() => {
        const stillLocked = updateLockUI();

        if (!stillLocked) {
          clearInterval(lockTimer);
          lockTimer = null;
        }
      }, 1000);
    } else {
      localStorage.removeItem(LOCK_KEY);
    }
  }

  /* ---------- إنشاء التنسيقات ---------- */

  const style = document.createElement("style");

  style.textContent = `
    #purchases {
      position: relative;
      padding: 100px 20px;
      scroll-margin-top: 90px;
    }

    #purchases .purchases-inner {
      width: min(100%, 760px);
      margin: 0 auto;
    }

    #purchases .purchases-heading {
      text-align: center;
      margin-bottom: 32px;
    }

    #purchases .purchases-heading h2 {
      margin: 0 0 14px;
      font-size: clamp(30px, 5vw, 44px);
      font-weight: 800;
      color: var(--text, #fff);
    }

    #purchases .purchases-heading p {
      max-width: 540px;
      margin: 0 auto;
      line-height: 1.9;
      color: var(--muted, #b9b0c9);
    }

    #purchases .purchases-card {
      padding: clamp(22px, 5vw, 38px);
      border: 1px solid rgba(210, 155, 255, .2);
      border-radius: 24px;
      background: rgba(255, 255, 255, .035);
      box-shadow: 0 20px 65px rgba(0, 0, 0, .14);
      backdrop-filter: blur(12px);
    }

    #purchases .purchases-label {
      display: block;
      margin-bottom: 10px;
      color: var(--text, #fff);
      font-size: 14px;
      font-weight: 700;
    }

    #purchases .purchases-input {
      width: 100%;
      min-height: 54px;
      padding: 14px 16px;
      border-radius: 13px;
      border: 1px solid rgba(210, 155, 255, .25);
      outline: none;
      background: rgba(0, 0, 0, .15);
      color: var(--text, #fff);
      font: inherit;
      direction: ltr;
      text-align: left;
      transition: border-color .2s, box-shadow .2s;
    }

    #purchases .purchases-input:focus {
      border-color: #d9a3ff;
      box-shadow: 0 0 0 3px rgba(217, 163, 255, .12);
    }

    #purchases .purchases-input::placeholder {
      color: #a49aaf;
    }

    #purchases .purchases-submit,
    #purchases .purchases-action {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      min-height: 52px;
      margin-top: 16px;
      padding: 13px 20px;
      border: 0;
      border-radius: 13px;
      background: linear-gradient(110deg, #d9a3ff, #f1b5d7);
      color: #24142e;
      font: inherit;
      font-weight: 800;
      text-align: center;
      text-decoration: none;
      cursor: pointer;
      transition: transform .2s, opacity .2s;
    }

    #purchases .purchases-submit:hover,
    #purchases .purchases-action:hover {
      transform: translateY(-2px);
    }

    #purchases .purchases-submit:disabled {
      cursor: not-allowed;
      opacity: .65;
      transform: none;
    }

    #purchases .purchases-status {
      margin-top: 18px;
      line-height: 1.8;
      font-size: 14px;
      overflow-wrap: anywhere;
    }

    #purchases .purchases-status:empty {
      display: none;
    }

    #purchases .purchases-status.error {
      color: #ff9caa;
    }

    #purchases .purchases-status.info {
      color: var(--muted, #d0c4dc);
    }

    #purchases .purchases-result {
      margin-top: 22px;
      padding: 22px;
      border-radius: 18px;
      border: 1px solid rgba(210, 155, 255, .22);
      background: rgba(180, 120, 220, .06);
    }

    #purchases .purchases-result h3 {
      margin: 0 0 18px;
      font-size: 22px;
      color: var(--text, #fff);
    }

    #purchases .purchases-detail {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin: 16px 0;
      line-height: 1.7;
    }

    #purchases .purchases-detail span {
      color: var(--muted, #b9b0c9);
      font-size: 13px;
    }

    #purchases .purchases-detail strong {
      color: var(--text, #fff);
      overflow-wrap: anywhere;
    }

    #purchases .purchases-expired {
      border-color: rgba(255, 180, 120, .25);
    }

    #purchases .purchases-expired p {
      line-height: 1.9;
      color: var(--muted, #d0c4dc);
    }

    #purchases .purchases-expired strong {
      color: #e9b7ff;
    }

    body.light-mode #purchases .purchases-heading h2,
    body.light-mode #purchases .purchases-label,
    body.light-mode #purchases .purchases-result h3,
    body.light-mode #purchases .purchases-detail strong {
      color: #291b39;
    }

    body.light-mode #purchases .purchases-heading p,
    body.light-mode #purchases .purchases-detail span,
    body.light-mode #purchases .purchases-expired p {
      color: #6f617d;
    }

    body.light-mode #purchases .purchases-card {
      background: rgba(255, 255, 255, .8);
      border-color: rgba(130, 80, 160, .16);
      box-shadow: 0 18px 55px rgba(75, 35, 100, .08);
    }

    body.light-mode #purchases .purchases-input {
      background: #fff;
      color: #291b39;
      border-color: rgba(130, 80, 160, .25);
    }

    body.light-mode #purchases .purchases-result {
      background: rgba(170, 120, 200, .06);
    }

    body.light-mode #purchases .purchases-status.info {
      color: #6f617d;
    }

    body.light-mode #purchases .purchases-expired strong {
      color: #8c43aa;
    }

    @media (max-width: 620px) {
      #purchases {
        padding: 72px 16px;
      }

      #purchases .purchases-card {
        border-radius: 19px;
      }

      #purchases .purchases-result {
        padding: 17px;
      }
    }
  `;

  document.head.appendChild(style);

  /* ---------- إضافة رابط مشترياتي للقائمة ---------- */

  const nav = document.querySelector(".nav");

  if (nav && !nav.querySelector("[data-purchases-link]")) {
    const navLink = document.createElement("a");

    navLink.href = "#purchases";
    navLink.dataset.purchasesLink = "true";
    navLink.textContent = t("nav");

    navLink.addEventListener("click", () => {
      const panel = document.getElementById("settingsPanel");
      const toggle = document.getElementById("settingsToggle");

      if (panel) panel.classList.remove("open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    });

    nav.appendChild(navLink);
  }

  /* ---------- إنشاء قسم مشترياتي ---------- */

  if (document.getElementById("purchases")) return;

  const section = document.createElement("section");

  section.id = "purchases";
  section.className = "section";

  section.innerHTML = `
    <div class="purchases-inner">
      <div class="purchases-heading">
        <h2 data-purchases-title></h2>
        <p data-purchases-subtitle></p>
      </div>

      <div class="purchases-card">
        <form id="purchasesForm" novalidate>
          <label class="purchases-label" for="purchasesCode"
                 data-purchases-label></label>

          <input
            id="purchasesCode"
            class="purchases-input"
            name="code"
            type="text"
            minlength="8"
            maxlength="100"
            autocomplete="off"
            autocapitalize="characters"
            spellcheck="false"
            required
            placeholder=""
            aria-describedby="purchasesStatus"
          >

          <button class="purchases-submit" id="purchasesSubmit"
                  type="submit"></button>
        </form>

        <div
          class="purchases-status"
          id="purchasesStatus"
          role="status"
          aria-live="polite"
        ></div>

        <div id="purchasesResult" aria-live="polite"></div>
      </div>
    </div>
  `;

  const main = document.querySelector("main");
  const contact = document.querySelector("#contact");
  const how = document.querySelector("#how");

  if (main) {
    if (contact && main.contains(contact)) {
      main.insertBefore(section, contact);
    } else if (how && main.contains(how)) {
      how.insertAdjacentElement("afterend", section);
    } else {
      main.appendChild(section);
    }
  } else {
    document.body.appendChild(section);
  }

  const form = document.getElementById("purchasesForm");
  const input = document.getElementById("purchasesCode");
  const submit = document.getElementById("purchasesSubmit");
  const statusBox = document.getElementById("purchasesStatus");
  const resultBox = document.getElementById("purchasesResult");

  /* ---------- أدوات عرض آمنة ---------- */

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;

    return element;
  }

  function addDetail(parent, label, value) {
    const detail = makeElement("div", "purchases-detail");
    detail.appendChild(makeElement("span", "", label));
    detail.appendChild(makeElement("strong", "", value));
    parent.appendChild(detail);
  }

  function setStatus(message, type = "info") {
    statusBox.textContent = message;
    statusBox.className = "purchases-status " + type;
  }

  function clearTimer() {
    if (activeTimer !== null) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
  }

  function formatDate(value) {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "—";
    }

    return new Intl.DateTimeFormat(
      isEnglish() ? "en" : "ar-EG",
      {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }
    ).format(date);
  }

  function formatRemaining(expiresAt) {
    const difference = new Date(expiresAt).getTime() - Date.now();

    if (!Number.isFinite(difference) || difference <= 0) {
      return null;
    }

    const totalSeconds = Math.floor(difference / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (days > 0) {
      return `${days} ${t("days")}، ${hours} ${t("hours")}`;
    }

    if (hours > 0) {
      return `${hours} ${t("hours")}، ${minutes} ${t("minutes")}`;
    }

    if (minutes > 0) {
      return `${minutes} ${t("minutes")}، ${seconds} ${t("seconds")}`;
    }

    if (seconds > 0) {
      return `${seconds} ${t("seconds")}`;
    }

    return t("lessThanMinute");
  }

  function showExpired(data) {
    clearTimer();
    resultBox.replaceChildren();

    const card = makeElement(
      "div",
      "purchases-result purchases-expired"
    );

    card.appendChild(makeElement("h3", "", t("expiredTitle")));

    if (data.template_name) {
      addDetail(card, t("design"), data.template_name);
    }

    card.appendChild(makeElement("p", "", t("expiredText")));

    const discount = makeElement("p");
    discount.appendChild(makeElement("strong", "", "30%"));
    card.appendChild(discount);

    const renewButton = makeElement(
      "button",
      "purchases-action",
      t("renew")
    );

    renewButton.type = "button";

    renewButton.addEventListener("click", () => {
      const message = isEnglish()
        ? "Hello 4U celebrations, I'm a returning customer and would like to renew my expired gift website with the 30% returning-customer discount."
        : "أهلًا 4U celebrations، أنا عميل سابق وموقعي انتهت صلاحيته وعايز أجدد طلبي بخصم الـ30% المخصص للعملاء السابقين.";

      if (typeof openWhatsApp === "function") {
        openWhatsApp(message);
      } else if (typeof CONFIG !== "undefined" && CONFIG.whatsappNumber) {
        window.open(
          "https://wa.me/" + CONFIG.whatsappNumber +
          "?text=" + encodeURIComponent(message),
          "_blank",
          "noopener,noreferrer"
        );
      }
    });

    card.appendChild(renewButton);
    resultBox.appendChild(card);
  }

  function showActive(data) {
    clearTimer();
    resultBox.replaceChildren();

    const card = makeElement("div", "purchases-result");
    card.appendChild(makeElement("h3", "", t("active")));

    addDetail(card, t("design"), data.template_name || "4U celebrations");
    addDetail(card, t("expires"), formatDate(data.expires_at));

    const remaining = makeElement("div", "purchases-detail");
    remaining.appendChild(makeElement("span", "", t("remaining")));

    const remainingValue = makeElement("strong", "");
    remaining.appendChild(remainingValue);
    card.appendChild(remaining);

    let giftLink = null;

    try {
      const parsed = new URL(data.page_url);

      if (parsed.protocol === "https:") {
        giftLink = makeElement("a", "purchases-action", t("open"));
        giftLink.href = parsed.href;
        giftLink.target = "_blank";
        giftLink.rel = "noopener noreferrer";
      }
    } catch {
      giftLink = null;
    }

    if (giftLink) {
      card.appendChild(giftLink);
    } else {
      setStatus(t("invalidResponse"), "error");
    }

    resultBox.appendChild(card);

    function updateRemaining() {
      const value = formatRemaining(data.expires_at);

      if (value === null) {
        clearTimer();
        showExpired({ template_name: data.template_name });
        return;
      }

      remainingValue.textContent = value;
    }

    updateRemaining();

    if (activeTimer === null) {
      activeTimer = setInterval(updateRemaining, 1000);
    }
  }

  function renderResult(data) {
    if (!data || typeof data !== "object") {
      setStatus(t("invalidResponse"), "error");
      return;
    }

    if (data.status === "active") {
      showActive(data);
      return;
    }

    if (data.status === "expired") {
      showExpired(data);
      return;
    }

    setStatus(t("invalidResponse"), "error");
  }

  /* ---------- إرسال كود الدخول إلى Supabase ---------- */

  form.addEventListener("submit", async event => {
    event.preventDefault();

    if (currentRequest) return;

    if (isLocked()) {
      updateLockUI();
      return;
    }

    const code = input.value.trim();

    resultBox.replaceChildren();
    clearTimer();
    lastResult = null;

    currentRequest = true;
    submit.disabled = true;
    submit.textContent = t("loading");
    setStatus(t("loading"), "info");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          code,
          client_key: getClientKey()
        })
      });

      let data;

      try {
        data = await response.json();
      } catch {
        throw new Error("invalid_response");
      }

      /* السيرفر هو المسؤول عن القفل وعدّ المحاولات */
      if (response.status === 429 && data?.error === "locked") {
        startLock(data.locked_until);
        return;
      }

      if (
        (response.status === 400 || response.status === 404) &&
        data?.error === "invalid_code"
      ) {
        setStatus(t("invalid"), "error");
        return;
      }

      if (!response.ok) {
        throw new Error("server_error");
      }

      if (data && (data.status === "active" || data.status === "expired")) {
        resetAttempts();
        lastResult = data;
        statusBox.textContent = "";
        renderResult(data);
      } else {
        setStatus(t("invalidResponse"), "error");
      }

    } catch (error) {
      console.error("4U purchases lookup failed:", error);

      if (error && error.message === "invalid_response") {
        setStatus(t("invalidResponse"), "error");
      } else if (error instanceof TypeError) {
        setStatus(t("networkError"), "error");
      } else {
        setStatus(t("serverError"), "error");
      }

    } finally {
      currentRequest = false;

      if (isLocked()) {
        updateLockUI();
      } else {
        submit.disabled = false;
        input.disabled = false;
        submit.textContent = t("submit");
      }
    }
  });

  /* ---------- دعم تغيير اللغة ---------- */

  function updatePurchasesLanguage() {
    const title = section.querySelector("[data-purchases-title]");
    const subtitle = section.querySelector("[data-purchases-subtitle]");
    const label = section.querySelector("[data-purchases-label]");

    if (title) title.textContent = t("title");
    if (subtitle) subtitle.textContent = t("subtitle");
    if (label) label.textContent = t("label");

    input.placeholder = t("placeholder");

    const navLink = document.querySelector("[data-purchases-link]");

    if (navLink) {
      navLink.textContent = t("nav");
    }

    if (isLocked()) {
      updateLockUI();
    } else {
      submit.textContent = currentRequest ? t("loading") : t("submit");
    }

    if (lastResult) {
      statusBox.textContent = "";
      renderResult(lastResult);
    } else if (!isLocked() && statusBox.textContent) {
      const currentMessage = statusBox.textContent;

      if (
        currentMessage === words.ar.invalid ||
        currentMessage === words.en.invalid
      ) {
        setStatus(t("invalid"), "error");
      } else if (
        currentMessage === words.ar.networkError ||
        currentMessage === words.en.networkError
      ) {
        setStatus(t("networkError"), "error");
      } else if (
        currentMessage === words.ar.serverError ||
        currentMessage === words.en.serverError
      ) {
        setStatus(t("serverError"), "error");
      } else if (
        currentMessage === words.ar.loading ||
        currentMessage === words.en.loading
      ) {
        setStatus(t("loading"), "info");
      }
    }
  }

  document.querySelectorAll("[data-language]").forEach(button => {
    button.addEventListener("click", updatePurchasesLanguage);
  });

  updatePurchasesLanguage();
  initializeLock();

})();



/* =====================================================
   14) معاينة التصميمات جوه الموقع + زر الواتساب العائم
   ===================================================== */

(() => {
  "use strict";

  const gridEl = document.getElementById("templatesGrid");
  if (!gridEl) return;

  const UI = {
    ar: {
      float: "كلمنا على واتساب",
      price: "السعر",
      ask: "اسأل عن السعر",
      order: "اطلب التصميم ده على واتساب",
      close: "إغلاق المعاينة",
      newTab: "افتح في صفحة جديدة",
      prev: "التصميم السابق",
      next: "التصميم التالي",
      device: "تبديل حجم المعاينة (موبايل / كامل)",
      loading: "جاري تحميل المعاينة...",
      slow: "لو المعاينة اتأخرت أو مظهرتش، افتحها في صفحة جديدة بالزرار اللي فوق.",
      dialog: "معاينة التصميم"
    },
    en: {
      float: "Chat on WhatsApp",
      price: "Price",
      ask: "Ask for price",
      order: "Order this design on WhatsApp",
      close: "Close preview",
      newTab: "Open in a new tab",
      prev: "Previous design",
      next: "Next design",
      device: "Toggle preview size (phone / full)",
      loading: "Loading preview...",
      slow: "If the preview is slow or doesn't show, open it in a new tab with the button above.",
      dialog: "Design preview"
    }
  };

  const ui = key => UI[currentLanguage === "en" ? "en" : "ar"][key];

  const svg = (paths, extra = "") => `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>
      ${paths}
    </svg>
  `;

  const icons = {
    close: svg('<path d="M18 6 6 18M6 6l12 12"/>'),
    prev: svg('<path d="m15 18-6-6 6-6"/>'),
    next: svg('<path d="m9 18 6-6-6-6"/>'),
    newTab: svg('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
    device: svg('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>')
  };

  /* ---------- زر الواتساب العائم ---------- */

  const floatBtn = document.createElement("a");
  floatBtn.className = "wa-float";
  floatBtn.target = "_blank";
  floatBtn.rel = "noopener noreferrer";
  floatBtn.innerHTML = `${waIcon}<span></span>`;
  document.body.appendChild(floatBtn);

  const floatLabel = floatBtn.querySelector("span");

  let scrollTicking = false;

  function updateFloatVisibility() {
    if (scrollTicking) return;
    scrollTicking = true;

    requestAnimationFrame(() => {
      floatBtn.classList.toggle("show", window.scrollY > 320);
      scrollTicking = false;
    });
  }

  window.addEventListener("scroll", updateFloatVisibility, { passive: true });
  updateFloatVisibility();

  /* ---------- نافذة المعاينة ---------- */

  const modal = document.createElement("div");
  modal.className = "pm";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-hidden", "true");

  modal.innerHTML = `
    <div class="pm-backdrop" data-pm-close></div>

    <div class="pm-sheet">

      <div class="pm-top">
        <button type="button" class="pm-icon-btn pm-close" data-pm-close>${icons.close}</button>

        <div class="pm-info">
          <strong class="pm-title"></strong>
          <span class="pm-sub"></span>
        </div>

        <button type="button" class="pm-icon-btn pm-device" aria-pressed="true">${icons.device}</button>
        <button type="button" class="pm-icon-btn pm-prev">${icons.prev}</button>
        <button type="button" class="pm-icon-btn pm-next">${icons.next}</button>
        <a class="pm-icon-btn pm-newtab" target="_blank" rel="noopener noreferrer">${icons.newTab}</a>
      </div>

      <div class="pm-stage phone">
        <div class="pm-loader">
          <span class="pm-spinner"></span>
          <p class="pm-loader-text"></p>
        </div>

      </div>

      <div class="pm-bottom">
        <div class="pm-price">
          <small></small>
          <strong></strong>
        </div>

        <a class="pm-order" target="_blank" rel="noopener noreferrer">
          ${waIcon}
          <span></span>
        </a>
      </div>

    </div>
  `;

  document.body.appendChild(modal);

  const $ = selector => modal.querySelector(selector);

  const els = {
    title: $(".pm-title"),
    sub: $(".pm-sub"),
    close: $(".pm-close"),
    device: $(".pm-device"),
    prev: $(".pm-prev"),
    next: $(".pm-next"),
    newTab: $(".pm-newtab"),
    stage: $(".pm-stage"),
    loader: $(".pm-loader"),
    loaderText: $(".pm-loader-text"),
    priceLabel: $(".pm-price small"),
    priceValue: $(".pm-price strong"),
    order: $(".pm-order"),
    orderLabel: $(".pm-order span")
  };

  let frame = null;
  let currentId = null;
  let lastTrigger = null;
  let pushedByUs = false;
  let slowTimer = null;

  const findItem = id => templates.find(item => item.id === id);

  function visibleIds() {
    return [...gridEl.querySelectorAll(".template-card:not(.hidden)")]
      .map(card => card.dataset.id)
      .filter(id => {
        const item = findItem(id);
        return item && isConfiguredUrl(item.url);
      });
  }

  function unmountFrame() {
    if (frame) {
      frame.remove();
      frame = null;
    }
  }

  function mountFrame(item) {
    unmountFrame();

    frame = document.createElement("iframe");
    frame.className = "pm-frame";
    frame.title = tx(item).title;
    frame.setAttribute(
      "allow",
      "autoplay; fullscreen; clipboard-write; encrypted-media; picture-in-picture"
    );
    frame.setAttribute("allowfullscreen", "");
    frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");

    frame.addEventListener("load", () => {
      clearTimeout(slowTimer);
      slowTimer = null;
      els.loader.classList.add("hidden");
    });

    frame.src = item.url;
    els.stage.insertBefore(frame, els.loader);
  }

  function fillModal(item) {
    const d = tx(item);
    const price = priceText(item);

    els.title.textContent = d.title;

    if (item.note) {
      els.sub.textContent = item.note[currentLanguage] || item.note.ar;
      els.sub.classList.add("is-note");
    } else {
      els.sub.textContent = categoryLabel(item);
      els.sub.classList.remove("is-note");
    }

    els.priceValue.textContent = price || ui("ask");
    els.priceValue.classList.toggle("ask", !price);

    els.order.href = waLink(buildOrderMessage(item));
    els.newTab.href = item.url;

    const many = visibleIds().length > 1;
    els.prev.disabled = !many;
    els.next.disabled = !many;
  }

  function applyUIText() {
    floatLabel.textContent = ui("float");
    floatBtn.href = waLink(generalMessage());
    floatBtn.setAttribute("aria-label", ui("float"));

    modal.setAttribute("aria-label", ui("dialog"));

    [
      [els.close, "close"],
      [els.newTab, "newTab"],
      [els.prev, "prev"],
      [els.next, "next"],
      [els.device, "device"]
    ].forEach(([element, key]) => {
      element.setAttribute("aria-label", ui(key));
      element.title = ui(key);
    });

    els.priceLabel.textContent = ui("price");
    els.orderLabel.textContent = ui("order");

    if (!slowTimer) {
      els.loaderText.textContent = ui("loading");
    }

    if (currentId) {
      const item = findItem(currentId);
      if (item) fillModal(item);
    }
  }

  function openPreview(id, options = {}) {
    const item = findItem(id);
    if (!item || !isConfiguredUrl(item.url)) return;

    const wasOpen = modal.classList.contains("open");

    currentId = id;
    fillModal(item);

    /* تحميل الديزاين */
    els.loader.classList.remove("hidden");
    els.loaderText.textContent = ui("loading");

    clearTimeout(slowTimer);
    slowTimer = setTimeout(() => {
      els.loaderText.textContent = ui("slow");
    }, 10000);

    mountFrame(item);

    if (!wasOpen) {
      lastTrigger = options.trigger || document.activeElement;

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("pm-lock");

      els.close.focus({ preventScroll: true });
    }

    /* لينك المعاينة + زرار الرجوع في الموبايل */
    if (!options.fromHistory) {
      const hash = "#design-" + id;

      if (!wasOpen) {
        history.pushState({ fourUPreview: true }, "", hash);
        pushedByUs = true;
      } else {
        history.replaceState({ fourUPreview: true }, "", hash);
      }
    }
  }

  function closePreview(options = {}) {
    if (!modal.classList.contains("open")) {
      pushedByUs = false;
      return;
    }

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("pm-lock");

    clearTimeout(slowTimer);
    slowTimer = null;

    /* إيقاف الصوت والتحميل */
    unmountFrame();

    currentId = null;

    if (!options.fromHistory) {
      if (pushedByUs) {
        pushedByUs = false;
        history.back();
      } else if (/^#design-/.test(location.hash)) {
        history.replaceState(null, "", location.pathname + location.search);
      }
    } else {
      pushedByUs = false;
    }

    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus({ preventScroll: true });
    }
  }

  function step(direction) {
    const ids = visibleIds();
    if (ids.length < 2) return;

    let index = ids.indexOf(currentId);
    if (index === -1) index = 0;

    index = (index + direction + ids.length) % ids.length;
    openPreview(ids[index]);
  }

  /* ---------- الأحداث ---------- */

  gridEl.addEventListener("click", event => {
    const trigger = event.target.closest("[data-preview]");
    if (!trigger) return;

    event.preventDefault();
    openPreview(trigger.dataset.preview, { trigger });
  });

  gridEl.addEventListener("keydown", event => {
    const target = event.target;

    if (
      (event.key === "Enter" || event.key === " ") &&
      target.matches('[data-preview][role="button"]')
    ) {
      event.preventDefault();
      target.click();
    }
  });

  modal.addEventListener("click", event => {
    if (event.target.closest("[data-pm-close]")) {
      closePreview();
    }
  });

  els.prev.addEventListener("click", () => step(-1));
  els.next.addEventListener("click", () => step(1));

  els.device.addEventListener("click", () => {
    const isPhone = els.stage.classList.toggle("phone");
    els.device.setAttribute("aria-pressed", String(isPhone));
  });

  document.addEventListener("keydown", event => {
    if (!modal.classList.contains("open")) return;

    if (event.key === "Escape") {
      closePreview();
    } else if (event.key === "ArrowLeft") {
      step(document.documentElement.dir === "rtl" ? 1 : -1);
    } else if (event.key === "ArrowRight") {
      step(document.documentElement.dir === "rtl" ? -1 : 1);
    }
  });

  function idFromHash() {
    const match = location.hash.match(/^#design-(.+)$/);
    if (!match) return null;

    try {
      return decodeURIComponent(match[1]);
    } catch {
      return null;
    }
  }

  window.addEventListener("popstate", () => {
    const id = idFromHash();

    if (id && findItem(id)) {
      openPreview(id, { fromHistory: true });
    } else {
      closePreview({ fromHistory: true });
    }
  });

  document.addEventListener("4u:languagechange", applyUIText);

  /* ---------- تشغيل ---------- */

  applyUIText();

  /* لو العميل فتح لينك تصميم معين: https://موقعك/#design-اسم-التصميم */
  const initialId = idFromHash();

  if (initialId && findItem(initialId)) {
    openPreview(initialId, { fromHistory: true });
  }
})();
