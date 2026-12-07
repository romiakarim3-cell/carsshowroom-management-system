// بيانات السيارات
const cars = [
  {
    id: "c1",
    brand: "Mercedes-Benz",
    model: "E-Class",
    year: 2024,
    category: "Sedan",
    trim: "E200 Avantgarde",
    price: 2850000,
    color: "أسود",
    engine: "2.0L Turbo",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "c2",
    brand: "BMW",
    model: "5 Series",
    year: 2024,
    category: "Sedan",
    trim: "530i M Sport",
    price: 3100000,
    color: "رمادي",
    engine: "2.0L TwinPower",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "c3",
    brand: "Toyota",
    model: "Land Cruiser",
    year: 2024,
    category: "4x4",
    trim: "VX-R",
    price: 5200000,
    color: "أبيض",
    engine: "3.5L V6",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "c4",
    brand: "Range Rover",
    model: "Sport",
    year: 2024,
    category: "SUV",
    trim: "Dynamic SE",
    price: 6500000,
    color: "أسود",
    engine: "3.0L",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "c5",
    brand: "Ford",
    model: "Mustang",
    year: 2023,
    category: "Coupe",
    trim: "GT Premium",
    price: 3900000,
    color: "أحمر",
    engine: "5.0L V8",
    image: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "c6",
    brand: "Porsche",
    model: "911 Carrera",
    year: 2024,
    category: "Convertible",
    trim: "Carrera Cabriolet",
    price: 7900000,
    color: "فضي",
    engine: "3.0L Flat-six",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85"
  }
];

// تنسيق الأسعار
const money = (value) =>
  new Intl.NumberFormat("ar-EG").format(value) + " جنيه";

// ترجمة أنواع السيارات
const categoryArabic = (category) => ({
  Sedan: "سيدان",
  "4x4": "دفع رباعي",
  SUV: "SUV",
  Convertible: "مكشوفة",
  Coupe: "كوبيه"
}[category] || category);

// تعريف الأقسام داخل الصفحة الواحدة
const views = {
  home: {
    el: document.getElementById("view-home"),
    title: "Elite Motors | معرض النخبة للسيارات",
    navKey: "home"
  },
  cars: {
    el: document.getElementById("view-cars"),
    title: "السيارات | Elite Motors",
    navKey: "cars"
  },
  details: {
    el: document.getElementById("view-details"),
    title: "تفاصيل السيارة | Elite Motors",
    navKey: "cars"
  },
  reservation: {
    el: document.getElementById("view-reservation"),
    title: "حجز سيارة | Elite Motors",
    navKey: "cars"
  },
  success: {
    el: document.getElementById("view-success"),
    title: "تم استلام الطلب | Elite Motors",
    navKey: "cars"
  }
};

let activeCategory = "All";
let selectedCarId = null;

// إغلاق قائمة الموبايل بعد التنقل
function closeMobileMenu() {
  const nav = document.querySelector(".main-nav");
  if (nav) nav.classList.remove("open");
}

// تحديث الرابط النشط في الهيدر
function updateActiveNav(navKey) {
  document.querySelectorAll(".main-nav a").forEach((link) => {
    const isMatch = link.dataset.nav === navKey;
    link.classList.toggle("active", Boolean(isMatch));
  });
}

// التبديل بين الأقسام داخل نفس الملف
function navigateTo(routeName, options = {}) {
  const target = views[routeName] || views.home;

  Object.values(views).forEach((view) => {
    if (view.el) view.el.classList.remove("active-view");
  });

  if (target.el) target.el.classList.add("active-view");
  document.title = target.title;
  updateActiveNav(target.navKey);
  closeMobileMenu();

  if (routeName === "cars") {
    if (options.category) {
      activeCategory = options.category;
    }
    renderCatalog();
  }

  if (routeName === "details" && options.carId) {
    selectedCarId = options.carId;
    renderDetails(options.carId);
  }

  if (routeName === "reservation" && options.carId) {
    selectedCarId = options.carId;
    renderReservation(options.carId);
  }

  if (routeName === "success") {
    renderSuccess();
  }

  if (options.scrollTo) {
    requestAnimationFrame(() => {
      const section = document.querySelector(options.scrollTo);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    });
    return;
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// إنشاء كارت السيارة
function carCard(car) {
  return `
    <article class="car-card">
      <img
        src="${car.image}"
        alt="${car.brand} ${car.model}"
        loading="lazy"
      >

      <div class="car-info">
        <div class="car-topline">
          <span class="car-category">${categoryArabic(car.category)}</span>
          <span class="car-category">${car.year}</span>
        </div>

        <h3>${car.brand} ${car.model}</h3>

        <div class="car-price">${money(car.price)}</div>

        <div class="car-meta">
          <span>الفئة: ${car.trim}</span>
          <span>${car.color}</span>
        </div>

        <div class="card-actions">
          <button
            type="button"
            class="btn btn-gold"
            data-action="details"
            data-id="${car.id}"
          >
            التفاصيل
          </button>

          <button
            type="button"
            class="btn btn-small-outline"
            data-action="reserve"
            data-id="${car.id}"
          >
            احجز الآن
          </button>
        </div>
      </div>
    </article>
  `;
}

// القائمة المتحركة للموبايل
function setupMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("open");
    });
  }
}

// عرض السيارات المميزة في الصفحة الرئيسية
function setupHome() {
  const target = document.getElementById("featured-cars");
  if (target) {
    target.innerHTML = cars.slice(0, 3).map(carCard).join("");
  }
}

// رسم الكتالوج مع الفلترة والبحث
function renderCatalog() {
  const target = document.getElementById("all-cars");
  if (!target) return;

  const filters = [...document.querySelectorAll(".filter-btn")];
  const search = document.getElementById("car-search");
  const empty = document.getElementById("empty-state");
  const term = (search?.value || "").trim().toLowerCase();

  const filtered = cars.filter((car) =>
    (activeCategory === "All" || car.category === activeCategory) &&
    `${car.brand} ${car.model} ${car.trim} ${car.category}`
      .toLowerCase()
      .includes(term)
  );

  target.innerHTML = filtered.map(carCard).join("");

  if (empty) {
    empty.classList.toggle("hidden", filtered.length !== 0);
  }

  filters.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === activeCategory);
  });
}

// إعداد فلاتر وبحث صفحة السيارات
function setupCatalog() {
  const filters = [...document.querySelectorAll(".filter-btn")];
  const search = document.getElementById("car-search");

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category || "All";
      renderCatalog();
    });
  });

  if (search) {
    search.addEventListener("input", renderCatalog);
  }

  renderCatalog();
}

// عرض تفاصيل السيارة المختارة
function renderDetails(id) {
  const target = document.getElementById("car-details");
  if (!target) return;

  const car = cars.find((item) => item.id === id);

  if (!car) {
    target.innerHTML = `
      <p>
        لم يتم العثور على السيارة المطلوبة.
        <button type="button" class="text-link link-btn" data-route="cars">
          ارجع إلى السيارات
        </button>
      </p>
    `;
    return;
  }

  target.innerHTML = `
    <img
      class="details-image"
      src="${car.image}"
      alt="${car.brand} ${car.model}"
    >

    <div class="details-copy">
      <p class="eyebrow">
        ${categoryArabic(car.category)} · ${car.year}
      </p>

      <h1>${car.brand} ${car.model}</h1>

      <p>
        اكتشف تفاصيل السيارة ومواصفاتها،
        ثم أرسل طلب الحجز من خلال النموذج.
      </p>

      <div class="details-price">${money(car.price)}</div>

      <div class="spec-list">
        <div class="spec-item">
          <small>الفئة</small>
          <strong>${car.trim}</strong>
        </div>

        <div class="spec-item">
          <small>سنة الصنع</small>
          <strong>${car.year}</strong>
        </div>

        <div class="spec-item">
          <small>المحرك</small>
          <strong>${car.engine}</strong>
        </div>

        <div class="spec-item">
          <small>اللون المعروض</small>
          <strong>${car.color}</strong>
        </div>
      </div>

      <button
        type="button"
        class="btn btn-gold"
        data-action="reserve"
        data-id="${car.id}"
      >
        احجز السيارة
      </button>
    </div>
  `;
}

// تجهيز بيانات السيارة في نموذج الحجز
function renderReservation(id) {
  const form = document.getElementById("reservation-form");
  if (!form) return;

  const car = cars.find((item) => item.id === id);
  const box = document.getElementById("selected-car-box");
  const vehicleId = document.getElementById("vehicle-id");
  const message = document.getElementById("form-message");
  const submitBtn = form.querySelector(".submit-btn");

  if (message) message.textContent = "";

  if (!car) {
    if (box) {
      box.innerHTML = `
        <p>
          اختار سيارة أولاً من
          <button type="button" class="text-link link-btn" data-route="cars">
            قائمة السيارات
          </button>.
        </p>
      `;
    }
    if (submitBtn) submitBtn.disabled = true;
    return;
  }

  if (submitBtn) submitBtn.disabled = false;
  if (vehicleId) vehicleId.value = car.id;

  if (box) {
    box.innerHTML = `
      <img
        src="${car.image}"
        alt="${car.brand} ${car.model}"
      >
      <div>
        <h3>${car.brand} ${car.model}</h3>
        <p>${money(car.price)} · ${car.trim}</p>
      </div>
    `;
  }
}

// إرسال نموذج الحجز وحفظه محلياً
function setupReservation() {
  const form = document.getElementById("reservation-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const message = document.getElementById("form-message");
    if (message) message.textContent = "";

    if (!form.reportValidity()) return;

    const car = cars.find((item) => item.id === selectedCarId);
    if (!car) {
      if (message) {
        message.textContent = "من فضلك اختر سيارة أولاً قبل إرسال الطلب.";
      }
      return;
    }

    const phone = document.getElementById("customer-phone").value.trim();
    if (!/^01[0-2,5][0-9]{8}$/.test(phone)) {
      if (message) {
        message.textContent = "من فضلك أدخل رقم هاتف مصري صحيح مكوّن من 11 رقمًا.";
      }
      return;
    }

    const deposit = Number(document.getElementById("deposit").value);
    if (deposit < 0 || !Number.isFinite(deposit)) {
      if (message) {
        message.textContent = "من فضلك أدخل قيمة مقدم صحيحة.";
      }
      return;
    }

    const reservation = {
      reference: "EM-" + Date.now().toString().slice(-8),
      vehicleId: car.id,
      vehicle: `${car.brand} ${car.model}`,
      price: car.price,
      name: document.getElementById("customer-name").value.trim(),
      phone,
      deposit,
      contactMethod: document.getElementById("contact-method").value,
      notes: document.getElementById("notes").value.trim(),
      createdAt: new Date().toLocaleString("ar-EG")
    };

    try {
      const saved = JSON.parse(
        localStorage.getItem("eliteReservations") || "[]"
      );
      saved.push(reservation);

      localStorage.setItem("eliteReservations", JSON.stringify(saved));
      localStorage.setItem("lastEliteReservation", JSON.stringify(reservation));

      form.reset();
      navigateTo("success");
    } catch (error) {
      if (message) {
        message.textContent =
          "تعذر حفظ الطلب في المتصفح. تأكد من تفعيل التخزين ثم حاول مرة أخرى.";
      }
    }
  });
}

// عرض ملخص الطلب في قسم التأكيد
function renderSuccess() {
  const target = document.getElementById("success-summary");
  if (!target) return;

  const reservation = JSON.parse(
    localStorage.getItem("lastEliteReservation") || "null"
  );

  if (!reservation) {
    target.innerHTML = "<p>لا يوجد طلب حجز حديث محفوظ.</p>";
    return;
  }

  target.innerHTML = `
    <p><strong>رقم الطلب:</strong> ${reservation.reference}</p>
    <p><strong>السيارة:</strong> ${reservation.vehicle}</p>
    <p><strong>الاسم:</strong> ${reservation.name}</p>
    <p><strong>رقم الهاتف:</strong> ${reservation.phone}</p>
    <p><strong>مقدم الحجز المسجل:</strong> ${money(reservation.deposit)}</p>
    <p><strong>تاريخ الطلب:</strong> ${reservation.createdAt}</p>
  `;
}

// تفويض النقرات للتنقل وأزرار السيارات
function setupNavigation() {
  document.addEventListener("click", (event) => {
    const actionBtn = event.target.closest("[data-action]");
    if (actionBtn) {
      event.preventDefault();
      const action = actionBtn.dataset.action;
      const carId = actionBtn.dataset.id;

      if (action === "details") {
        navigateTo("details", { carId });
      } else if (action === "reserve") {
        navigateTo("reservation", { carId });
      }
      return;
    }

    const routeTrigger = event.target.closest("[data-route]");
    if (routeTrigger) {
      event.preventDefault();
      const route = routeTrigger.dataset.route;
      const category = routeTrigger.dataset.category;
      const scrollTo = routeTrigger.dataset.scroll;
      navigateTo(route, { category, scrollTo });
    }
  });
}

// تشغيل وظائف الموقع
document.addEventListener("DOMContentLoaded", () => {
  setupMenu();
  setupHome();
  setupCatalog();
  setupReservation();
  setupNavigation();
});
