// @ts-nocheck
"use client";

import React, { useState } from "react";

const categories = [
  { icon: "🎨", title: "التصميم والجرافيك", count: "+1,200 خدمة" },
  { icon: "✍️", title: "الكتابة والترجمة", count: "+950 خدمة" },
  { icon: "📈", title: "التسويق الرقمي", count: "+800 خدمة" },
  { icon: "💻", title: "البرمجة والتطوير", count: "+900 خدمة" },
  { icon: "🎬", title: "الفيديو والمونتاج", count: "+600 خدمة" },
  { icon: "🎧", title: "الصوتيات", count: "+300 خدمة" },
];

const services = [
  {
    title: "تصميم شعار احترافي وهوية بصرية",
    price: "5,000 DA",
    rating: "4.9",
    tag: "تصميم جرافيك",
    image: "LOGO DESIGN",
  },
  {
    title: "تصميم موقع إلكتروني احترافي",
    price: "25,000 DA",
    rating: "4.8",
    tag: "برمجة وتطوير",
    image: "WEB DESIGN",
  },
  {
    title: "إدارة صفحات التواصل الاجتماعي",
    price: "8,000 DA",
    rating: "4.7",
    tag: "تسويق رقمي",
    image: "SOCIAL MEDIA",
  },
  {
    title: "كتابة محتوى احترافي للمواقع",
    price: "3,000 DA",
    rating: "4.9",
    tag: "كتابة وترجمة",
    image: "CONTENT",
  },
];

const freelancers = [
  { name: "أمين ب.", job: "مصمم جرافيك", rating: "4.9", level: "الدرجة 2", price: "5,000 DA" },
  { name: "سارة م.", job: "كاتبة محتوى", rating: "4.8", level: "الدرجة 3", price: "3,000 DA" },
  { name: "محمد ك.", job: "مطور ويب", rating: "5.0", level: "الدرجة 3", price: "15,000 DA" },
  { name: "فاطمة ز.", job: "مصممة UI/UX", rating: "4.9", level: "الدرجة 1", price: "7,000 DA" },
];

const clientOrders = [
  { service: "تصميم شعار احترافي", freelancer: "محمد ب.", state: "قيد التنفيذ", progress: "60%", date: "2026-05-12" },
  { service: "تصميم هوية بصرية", freelancer: "سارة ك.", state: "قيد التنفيذ", progress: "30%", date: "2026-05-18" },
  { service: "كتابة محتوى للموقع", freelancer: "أيوب د.", state: "بانتظار مراجعة", progress: "80%", date: "2026-05-08" },
  { service: "ترجمة نصوص", freelancer: "فاطمة ز.", state: "تم التسليم", progress: "100%", date: "2026-05-01" },
];

const freelancerProjects = [
  { title: "تصميم هوية بصرية لمقهى", budget: "25,000 DA", time: "7 أيام", skills: "Logo, Branding" },
  { title: "تصميم موقع تعريفي لشركة", budget: "60,000 DA", time: "14 يوم", skills: "HTML, CSS, JS" },
  { title: "كتابة محتوى لمتجر إلكتروني", budget: "35,000 DA", time: "3 أيام", skills: "كتابة، تسويق" },
];

const notificationItems = [
  { icon: "💼", title: "لديك عرض عمل جديد", text: "تم نشر مشروع جديد يناسب مهاراتك.", time: "10:30 ص" },
  { icon: "✅", title: "تم قبول عرضك", text: "تم قبول عرضك في مشروع تصميم شعار.", time: "09:15 ص" },
  { icon: "💬", title: "رسالة جديدة من العميل", text: "لديك رسالة جديدة بخصوص مشروع تطبيق جوال.", time: "08:45 ص" },
  { icon: "💳", title: "تم إصدار دفعة جديدة", text: "تم تحويل مبلغ 25,000 DA إلى حسابك.", time: "أمس" },
  { icon: "⭐", title: "تم تقييمك من قبل العميل", text: "حصلت على تقييم 5 نجوم.", time: "أمس" },
  { icon: "🏆", title: "مبروك! وصلت إلى مستوى جديد", text: "لقد وصلت إلى الدرجة الثالثة.", time: "منذ 3 أيام" },
];

function Logo() {
  return (
    <button className="logo" onClick={() => window.scrollTo(0, 0)}>
      <span>Lum</span>
      <span className="logo-o">o</span>
    </button>
  );
}

function PublicHeader({ active, setActive }) {
  const links = [
    ["الرئيسية", "home"],
    ["استكشاف الخدمات", "marketplace"],
    ["المشاريع", "freelancer"],
    ["المستقلون", "profile"],
    ["الأسعار", "pricing"],
    ["من نحن", "about"],
  ];

  return (
    <header className="public-header">
      <Logo />
      <nav className="public-nav">
        {links.map(([label, page]) => (
          <button
            key={page}
            className={active === page ? "nav-link active" : "nav-link"}
            onClick={() => setActive(page)}
          >
            {label}
          </button>
        ))}
      </nav>
      <div className="header-actions">
        <button className="lang">🌐 العربية</button>
        <button className="btn ghost" onClick={() => setActive("register")}>
          تسجيل الدخول
        </button>
        <button className="btn primary" onClick={() => setActive("register")}>
          إنشاء حساب
        </button>
      </div>
    </header>
  );
}

function Sidebar({ active, setActive, role }) {
  const homeTarget = role === "client" ? "client" : "freelancer";

  const links = [
    { icon: "🏠", label: "الرئيسية", page: homeTarget },
    { icon: "💼", label: role === "client" ? "طلباتي" : "المشاريع المتاحة", page: homeTarget },
    { icon: "📄", label: role === "client" ? "مشاريعي" : "عروضي", page: "marketplace" },
    { icon: "✉️", label: "الرسائل", page: "messages", badge: 3 },
    { icon: "♡", label: "المفضلة", page: "marketplace" },
    { icon: "💳", label: role === "client" ? "الدفع والمعاملات" : "الأرباح", page: homeTarget },
    { icon: "⭐", label: "التقييمات", page: "profile" },
    { icon: "🔔", label: "الإشعارات", page: "notifications", badge: 12 },
    { icon: "👤", label: "الملف الشخصي", page: "profile" },
    { icon: "⚙️", label: "الإعدادات", page: "settings" },
  ];

  return (
    <aside className="sidebar">
      <div className="side-logo">
        <Logo />
      </div>

      <button className="side-cta" onClick={() => setActive(role === "client" ? "marketplace" : "profile")}>
        + {role === "client" ? "طلب خدمة جديدة" : "إضافة خدمة"}
      </button>

      <nav className="side-nav">
        {links.map((item) => (
          <button
            key={item.label}
            className={active === item.page ? "side-link active" : "side-link"}
            onClick={() => setActive(item.page)}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
            {item.badge && <b>{item.badge}</b>}
          </button>
        ))}
      </nav>

      <div className="pro-card">
        <div className="pro-title">👑 Lumo <span>Pro</span></div>
        <p>احصل على مزايا حصرية</p>
        <ul>
          <li>رسوم أقل</li>
          <li>أولوية في الدعم</li>
          <li>عروض حصرية</li>
        </ul>
        <button onClick={() => setActive("pricing")}>ترقية الآن</button>
      </div>

      <div className="help-card">
        <div className="help-icon">🎧</div>
        <b>تحتاج مساعدة؟</b>
        <p>فريق الدعم متاح 24/7</p>
        <button>تواصل معنا</button>
      </div>
    </aside>
  );
}

function DashboardHeader({ role, setActive }) {
  return (
    <header className="dash-header">
      <div className="dash-search">
        <span>🔍</span>
        <input placeholder="ابحث عن خدمات، مشاريع، مستقلين..." />
      </div>

      <button className="btn primary compact" onClick={() => setActive(role === "client" ? "marketplace" : "profile")}>
        + {role === "client" ? "طلب خدمة جديدة" : "إضافة خدمة"}
      </button>

      <div className="dash-icons">
        <button>🌐 AR</button>
        <button className="notification-dot">🔔</button>
        <button>💬</button>
      </div>

      <div className="mini-user">
        <div>
          <b>{role === "client" ? "أحمد بن ضياء" : "محمد ب."}</b>
          <small>{role === "client" ? "عميل" : "مستقل"}</small>
        </div>
        <div className="avatar">أ</div>
      </div>
    </header>
  );
}

function DashboardLayout({ active, setActive, role = "client", children }) {
  return (
    <div className="app-shell">
      <Sidebar active={active} setActive={setActive} role={role} />
      <section className="workspace">
        <DashboardHeader role={role} setActive={setActive} />
        <div className="workspace-content">{children}</div>
      </section>
    </div>
  );
}

function StatCard({ icon, title, value, note, tone = "yellow" }) {
  return (
    <div className="stat-card">
      <div>
        <p>{title}</p>
        <h3>{value}</h3>
        <small>{note}</small>
      </div>
      <div className={`stat-icon ${tone}`}>{icon}</div>
    </div>
  );
}

function StatusBadge({ children }) {
  let cls = "badge";
  if (String(children).includes("قيد")) cls += " blue";
  if (String(children).includes("مراجعة")) cls += " orange";
  if (String(children).includes("تم")) cls += " green";
  if (String(children).includes("تعديل")) cls += " red";
  return <span className={cls}>{children}</span>;
}

function ServiceCard({ item }) {
  return (
    <article className="service-card">
      <div className="service-img">
        <span>{item.image}</span>
        <button>♡</button>
      </div>
      <div className="service-body">
        <small>{item.tag}</small>
        <h3>{item.title}</h3>
        <div className="card-row">
          <span>⭐ {item.rating}</span>
          <b>ابتداءً من {item.price}</b>
        </div>
      </div>
    </article>
  );
}

function FreelancerCard({ item }) {
  return (
    <article className="freelancer-card">
      <div className="avatar big">{item.name[0]}</div>
      <b>{item.name}</b>
      <p>{item.job}</p>
      <span>⭐ {item.rating} · {item.level}</span>
      <small>ابتداءً من {item.price}</small>
      <button className="btn ghost full">عرض الملف</button>
    </article>
  );
}

function HomePage({ active, setActive }) {
  return (
    <div className="page">
      <PublicHeader active={active} setActive={setActive} />

      <section className="hero">
        <div className="hero-art">
          <div className="sun-large"></div>
          <div className="chair"></div>
          <div className="person">
            <div className="head"></div>
            <div className="body"></div>
            <div className="laptop"></div>
          </div>
          <div className="floating-card card-a">مصمم شعار احترافي ⭐ 4.9</div>
          <div className="floating-card card-b">برمجة موقع ⭐ 5.0</div>
          <div className="floating-card card-c">كتابة محتوى ⭐ 4.8</div>
        </div>

        <div className="hero-content">
          <h1>
            أظهر مهارتك...
            <br />
            أو اعثر على <span>المهارة المناسبة</span>
          </h1>
          <p>
            Lumo منصة جزائرية تربط بين أصحاب المهارات وأصحاب المشاريع بطريقة منظمة،
            آمنة واحترافية.
          </p>

          <div className="search-box">
            <button>كل الفئات ▦</button>
            <input placeholder="ماذا تحتاج؟ ابحث عن أي خدمة..." />
            <span>🔍</span>
          </div>

          <div className="popular">
            <b>الأكثر بحثًا:</b>
            <button>تصميم شعار</button>
            <button>برمجة مواقع</button>
            <button>كتابة محتوى</button>
            <button>تسويق رقمي</button>
          </div>

          <div className="hero-buttons">
            <button className="btn primary large" onClick={() => setActive("marketplace")}>
              استكشاف الخدمات ←
            </button>
            <button className="btn outline large" onClick={() => setActive("freelancer")}>
              ابدأ العمل كمستقل 👤
            </button>
          </div>
        </div>
      </section>

      <section className="category-strip">
        {categories.map((c) => (
          <button key={c.title}>
            <span>{c.icon}</span>
            <b>{c.title}</b>
            <small>{c.count}</small>
          </button>
        ))}
      </section>

      <section className="two-columns">
        <div className="panel">
          <div className="section-head">
            <h2>أفضل المستقلين</h2>
            <button onClick={() => setActive("profile")}>عرض الكل</button>
          </div>
          <div className="freelancer-grid">
            {freelancers.map((f) => <FreelancerCard key={f.name} item={f} />)}
          </div>
        </div>

        <div className="panel">
          <div className="section-head">
            <h2>خدمات مميزة</h2>
            <button onClick={() => setActive("marketplace")}>عرض الكل</button>
          </div>
          <div className="service-grid compact-grid">
            {services.map((s) => <ServiceCard key={s.title} item={s} />)}
          </div>
        </div>
      </section>

      <section className="how-section">
        <h2>كيف تعمل المنصة؟</h2>
        <div className="how-grid">
          <div className="how-card blue">
            <h3>للعملاء</h3>
            <div><b>1</b> ابحث عن الخدمة</div>
            <div><b>2</b> اطلب الخدمة وتواصل</div>
            <div><b>3</b> استلم عملك بأمان</div>
          </div>
          <div className="how-card yellow">
            <h3>للمستقلين</h3>
            <div><b>1</b> أنشئ حسابك</div>
            <div><b>2</b> قدّم خدماتك</div>
            <div><b>3</b> اربح واسحب أموالك</div>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div>🔒 <b>دفع آمن</b><small>حماية كاملة لأموالك</small></div>
        <div>🎧 <b>دعم 24/7</b><small>فريق جاهز لمساعدتك</small></div>
        <div>👥 <b>+10,000</b><small>مستقل نشط</small></div>
        <div>💼 <b>+25,000</b><small>خدمة منشورة</small></div>
        <div>😊 <b>+5,000</b><small>عميل راضي</small></div>
      </section>
    </div>
  );
}

function MarketplacePage({ active, setActive }) {
  return (
    <div className="page">
      <PublicHeader active={active} setActive={setActive} />

      <section className="market-hero">
        <h1>استكشف خدمات Lumo</h1>
        <p>اختر من بين خدمات متنوعة يقدمها مستقلون موثوقون في السوق الجزائري.</p>
        <div className="market-search">
          <input placeholder="ابحث عن خدمة، تصميم، برمجة، كتابة..." />
          <button className="btn primary">بحث</button>
        </div>
      </section>

      <section className="market-layout">
        <aside className="filters">
          <h3>الفلاتر</h3>
          <label>الفئة</label>
          <select><option>كل الفئات</option><option>التصميم</option><option>البرمجة</option></select>
          <label>السعر</label>
          <select><option>كل الأسعار</option><option>أقل من 5,000 DA</option><option>أكثر من 10,000 DA</option></select>
          <label>التقييم</label>
          <select><option>4 نجوم فما فوق</option><option>5 نجوم</option></select>
          <label>المستوى</label>
          <select><option>كل المستويات</option><option>الدرجة الأولى</option><option>الدرجة الثالثة</option></select>
          <button className="btn primary full">تطبيق الفلاتر</button>
        </aside>

        <main className="market-main">
          <div className="section-head">
            <h2>الخدمات المتاحة</h2>
            <div className="view-toggle">
              <button className="active">Grid</button>
              <button>List</button>
            </div>
          </div>
          <div className="service-grid">
            {[...services, ...services].map((s, i) => (
              <ServiceCard key={i} item={s} />
            ))}
          </div>
        </main>
      </section>
    </div>
  );
}

function RegisterPage({ active, setActive }) {
  return (
    <div className="register-page">
      <header className="public-header">
        <Logo />
        <div className="header-actions">
          <span>هل لديك حساب؟</span>
          <button className="btn ghost">تسجيل الدخول</button>
          <button className="lang">🌐 العربية</button>
        </div>
      </header>

      <section className="register-layout">
        <div className="register-info">
          <h1>انضم إلى مجتمع <span>Lumo</span></h1>
          <p>منصة جزائرية تربط بين أصحاب المهارات والفرص باحترافية وأمان.</p>

          <div className="benefit"><b>🛡️ دفع آمن ومحلي</b><p>ادفع واستلم أموالك بأمان باستخدام حلول دفع محلية.</p></div>
          <div className="benefit"><b>👥 فرص حقيقية</b><p>آلاف الخدمات والمشاريع في انتظارك.</p></div>
          <div className="benefit"><b>⭐ نظام تقييم عادل</b><p>تقييمات شفافة تساعدك على بناء سمعتك.</p></div>
          <div className="benefit"><b>💬 تواصل مباشر</b><p>دردشة آمنة داخل المنصة بين العميل والمستقل.</p></div>

          <div className="mini-illustration">
            <div className="sun-mini"></div>
            <span>كل مهارة تستحق أن تُرى</span>
          </div>
        </div>

        <form className="register-card">
          <h2>إنشاء حساب جديد</h2>
          <p>اختر نوع حسابك للمتابعة</p>

          <div className="role-tabs">
            <button type="button" className="active">💼 عميل</button>
            <button type="button">👤 مستقل</button>
          </div>

          <div className="form-grid">
            <input placeholder="الاسم الكامل" />
            <input placeholder="اسم المستخدم" />
          </div>
          <input placeholder="البريد الإلكتروني" />
          <input placeholder="رقم الهاتف" />
          <input placeholder="كلمة المرور" type="password" />
          <input placeholder="تأكيد كلمة المرور" type="password" />

          <label className="check-line">
            <input type="checkbox" /> أوافق على الشروط والأحكام وسياسة الخصوصية
          </label>

          <button type="button" className="btn primary full big" onClick={() => setActive("client")}>
            إنشاء حساب
          </button>

          <div className="social-row">
            <button type="button">Google</button>
            <button type="button">Facebook</button>
            <button type="button">Apple</button>
          </div>
        </form>
      </section>
    </div>
  );
}

function ClientDashboard({ active, setActive }) {
  return (
    <DashboardLayout active={active} setActive={setActive} role="client">
      <section className="client-top">
        <div className="welcome-card">
          <div className="welcome-art">
            <div className="small-person"></div>
          </div>
          <div>
            <h1>مرحبًا أحمد 👋</h1>
            <p>ماذا تريد إنجاز اليوم؟ آلاف المستقلين جاهزون لمساعدتك.</p>
            <div className="quick-tags">
              <button>🎨 تصميم</button>
              <button>✍️ كتابة وترجمة</button>
              <button>💻 برمجة وتطوير</button>
            </div>
          </div>
        </div>

        <div className="wallet-card">
          <span>💳</span>
          <p>رصيد حسابك</p>
          <h2>35,000 DA</h2>
          <small>الرصيد المتاح</small>
          <div>
            <button className="btn primary">إضافة رصيد</button>
            <button className="btn white">عرض المعاملات</button>
          </div>
        </div>
      </section>

      <section className="stats-grid">
        <StatCard icon="💼" title="الطلبات الجارية" value="4" note="قيد التنفيذ" tone="blue" />
        <StatCard icon="✅" title="المكتملة" value="12" note="مشروع مكتمل" tone="green" />
        <StatCard icon="⏱️" title="قيد المراجعة" value="2" note="بانتظار الموافقة" tone="yellow" />
        <StatCard icon="⭐" title="إجمالي الطلبات" value="18" note="منذ انضمامك" tone="purple" />
      </section>

      <section className="dashboard-grid client-grid">
        <div className="panel wide">
          <div className="section-head">
            <h2>طلباتي الجارية</h2>
            <button>عرض جميع الطلبات ←</button>
          </div>
          <div className="table">
            <div className="table-head"><span>الخدمة</span><span>المستقل</span><span>الحالة</span><span>التسليم</span><span>التقدم</span><span>الإجراء</span></div>
            {clientOrders.map((o) => (
              <div className="table-row" key={o.service}>
                <span>{o.service}</span>
                <span><span className="tiny-avatar">{o.freelancer[0]}</span>{o.freelancer}</span>
                <span><StatusBadge>{o.state}</StatusBadge></span>
                <span>{o.date}</span>
                <span><span className="progress"><i style={{ width: o.progress }}></i></span></span>
                <button>عرض</button>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="section-head"><h2>الإشعارات</h2><button onClick={() => setActive("notifications")}>عرض الكل</button></div>
          <div className="notice-list">
            {notificationItems.slice(0, 5).map((n) => (
              <div className="notice" key={n.title}><b>{n.icon}</b><p>{n.title}<small>{n.time}</small></p></div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="section-head"><h2>المستقلون المقترحون لك</h2><button>عرض الكل</button></div>
          <div className="small-freelancers">
            {freelancers.map((f) => <FreelancerCard key={f.name} item={f} />)}
          </div>
        </div>

        <div className="panel">
          <div className="section-head"><h2>تصنيفات الخدمات الأكثر طلبًا</h2></div>
          <ol className="ranking">
            <li>تصميم جرافيك <span>12,340 طلب</span></li>
            <li>كتابة وترجمة <span>8,765 طلب</span></li>
            <li>برمجة وتطوير <span>7,654 طلب</span></li>
            <li>تسويق رقمي <span>5,432 طلب</span></li>
            <li>فيديو ومونتاج <span>4,321 طلب</span></li>
          </ol>
        </div>
      </section>
    </DashboardLayout>
  );
}

function FreelancerDashboard({ active, setActive }) {
  return (
    <DashboardLayout active={active} setActive={setActive} role="freelancer">
      <section className="stats-grid">
        <StatCard icon="💰" title="الأرباح هذا الشهر" value="45,000 DA" note="+18% منذ الشهر الماضي" />
        <StatCard icon="💼" title="الطلبات الجارية" value="6" note="3 في انتظار التسليم" tone="blue" />
        <StatCard icon="🚀" title="المشاريع المقترحة" value="18" note="مشاريع جديدة تناسبك" tone="green" />
        <StatCard icon="⭐" title="التقييم العام" value="4.8" note="من 128 تقييم" tone="purple" />
      </section>

      <section className="dashboard-grid">
        <div className="panel chart-panel">
          <div className="section-head">
            <h2>نظرة عامة على أدائك</h2>
            <select><option>آخر 30 يوم</option></select>
          </div>

          <svg className="chart" viewBox="0 0 700 260">
            <line x1="40" y1="220" x2="660" y2="220" />
            <line x1="40" y1="160" x2="660" y2="160" />
            <line x1="40" y1="100" x2="660" y2="100" />
            <polyline points="40,170 100,140 170,80 240,145 320,120 410,155 500,105 580,75 660,45" className="line-blue" />
            <polyline points="40,200 100,185 170,160 240,190 320,150 410,175 500,130 580,155 660,100" className="line-yellow" />
          </svg>

          <div className="chart-summary">
            <b>إجمالي الأرباح: 145,000 DA</b>
            <b>إجمالي الطلبات: 32</b>
            <b>معدل قبول العروض: 78%</b>
          </div>
        </div>

        <div className="panel level-card">
          <div className="level-badge">2</div>
          <h2>مستواك الحالي</h2>
          <h1>الدرجة الثانية</h1>
          <p>أنت على الطريق الصحيح! أكمل المزيد من الطلبات لترتقي.</p>
          <div className="level-progress"><i style={{ width: "70%" }}></i></div>
          <b>3 طلبات مكتملة للوصول إلى الدرجة الثالثة</b>
        </div>

        <div className="panel">
          <div className="section-head"><h2>المشاريع المناسبة لك</h2><button>عرض الكل</button></div>
          <div className="project-cards">
            {freelancerProjects.map((p) => (
              <article key={p.title} className="project-card">
                <button>♡</button>
                <h3>{p.title}</h3>
                <p>ميزانية: {p.budget}</p>
                <p>مدة التنفيذ: {p.time}</p>
                <small>المهارات: {p.skills}</small>
                <button className="btn primary full">قدّم عرض</button>
              </article>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="section-head"><h2>الطلبات الجارية</h2><button>عرض الكل</button></div>
          <div className="simple-table">
            {clientOrders.map((o) => (
              <div key={o.service}>
                <span>{o.service}</span>
                <StatusBadge>{o.state}</StatusBadge>
                <button>فتح</button>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="section-head"><h2>آخر الرسائل</h2><button onClick={() => setActive("messages")}>عرض الكل</button></div>
          <div className="notice-list">
            <div className="notice"><b>👤</b><p>شركة ABC <small>مرحبا، نريد بعض التعديلات...</small></p></div>
            <div className="notice"><b>👩</b><p>Ahmed K. <small>شكرًا على العمل الرائع 🙏</small></p></div>
            <div className="notice"><b>👨</b><p>متجر نون <small>نضيف دفعة أخرى</small></p></div>
          </div>
        </div>

        <div className="panel wallet-mini">
          <h2>رصيد حسابك</h2>
          <h3>35,000 DA</h3>
          <p>الرصيد المتاح</p>
          <h4>10,000 DA</h4>
          <p>الرصيد المعلق</p>
          <button className="btn primary full">طلب سحب الرصيد</button>
        </div>
      </section>
    </DashboardLayout>
  );
}

function ProfilePage({ active, setActive }) {
  return (
    <DashboardLayout active={active} setActive={setActive} role="freelancer">
      <section className="profile-hero">
        <div className="avatar huge">أ</div>
        <div>
          <h1>أحمد بن ضياء ✓</h1>
          <p>مصمم جرافيك وهوية بصرية</p>
          <small>الجزائر، الجزائر العاصمة · عضو منذ يناير 2023</small>
          <div className="profile-badges">
            <span>متوفر للعمل</span>
            <span>مستقل محترف</span>
            <span>الدرجة الثانية</span>
          </div>
        </div>
        <div className="profile-actions">
          <button className="btn ghost">تعديل الملف الشخصي</button>
          <button className="btn primary">عرض الملف العام</button>
        </div>
      </section>

      <div className="tabs">
        <button className="active">نظرة عامة</button>
        <button>خدماتي</button>
        <button>محفظة الأعمال</button>
        <button>الشهادات</button>
        <button>النشاط</button>
      </div>

      <section className="stats-grid">
        <StatCard icon="⭐" title="التقييم العام" value="4.9" note="من 128 تقييم" />
        <StatCard icon="💼" title="إجمالي الطلبات" value="128" note="مكتملة" tone="blue" />
        <StatCard icon="✅" title="معدل النجاح" value="98%" note="في التسليم" tone="green" />
        <StatCard icon="⏱️" title="متوسط التسليم" value="2.1" note="يوم" tone="yellow" />
      </section>

      <section className="dashboard-grid profile-grid">
        <div className="panel wide">
          <h2>نبذة عني</h2>
          <p className="bio">
            مصمم جرافيك متخصص في تصميم الهوية البصرية والشعارات والمنشورات الإعلانية
            بخبرة أكثر من 4 سنوات. أساعد العلامات التجارية على بناء هوية قوية واحترافية.
          </p>
          <div className="skill-tags">
            <span>تصميم الشعار</span><span>هوية بصرية</span><span>تصميم الإعلانات</span><span>السوشيال ميديا</span><span>فوتوشوب</span><span>براندنك</span>
          </div>
        </div>

        <div className="panel">
          <h2>معلومات شخصية</h2>
          <div className="info-list">
            <p><b>الاسم</b><span>أحمد بن ضياء</span></p>
            <p><b>اللقب</b><span>مصمم جرافيك</span></p>
            <p><b>الدولة</b><span>الجزائر</span></p>
            <p><b>اللغة</b><span>العربية، الفرنسية</span></p>
            <p><b>آخر دخول</b><span className="green-text">الآن</span></p>
          </div>
          <button className="btn ghost full">تعديل المعلومات</button>
        </div>

        <div className="panel wide">
          <div className="section-head"><h2>خدماتي</h2><button>عرض جميع الخدمات</button></div>
          <div className="service-grid compact-grid">
            {services.map((s) => <ServiceCard key={s.title} item={s} />)}
          </div>
        </div>

        <div className="panel">
          <h2>اللغات</h2>
          <div className="language-row"><span>العربية</span><b>100%</b><i><em style={{ width: "100%" }} /></i></div>
          <div className="language-row"><span>الفرنسية</span><b>80%</b><i><em style={{ width: "80%" }} /></i></div>
          <div className="language-row"><span>الإنجليزية</span><b>60%</b><i><em style={{ width: "60%" }} /></i></div>
        </div>

        <div className="panel">
          <h2>آخر تقييمات العملاء</h2>
          <div className="review">
            <b>محمد ب.</b><span>★★★★★</span>
            <p>عمل رائع واحترافي، أنصح بالتعامل معه.</p>
          </div>
          <div className="review">
            <b>سارة ك.</b><span>★★★★★</span>
            <p>تصاميم جميلة ووقت تسليم سريع.</p>
          </div>
        </div>

        <div className="panel">
          <h2>شهاداتي</h2>
          <div className="certificate"><span>2023</span><b>دورة تصميم الهوية البصرية</b><small>من منصة</small></div>
          <div className="certificate"><span>2022</span><b>دورة التصميم الجرافيكي الشامل</b><small>Udemy</small></div>
        </div>
      </section>
    </DashboardLayout>
  );
}

function MessagesPage({ active, setActive }) {
  const conversations = ["محمد ب.", "سارة م.", "أيوب د.", "فاطمة ز.", "شركة النور", "خالد ع.", "مريم ك."];
  return (
    <DashboardLayout active={active} setActive={setActive} role="client">
      <section className="messages-layout">
        <aside className="conversation-list">
          <div className="section-head">
            <h2>الرسائل</h2>
            <button className="square-btn">✎</button>
          </div>
          <div className="dash-search local"><span>🔍</span><input placeholder="ابحث في الرسائل..." /></div>
          <div className="message-tabs">
            <button className="active">الكل 12</button>
            <button>غير مقروءة</button>
            <button>المفضلة</button>
          </div>
          {conversations.map((c, i) => (
            <button key={c} className={i === 0 ? "conversation active" : "conversation"}>
              <div className="avatar">{c[0]}</div>
              <div>
                <b>{c}</b>
                <small>{i === 0 ? "أشكرك على التفاصيل..." : "تم استلام الملفات، عمل رائع!"}</small>
              </div>
              <span>{i === 0 ? "10:30" : "أمس"}</span>
            </button>
          ))}
          <button className="btn ghost full">عرض المزيد</button>
        </aside>

        <main className="chat-panel">
          <div className="chat-head">
            <div className="avatar">م</div>
            <div><h2>محمد ب.</h2><small className="green-text">متصل الآن</small></div>
            <button>☆</button>
            <button>⋮</button>
          </div>

          <div className="order-bar">
            <div><b>تصميم هوية بصرية لمقهى</b><small>رقم الطلب #1532</small></div>
            <button className="btn ghost">عرض الطلب</button>
          </div>

          <div className="chat-body">
            <span className="day">اليوم</span>
            <div className="bubble other">السلام عليكم أحمد، أريد الاستفسار عن بعض التفاصيل قبل البدء بالعمل.<small>10:20 ص</small></div>
            <div className="bubble me">وعليكم السلام محمد، تفضل، أنا جاهز للإجابة على جميع استفساراتك.<small>10:22 ص</small></div>
            <div className="bubble other">رائع، أريد التأكد من الألوان المستخدمة والخطوط. هل لديك أمثلة لمشاريع سابقة مشابهة؟<small>10:25 ص</small></div>
            <div className="bubble me">بالطبع، سأرسل لك بعض النماذج التي عملت عليها مؤخرًا، بالإضافة إلى لوحة الألوان المقترحة.<small>10:27 ص</small></div>
            <div className="file-bubble">📄 نماذج أعمال سابقه.pdf <small>2.4 MB</small></div>
            <div className="bubble other">أشكرك على التفاصيل، أرسل لك ملاحظاتي قريبًا.<small>10:30 ص</small></div>
          </div>

          <div className="chat-input">
            <input placeholder="اكتب رسالتك هنا..." />
            <button>📎</button>
            <button>😊</button>
            <button className="send">➤</button>
          </div>
        </main>

        <aside className="chat-info">
          <div className="profile-mini">
            <div className="avatar big">م</div>
            <h2>محمد ب. ✓</h2>
            <p>مصمم جرافيك</p>
            <span>⭐ 4.9 (120 تقييم)</span>
          </div>

          <div className="quick-actions">
            <button>👤 عرض الملف</button>
            <button>📄 عرض الطلب</button>
            <button>💼 إرسال عرض</button>
          </div>

          <div className="panel inner">
            <h3>معلومات عن الطلب</h3>
            <div className="info-list">
              <p><b>رقم الطلب</b><span>#1532</span></p>
              <p><b>الحالة</b><StatusBadge>قيد التنفيذ</StatusBadge></p>
              <p><b>تاريخ البدء</b><span>28 أبريل 2026</span></p>
              <p><b>موعد التسليم</b><span>5 مايو 2026</span></p>
              <p><b>القيمة</b><span>25,000 DA</span></p>
            </div>
            <button className="btn ghost full">عرض تفاصيل الطلب</button>
          </div>

          <div className="panel inner">
            <h3>الملفات المشتركة</h3>
            <div className="file-row">📄 متطلبات المشروع.pdf <span>1.8 MB</span></div>
            <div className="file-row">🖼️ أفكار الهوية.png <span>3.2 MB</span></div>
          </div>
        </aside>
      </section>
    </DashboardLayout>
  );
}

function NotificationsPage({ active, setActive }) {
  return (
    <DashboardLayout active={active} setActive={setActive} role="freelancer">
      <section className="notifications-page">
        <main className="notifications-main">
          <h1>الإشعارات</h1>
          <p>الرئيسية / الإشعارات</p>

          <div className="filter-pills">
            <button className="active">الكل 12</button>
            <button>مقروءة 7</button>
            <button>المهمة</button>
            <button>العروض 5</button>
            <button>الرسائل</button>
            <button>الدفع</button>
          </div>

          <div className="notification-groups">
            <h3>اليوم</h3>
            {notificationItems.slice(0, 3).map((n) => <NotificationRow key={n.title} item={n} />)}
            <h3>أمس</h3>
            {notificationItems.slice(3, 6).map((n) => <NotificationRow key={n.title} item={n} />)}
            <h3>هذا الأسبوع</h3>
            {notificationItems.slice(0, 2).map((n, i) => <NotificationRow key={i} item={n} />)}
          </div>
        </main>

        <aside className="notifications-side">
          <div className="panel">
            <h2>تفضيلات الإشعارات</h2>
            <Switch label="تفعيل إشعارات" checked />
            <Switch label="البريد الإلكتروني" checked />
            <Switch label="إشعارات المتصفح" checked />
            <Switch label="إشعارات الجوال" />
            <button className="btn ghost full">حفظ التفضيلات</button>
          </div>

          <div className="panel">
            <h2>نوع الإشعار</h2>
            <div className="type-list">
              <p><span>12</span> الكل</p>
              <p><span>3</span> الرسائل</p>
              <p><span>2</span> العروض</p>
              <p><span>3</span> المشاريع</p>
              <p><span>2</span> الدفعات والأرباح</p>
              <p><span>1</span> التقييمات</p>
            </div>
          </div>

          <div className="panel">
            <h2>إحصائيات الإشعارات</h2>
            <div className="info-list">
              <p><b>إجمالي الإشعارات</b><span>12</span></p>
              <p><b>غير مقروءة</b><span>7</span></p>
              <p><b>مقروءة</b><span>5</span></p>
              <p><b>هذا الأسبوع</b><span>9</span></p>
            </div>
            <button className="btn outline full">تحديد الكل كمقروء</button>
          </div>
        </aside>
      </section>
    </DashboardLayout>
  );
}

function NotificationRow({ item }) {
  return (
    <article className="notification-row">
      <span className="blue-dot"></span>
      <div>
        <b>{item.title}</b>
        <p>{item.text}</p>
        <button>عرض التفاصيل ←</button>
      </div>
      <div className="notification-icon">{item.icon}</div>
    </article>
  );
}

function Switch({ label, checked }) {
  return (
    <label className="switch-line">
      <span>{label}</span>
      <input type="checkbox" defaultChecked={checked} />
      <i></i>
    </label>
  );
}

function SettingsPage({ active, setActive }) {
  const settings = ["الملف الشخصي", "الأمان", "الإشعارات", "الدفع والسحب", "الخصوصية", "المظهر", "اللغة والمنطقة", "التطبيقات المتصلة", "إعدادات الحساب"];
  return (
    <DashboardLayout active={active} setActive={setActive} role="freelancer">
      <section className="settings-layout">
        <aside className="settings-menu panel">
          <h1>الإعدادات</h1>
          {settings.map((s, i) => (
            <button key={s} className={i === 0 ? "active" : ""}>
              <span>{["👤","🔒","🔔","💳","🛡️","🎨","🌐","🔗","👥"][i]}</span>
              <div><b>{s}</b><small>إدارة {s}</small></div>
            </button>
          ))}
        </aside>

        <main className="settings-main">
          <div className="panel settings-profile">
            <div>
              <h2>الملف الشخصي</h2>
              <p>إدارة معلوماتك الشخصية وصورة ملفك.</p>

              <div className="form-grid">
                <label>الاسم الكامل<input defaultValue="أحمد بن ضياء" /></label>
                <label>اسم المستخدم<input defaultValue="ahmed_ben_dia" /></label>
                <label>البريد الإلكتروني<input defaultValue="ahmed.bendia@gmail.com" /></label>
                <label>رقم الهاتف<input defaultValue="+213 555 123 456" /></label>
                <label>الدولة<select><option>الجزائر</option></select></label>
                <label>المدينة<select><option>الجزائر العاصمة</option><option>تلمسان</option></select></label>
              </div>

              <button className="btn primary">حفظ التغييرات</button>
            </div>

            <div className="photo-edit">
              <div className="avatar huge">أ</div>
              <button className="btn ghost">تغيير الصورة</button>
              <small>JPG, PNG - الحد الأقصى 2MB</small>
            </div>
          </div>

          <div className="settings-grid">
            <div className="panel">
              <h2>تغيير كلمة المرور</h2>
              <input placeholder="كلمة المرور الحالية" type="password" />
              <input placeholder="كلمة المرور الجديدة" type="password" />
              <input placeholder="تأكيد كلمة المرور" type="password" />
              <button className="btn primary">تحديث كلمة المرور</button>
            </div>

            <div className="panel">
              <h2>الأمان</h2>
              <div className="info-list">
                <p><b>تأكيد البريد الإلكتروني</b><span className="green-text">مؤكد</span></p>
                <p><b>المصادقة الثنائية</b><button>تفعيل</button></p>
                <p><b>الجلسات النشطة</b><button>عرض</button></p>
                <p><b>سجل النشاطات</b><button>عرض</button></p>
              </div>
            </div>

            <div className="panel">
              <h2>تفضيلات التواصل</h2>
              <Switch label="تلقي إشعارات البريد الإلكتروني" checked />
              <Switch label="رسائل المنصة" checked />
              <Switch label="العروض والتسويق" />
            </div>

            <div className="panel">
              <h2>منطقة الزمن واللغة</h2>
              <label>اللغة<select><option>العربية</option><option>Français</option></select></label>
              <label>المنطقة الزمنية<select><option>الجزائر (GMT+01:00)</option></select></label>
              <label>تنسيق التاريخ<select><option>YYYY-MM-DD</option></select></label>
              <label>تنسيق الوقت<select><option>24 ساعة</option></select></label>
            </div>
          </div>
        </main>
      </section>
    </DashboardLayout>
  );
}

function PricingPage({ active, setActive }) {
  const plans = [
    { name: "مجاني", icon: "🚀", price: "0 DA", note: "للبدء والتجربة", button: "ابدأ مجانًا", features: ["إنشاء حساب والتصفح", "التقديم على المشاريع بعدد محدود", "التواصل عبر الرسائل الأساسية", "ملف شخصي أساسي"] },
    { name: "احترافي", icon: "💎", price: "2,500 DA", note: "للعمل بجدية وتنمية أعمالك", button: "اختر الخطة الاحترافية", hot: true, features: ["كل ميزات الخطة المجانية", "التقديم على مشاريع غير محدودة", "إبراز ملفك الشخصي", "شارات ووسوم احترافية", "إحصائيات أداء", "دعم فني سريع"] },
    { name: "أعمال", icon: "👑", price: "6,000 DA", note: "للمحترفين والشركات", button: "اختر خطة الأعمال", features: ["كل ميزات الاحترافي", "إدارة فريق والعمل الجماعي", "مشاريع خاصة", "مدير حساب مخصص", "تقارير وتحليلات متقدمة", "دعم على مدار الساعة"] },
  ];

  return (
    <div className="page">
      <PublicHeader active={active} setActive={setActive} />

      <section className="pricing-hero">
        <h1>اختر الخطة <span>المناسبة لك</span></h1>
        <p>خطط مرنة تناسب احتياجات العملاء والمستقلين. ابدأ مجانًا وارتق بأعمالك مع Lumo.</p>
        <div className="billing-toggle">
          <span>شهري</span><button><i></i></button><span>سنوي <b>خصم 20%</b></span>
        </div>
      </section>

      <section className="pricing-cards">
        {plans.map((p) => (
          <article className={p.hot ? "plan-card hot" : "plan-card"} key={p.name}>
            {p.hot && <div className="hot-label">الأكثر شعبية</div>}
            <div className="plan-icon">{p.icon}</div>
            <h2>{p.name}</h2>
            <p>{p.note}</p>
            <h1>{p.price}</h1>
            <small>شهريًا</small>
            <ul>{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
            <button className={p.hot ? "btn primary full" : "btn outline full"}>{p.button}</button>
          </article>
        ))}
      </section>

      <section className="comparison panel">
        <h2>مقارنة الميزات</h2>
        <div className="compare-grid">
          <b>الميزة</b><b>مجاني</b><b>احترافي</b><b>أعمال</b>
          <span>إنشاء حساب مجاني</span><span>✓</span><span>✓</span><span>✓</span>
          <span>التقديم على المشاريع</span><span>محدود</span><span>غير محدود</span><span>غير محدود</span>
          <span>التواصل مع العملاء</span><span>أساسي</span><span>متقدم</span><span>متقدم</span>
          <span>شارات احترافية</span><span>—</span><span>✓</span><span>✓</span>
          <span>إحصائيات الأداء</span><span>—</span><span>✓</span><span>✓</span>
          <span>إدارة فريق</span><span>—</span><span>—</span><span>✓</span>
          <span>دعم فني</span><span>—</span><span>سريع</span><span>24/7</span>
        </div>
      </section>

      <section className="trust-strip">
        <div>🔐 <b>آمن وموثوق</b><small>حماية بياناتك ومعاملاتك</small></div>
        <div>🛡️ <b>ضمان الدفع</b><small>نظام يحمي حقوق الطرفين</small></div>
        <div>🎧 <b>دعم متواصل</b><small>فريق دعم جاهز</small></div>
        <div>🔁 <b>استرداد الأموال</b><small>حسب شروط الخدمة</small></div>
      </section>
    </div>
  );
}

function AboutPage({ active, setActive }) {
  return (
    <div className="page">
      <PublicHeader active={active} setActive={setActive} />

      <section className="about-hero">
        <div>
          <p className="eyebrow">من نحن</p>
          <h1>Lumo هي الضوء الذي يربط المهارة بالفرصة</h1>
          <p>
            Lumo منصة جزائرية للعمل الحر تهدف إلى تنظيم الطلب غير المنظم وربط
            أصحاب المهارات بالعملاء والشركات بطريقة سهلة، آمنة واحترافية.
          </p>
        </div>
        <div className="about-visual">
          <div className="sun-large"></div>
          <div className="orbit-card top">تمكين الأفراد</div>
          <div className="orbit-card right">ربط المهارات بالفرص</div>
          <div className="orbit-card bottom">بناء الثقة</div>
          <div className="orbit-card left">دعم السوق المحلي</div>
        </div>
      </section>

      <section className="about-grid">
        <div className="panel">
          <h2>لماذا توجد Lumo؟</h2>
          <p>لأن الكثير من المهارات في الجزائر غير ظاهرة، والكثير من الطلبات غير منظمة. جاءت Lumo لتجعل الوصول إلى الفرص أسهل وأكثر أمانًا.</p>
        </div>
        <div className="panel">
          <h2>رؤيتنا</h2>
          <p>أن تصبح Lumo المنصة الأولى للعمل الحر في الجزائر وشمال إفريقيا.</p>
        </div>
        <div className="panel">
          <h2>رسالتنا</h2>
          <p>ربط العملاء بالمستقلين بسهولة، دعم الدفع المحلي، وتوفير تجربة بسيطة وموثوقة للطرفين.</p>
        </div>
      </section>

      <section className="values">
        <h2>قيمنا</h2>
        <div className="values-grid">
          <div>🤝 <b>الثقة</b><p>حماية الدفع وشفافية التقييمات.</p></div>
          <div>✨ <b>البساطة</b><p>تجربة واضحة وسهلة للجميع.</p></div>
          <div>⚖️ <b>العدالة</b><p>فرص متساوية وتقييم عادل.</p></div>
          <div>🇩🇿 <b>دعم المحلي</b><p>حلول تناسب السوق الجزائري.</p></div>
          <div>💼 <b>الاحتراف</b><p>جودة وتنظيم في الخدمات.</p></div>
        </div>
      </section>
    </div>
  );
}

export default function Page() {
  const [active, setActive] = useState("home");

  return (
    <main dir="rtl" className="lumo-root">
      <style>{styles}</style>

      {active === "home" && <HomePage active={active} setActive={setActive} />}
      {active === "marketplace" && <MarketplacePage active={active} setActive={setActive} />}
      {active === "register" && <RegisterPage active={active} setActive={setActive} />}
      {active === "client" && <ClientDashboard active={active} setActive={setActive} />}
      {active === "freelancer" && <FreelancerDashboard active={active} setActive={setActive} />}
      {active === "profile" && <ProfilePage active={active} setActive={setActive} />}
      {active === "messages" && <MessagesPage active={active} setActive={setActive} />}
      {active === "notifications" && <NotificationsPage active={active} setActive={setActive} />}
      {active === "settings" && <SettingsPage active={active} setActive={setActive} />}
      {active === "pricing" && <PricingPage active={active} setActive={setActive} />}
      {active === "about" && <AboutPage active={active} setActive={setActive} />}
    </main>
  );
}

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap');

:root{
  --bg:#FDFDFD;
  --white:#FFFFFF;
  --yellow:#FFD84D;
  --yellow2:#FFB800;
  --orange:#FF9F1C;
  --navy:#0B1324;
  --blue:#1E3A8A;
  --blue2:#2563EB;
  --text:#111827;
  --muted:#6B7280;
  --line:#E5E7EB;
  --soft:#F3F4F6;
  --green:#16A34A;
  --red:#EF4444;
  --purple:#7C3AED;
  --shadow:0 18px 45px rgba(15,23,42,.08);
  --shadow2:0 8px 24px rgba(15,23,42,.06);
}

*{box-sizing:border-box}
body{margin:0;background:var(--bg)}
button,input,select{font-family:inherit}
button{cursor:pointer}
.lumo-root{
  min-height:100vh;
  background:var(--bg);
  color:var(--navy);
  font-family:"Cairo", Arial, sans-serif;
}
.page{min-height:100vh;background:var(--bg)}
.public-header{
  height:78px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:24px;
  padding:0 48px;
  background:rgba(253,253,253,.9);
  backdrop-filter:blur(16px);
  border-bottom:1px solid rgba(229,231,235,.7);
  position:sticky;
  top:0;
  z-index:50;
}
.logo{
  border:0;
  background:transparent;
  display:flex;
  align-items:center;
  direction:ltr;
  font-weight:900;
  font-size:36px;
  letter-spacing:-1px;
  color:var(--navy);
}
.logo-o{
  color:var(--yellow2);
  position:relative;
  display:inline-block;
}
.logo-o:before{
  content:"";
  position:absolute;
  width:7px;
  height:18px;
  border-radius:99px;
  background:var(--yellow2);
  top:-14px;
  left:14px;
  box-shadow:
    22px 12px 0 -2px var(--yellow2),
    -20px 14px 0 -2px var(--yellow2),
    18px 34px 0 -2px var(--yellow2);
}
.public-nav{
  display:flex;
  gap:26px;
  align-items:center;
}
.nav-link{
  border:0;
  background:transparent;
  font-size:15px;
  font-weight:700;
  color:#334155;
  padding:24px 0;
  position:relative;
}
.nav-link.active{color:var(--yellow2)}
.nav-link.active:after{
  content:"";
  position:absolute;
  bottom:14px;
  left:25%;
  right:25%;
  height:3px;
  background:var(--yellow2);
  border-radius:99px;
}
.header-actions{
  display:flex;
  align-items:center;
  gap:12px;
}
.lang{
  background:transparent;
  border:0;
  font-weight:700;
  color:#334155;
}
.btn{
  border:0;
  border-radius:12px;
  padding:12px 20px;
  font-weight:800;
  color:var(--navy);
  background:white;
}
.btn.primary{
  background:linear-gradient(135deg,var(--yellow),var(--yellow2));
  box-shadow:0 10px 24px rgba(255,184,0,.25);
}
.btn.ghost{
  background:white;
  border:1px solid var(--line);
}
.btn.outline{
  background:white;
  border:1px solid var(--blue);
  color:var(--blue);
}
.btn.white{
  background:transparent;
  color:white;
  border:1px solid rgba(255,255,255,.35);
}
.btn.large{padding:15px 34px;font-size:16px}
.btn.compact{padding:10px 18px}
.btn.full{width:100%}
.btn.big{height:54px;font-size:16px}

.hero{
  max-width:1280px;
  margin:0 auto;
  padding:60px 48px 34px;
  display:grid;
  grid-template-columns:1fr 1.15fr;
  gap:52px;
  align-items:center;
}
.hero-content h1{
  font-size:50px;
  line-height:1.35;
  margin:0;
  letter-spacing:-1px;
}
.hero-content h1 span{color:var(--yellow2)}
.hero-content p{
  font-size:18px;
  line-height:2;
  color:var(--muted);
  max-width:680px;
}
.search-box{
  margin-top:28px;
  display:flex;
  align-items:center;
  gap:12px;
  background:white;
  border:1px solid var(--line);
  border-radius:18px;
  padding:12px 16px;
  box-shadow:var(--shadow2);
}
.search-box input{
  flex:1;
  border:0;
  outline:0;
  font-size:15px;
}
.search-box button{
  border:0;
  background:white;
  border-left:1px solid var(--line);
  padding:10px 14px;
  font-weight:700;
}
.search-box span{font-size:22px}
.popular{
  margin-top:18px;
  display:flex;
  flex-wrap:wrap;
  gap:10px;
  align-items:center;
}
.popular button{
  border:1px solid var(--line);
  background:white;
  border-radius:999px;
  padding:8px 18px;
  color:#475569;
}
.hero-buttons{
  margin-top:28px;
  display:flex;
  gap:18px;
  flex-wrap:wrap;
}
.hero-art{
  height:430px;
  position:relative;
  border-radius:32px;
  background:linear-gradient(135deg,#FFF9E7,#fff 70%);
  overflow:hidden;
}
.sun-large{
  width:180px;
  height:180px;
  border:25px solid var(--yellow);
  border-radius:50%;
  position:absolute;
  top:74px;
  right:120px;
  box-shadow:0 0 70px rgba(255,216,77,.75);
}
.sun-large:before{
  content:"";
  position:absolute;
  inset:-82px;
  background:
    radial-gradient(circle at 50% 0, var(--yellow) 0 8px, transparent 9px),
    radial-gradient(circle at 87% 20%, var(--yellow) 0 8px, transparent 9px),
    radial-gradient(circle at 100% 55%, var(--yellow) 0 8px, transparent 9px),
    radial-gradient(circle at 13% 20%, var(--yellow) 0 8px, transparent 9px);
}
.chair{
  position:absolute;
  right:90px;
  bottom:42px;
  width:230px;
  height:180px;
  background:linear-gradient(135deg,#FFD84D,#F6B600);
  border-radius:70px 70px 44px 44px;
  box-shadow:0 18px 45px rgba(255,184,0,.26);
}
.chair:after{
  content:"";
  position:absolute;
  width:230px;
  height:24px;
  border-radius:99px;
  background:#F0B000;
  bottom:-12px;
  right:0;
}
.person{
  position:absolute;
  right:130px;
  bottom:92px;
  width:160px;
  height:210px;
}
.person .head{
  width:70px;
  height:70px;
  border-radius:50%;
  background:#F6C49A;
  margin:auto;
  position:relative;
}
.person .head:before{
  content:"";
  position:absolute;
  width:60px;
  height:25px;
  background:#1F2937;
  border-radius:30px 30px 12px 12px;
  top:-6px;
  right:8px;
}
.person .body{
  width:110px;
  height:120px;
  border-radius:34px;
  background:#2563EB;
  margin:-4px auto 0;
}
.person .laptop{
  position:absolute;
  width:130px;
  height:82px;
  background:#E5E7EB;
  border-radius:10px;
  bottom:10px;
  right:24px;
  transform:skew(-8deg);
  box-shadow:0 12px 25px rgba(15,23,42,.12);
}
.floating-card{
  position:absolute;
  background:white;
  border:1px solid var(--line);
  border-radius:14px;
  padding:12px 16px;
  box-shadow:var(--shadow2);
  font-size:13px;
  font-weight:700;
}
.card-a{top:86px;left:50px}
.card-b{top:176px;left:10px}
.card-c{top:250px;left:70px}

.category-strip{
  max-width:1280px;
  margin:0 auto 28px;
  padding:0 48px;
  display:grid;
  grid-template-columns:repeat(6,1fr);
  gap:12px;
}
.category-strip button{
  background:white;
  border:1px solid var(--line);
  border-radius:18px;
  padding:20px 12px;
  box-shadow:var(--shadow2);
  display:flex;
  flex-direction:column;
  gap:4px;
  align-items:center;
}
.category-strip span{font-size:28px}
.category-strip small{color:var(--muted)}

.two-columns{
  max-width:1280px;
  margin:0 auto;
  padding:20px 48px;
  display:grid;
  grid-template-columns:1fr 1.45fr;
  gap:24px;
}
.panel{
  background:white;
  border:1px solid rgba(229,231,235,.9);
  border-radius:24px;
  box-shadow:var(--shadow2);
  padding:24px;
}
.panel.wide{grid-column:span 2}
.section-head{
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:14px;
  margin-bottom:18px;
}
.section-head h2{margin:0;font-size:21px}
.section-head button{
  border:0;
  background:transparent;
  color:var(--blue2);
  font-weight:800;
}
.freelancer-grid{
  display:grid;
  grid-template-columns:repeat(2,1fr);
  gap:14px;
}
.freelancer-card{
  background:white;
  border:1px solid var(--line);
  border-radius:18px;
  padding:18px;
  text-align:center;
}
.freelancer-card p{margin:6px 0;color:var(--muted)}
.freelancer-card span{display:block;color:#F59E0B;font-weight:800}
.freelancer-card small{display:block;margin:8px 0 14px;color:#475569}
.avatar{
  width:42px;
  height:42px;
  border-radius:50%;
  background:linear-gradient(135deg,#E2E8F0,#FFF1B8);
  display:inline-flex;
  align-items:center;
  justify-content:center;
  font-weight:900;
  color:var(--navy);
  position:relative;
}
.avatar:after{
  content:"";
  position:absolute;
  width:10px;
  height:10px;
  border-radius:50%;
  background:#22C55E;
  bottom:0;
  left:2px;
  border:2px solid white;
}
.avatar.big{width:66px;height:66px;font-size:24px}
.avatar.huge{width:126px;height:126px;font-size:42px;border:5px solid rgba(255,255,255,.8)}

.service-grid{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:18px;
}
.compact-grid{grid-template-columns:repeat(2,1fr)}
.service-card{
  overflow:hidden;
  border:1px solid var(--line);
  border-radius:18px;
  background:white;
  box-shadow:0 10px 20px rgba(15,23,42,.04);
}
.service-img{
  height:134px;
  background:linear-gradient(135deg,#0B1324,#1E3A8A);
  color:#FFD84D;
  display:flex;
  align-items:center;
  justify-content:center;
  font-weight:900;
  position:relative;
}
.service-img button{
  position:absolute;
  top:10px;
  left:10px;
  border:0;
  background:white;
  border-radius:50%;
  width:32px;
  height:32px;
}
.service-body{padding:14px}
.service-body small{color:var(--muted)}
.service-body h3{font-size:15px;margin:8px 0 14px}
.card-row{
  display:flex;
  justify-content:space-between;
  gap:10px;
  font-size:13px;
}
.card-row b{white-space:nowrap}

.how-section{
  max-width:1280px;
  margin:0 auto;
  padding:34px 48px;
  text-align:center;
}
.how-section h2{font-size:30px}
.how-grid{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:24px;
}
.how-card{
  border-radius:22px;
  padding:24px;
  text-align:right;
}
.how-card.blue{background:#EFF6FF}
.how-card.yellow{background:#FFF7D6}
.how-card div{
  background:white;
  border-radius:16px;
  padding:16px;
  margin-top:12px;
  font-weight:700;
}
.how-card b{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  width:32px;
  height:32px;
  border-radius:50%;
  background:var(--yellow);
  margin-left:10px;
}
.trust-strip{
  max-width:1280px;
  margin:22px auto 60px;
  padding:24px 48px;
  display:grid;
  grid-template-columns:repeat(5,1fr);
  gap:0;
  background:white;
  border:1px solid var(--line);
  border-radius:22px;
  box-shadow:var(--shadow2);
}
.trust-strip div{
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:5px;
  border-left:1px solid var(--line);
}
.trust-strip div:last-child{border-left:0}
.trust-strip small{color:var(--muted)}

.app-shell{
  min-height:100vh;
  display:grid;
  grid-template-columns:250px minmax(0,1fr);
  background:var(--bg);
  direction:ltr;
}
.sidebar{
  direction:rtl;
  background:white;
  border-right:1px solid var(--line);
  padding:24px 18px;
  position:sticky;
  top:0;
  height:100vh;
  overflow:auto;
}
.side-logo{margin-bottom:24px}
.side-logo .logo{font-size:34px}
.side-cta{
  width:100%;
  height:48px;
  background:linear-gradient(135deg,var(--yellow),var(--yellow2));
  border:0;
  border-radius:12px;
  font-weight:900;
  margin-bottom:18px;
}
.side-nav{
  display:flex;
  flex-direction:column;
  gap:6px;
}
.side-link{
  border:0;
  background:transparent;
  color:#475569;
  display:grid;
  grid-template-columns:28px 1fr auto;
  align-items:center;
  gap:8px;
  padding:13px 12px;
  border-radius:14px;
  text-align:right;
  font-weight:700;
}
.side-link.active{
  background:#FFF4CB;
  color:#9A6500;
  box-shadow:inset -4px 0 0 var(--yellow2);
}
.side-link b{
  min-width:24px;
  height:24px;
  background:#DBEAFE;
  color:#1D4ED8;
  border-radius:50%;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:12px;
}
.pro-card{
  margin-top:24px;
  padding:18px;
  border-radius:18px;
  background:linear-gradient(145deg,#0B1324,#102A56);
  color:white;
}
.pro-title{
  font-size:20px;
  font-weight:900;
}
.pro-title span{
  background:var(--yellow);
  color:var(--navy);
  padding:2px 8px;
  border-radius:8px;
  font-size:12px;
}
.pro-card p,.help-card p{color:#CBD5E1;font-size:13px}
.pro-card li{margin:8px 0;color:#DCFCE7}
.pro-card button,.help-card button{
  width:100%;
  height:40px;
  border-radius:10px;
  border:1px solid rgba(255,255,255,.28);
  background:var(--yellow);
  font-weight:900;
}
.help-card{
  margin-top:16px;
  text-align:center;
  background:white;
  border:1px solid var(--line);
  border-radius:18px;
  padding:18px;
}
.help-card p{color:var(--muted)}
.help-icon{font-size:34px}

.workspace{
  direction:rtl;
  min-width:0;
}
.dash-header{
  height:78px;
  background:white;
  border-bottom:1px solid var(--line);
  display:grid;
  grid-template-columns:minmax(220px,420px) auto auto auto;
  align-items:center;
  gap:22px;
  padding:0 32px;
  position:sticky;
  top:0;
  z-index:30;
}
.dash-search{
  height:48px;
  background:white;
  border:1px solid var(--line);
  border-radius:14px;
  display:flex;
  align-items:center;
  gap:10px;
  padding:0 14px;
}
.dash-search input{
  border:0;
  outline:0;
  flex:1;
  background:transparent;
}
.dash-icons{
  display:flex;
  gap:10px;
}
.dash-icons button{
  border:0;
  background:white;
  font-weight:800;
  position:relative;
}
.notification-dot:after{
  content:"5";
  position:absolute;
  top:-8px;
  right:-8px;
  width:18px;
  height:18px;
  background:red;
  color:white;
  border-radius:50%;
  font-size:11px;
}
.mini-user{
  display:flex;
  align-items:center;
  gap:10px;
}
.mini-user div:first-child{
  display:flex;
  flex-direction:column;
  text-align:left;
}
.mini-user small{color:var(--muted)}
.workspace-content{
  padding:28px 32px 50px;
}

.client-top{
  display:grid;
  grid-template-columns:1fr 390px;
  gap:24px;
}
.welcome-card{
  background:white;
  border:1px solid var(--line);
  border-radius:24px;
  padding:26px;
  display:grid;
  grid-template-columns:240px 1fr;
  gap:24px;
  align-items:center;
  box-shadow:var(--shadow2);
}
.welcome-art{
  height:170px;
  border-radius:18px;
  background:linear-gradient(135deg,#FFF6CC,#FFFFFF);
  position:relative;
}
.small-person{
  width:90px;
  height:120px;
  border-radius:40px 40px 20px 20px;
  background:#2563EB;
  position:absolute;
  bottom:16px;
  right:70px;
}
.small-person:before{
  content:"";
  position:absolute;
  width:54px;
  height:54px;
  border-radius:50%;
  background:#F2C19A;
  top:-42px;
  right:18px;
}
.welcome-card h1{margin:0;font-size:27px}
.welcome-card p{color:var(--muted)}
.quick-tags{
  display:flex;
  gap:14px;
  flex-wrap:wrap;
}
.quick-tags button{
  background:white;
  border:1px solid var(--line);
  border-radius:12px;
  padding:12px 20px;
  font-weight:800;
}
.wallet-card{
  background:linear-gradient(145deg,#0B1324,#1E3A8A);
  color:white;
  border-radius:24px;
  padding:28px;
  box-shadow:var(--shadow);
}
.wallet-card h2{font-size:30px}
.wallet-card div{display:flex;gap:12px;margin-top:22px}

.stats-grid{
  margin-top:24px;
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:18px;
}
.stat-card{
  background:white;
  border:1px solid var(--line);
  border-radius:20px;
  padding:24px;
  box-shadow:var(--shadow2);
  display:flex;
  justify-content:space-between;
  align-items:center;
}
.stat-card p{margin:0;color:#475569}
.stat-card h3{font-size:30px;margin:8px 0;color:var(--navy)}
.stat-card small{color:var(--muted)}
.stat-icon{
  width:58px;
  height:58px;
  border-radius:50%;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:26px;
}
.stat-icon.yellow{background:#FFF4C4}
.stat-icon.blue{background:#DBEAFE}
.stat-icon.green{background:#DCFCE7}
.stat-icon.purple{background:#EDE9FE}

.dashboard-grid{
  margin-top:24px;
  display:grid;
  grid-template-columns:1.2fr .9fr;
  gap:22px;
}
.client-grid{
  grid-template-columns:1.5fr .85fr;
}
.chart-panel{min-height:360px}
.chart{
  width:100%;
  height:260px;
}
.chart line{
  stroke:#E5E7EB;
  stroke-width:2;
}
.chart polyline{
  fill:none;
  stroke-width:5;
  stroke-linecap:round;
  stroke-linejoin:round;
}
.line-blue{stroke:#1D4ED8}
.line-yellow{stroke:#FBBF24}
.chart-summary{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:12px;
  color:#334155;
}
.chart-summary b{
  background:#F8FAFC;
  border-radius:12px;
  padding:12px;
}
.level-card{
  position:relative;
}
.level-badge{
  position:absolute;
  left:30px;
  top:30px;
  width:86px;
  height:86px;
  border-radius:28px;
  background:linear-gradient(135deg,#1E3A8A,#0B1324);
  color:white;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:44px;
  font-weight:900;
  box-shadow:var(--shadow);
}
.level-card h1{font-size:34px}
.level-card p{color:var(--muted)}
.level-progress{
  height:13px;
  background:#EEF2F7;
  border-radius:99px;
  overflow:hidden;
  margin:28px 0 14px;
}
.level-progress i{
  height:100%;
  display:block;
  border-radius:99px;
  background:linear-gradient(90deg,var(--yellow),var(--yellow2));
}
.project-cards{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:14px;
}
.project-card{
  border:1px solid var(--line);
  border-radius:18px;
  padding:16px;
}
.project-card > button:first-child{
  float:left;
  border:0;
  background:transparent;
}
.project-card h3{font-size:15px}
.project-card p,.project-card small{color:var(--muted)}
.simple-table{
  display:flex;
  flex-direction:column;
  gap:12px;
}
.simple-table div{
  display:grid;
  grid-template-columns:1fr auto auto;
  gap:12px;
  align-items:center;
  border-bottom:1px solid var(--line);
  padding-bottom:12px;
}
.simple-table button,.table-row button{
  border:1px solid var(--line);
  background:white;
  border-radius:9px;
  padding:7px 14px;
}
.badge{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  padding:7px 12px;
  border-radius:999px;
  font-size:12px;
  font-weight:800;
  background:#F1F5F9;
}
.badge.blue{background:#DBEAFE;color:#1D4ED8}
.badge.orange{background:#FEF3C7;color:#B45309}
.badge.green{background:#DCFCE7;color:#15803D}
.badge.red{background:#FEE2E2;color:#DC2626}
.notice-list{
  display:flex;
  flex-direction:column;
  gap:10px;
}
.notice{
  display:flex;
  gap:12px;
  align-items:flex-start;
  padding:12px;
  border-bottom:1px solid #F1F5F9;
}
.notice p{margin:0}
.notice small{display:block;color:var(--muted);margin-top:4px}
.wallet-mini h3{color:#059669;font-size:24px}
.wallet-mini h4{color:#EA580C;font-size:20px}

.table{
  display:flex;
  flex-direction:column;
}
.table-head,.table-row{
  display:grid;
  grid-template-columns:1.3fr 1fr .9fr 1fr 1fr .6fr;
  gap:12px;
  align-items:center;
  padding:14px 0;
  border-bottom:1px solid #F1F5F9;
}
.table-head{
  color:#64748B;
  font-weight:800;
  font-size:13px;
}
.tiny-avatar{
  width:28px;
  height:28px;
  border-radius:50%;
  background:#E2E8F0;
  display:inline-flex;
  align-items:center;
  justify-content:center;
  margin-left:8px;
  font-weight:900;
}
.progress{
  display:block;
  height:8px;
  background:#E5E7EB;
  border-radius:99px;
  overflow:hidden;
}
.progress i{
  display:block;
  height:100%;
  background:var(--yellow2);
  border-radius:99px;
}
.small-freelancers{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:12px;
}
.small-freelancers .freelancer-card{
  padding:12px;
}
.ranking{
  display:flex;
  flex-direction:column;
  gap:14px;
}
.ranking li{
  display:flex;
  justify-content:space-between;
  border-bottom:1px solid #F1F5F9;
  padding-bottom:10px;
  font-weight:800;
}
.ranking span{color:var(--muted);font-size:13px}

.profile-hero{
  background:linear-gradient(135deg,#0B1324,#1E3A8A);
  color:white;
  border-radius:24px 24px 0 0;
  padding:38px;
  display:grid;
  grid-template-columns:auto 1fr auto;
  gap:26px;
  align-items:center;
}
.profile-hero h1{font-size:30px;margin:0 0 8px}
.profile-hero p{margin:0 0 8px}
.profile-hero small{color:#CBD5E1}
.profile-badges{
  margin-top:22px;
  display:flex;
  gap:12px;
  flex-wrap:wrap;
}
.profile-badges span{
  background:rgba(255,255,255,.11);
  border:1px solid rgba(255,255,255,.14);
  padding:8px 14px;
  border-radius:999px;
  color:#FDE68A;
  font-weight:800;
}
.profile-actions{
  display:flex;
  gap:12px;
}
.tabs{
  background:white;
  border:1px solid var(--line);
  border-top:0;
  border-radius:0 0 18px 18px;
  padding:0 24px;
  display:flex;
  gap:24px;
  margin-bottom:22px;
}
.tabs button{
  border:0;
  background:transparent;
  padding:18px 8px;
  font-weight:800;
  color:#475569;
}
.tabs button.active{
  color:var(--navy);
  box-shadow:inset 0 -3px 0 var(--yellow2);
}
.profile-grid{grid-template-columns:1.3fr .7fr}
.bio{line-height:2;color:#475569}
.skill-tags{
  display:flex;
  flex-wrap:wrap;
  gap:10px;
}
.skill-tags span{
  background:#F1F5F9;
  padding:8px 14px;
  border-radius:10px;
  color:#475569;
}
.info-list{
  display:flex;
  flex-direction:column;
  gap:12px;
}
.info-list p{
  margin:0;
  display:flex;
  justify-content:space-between;
  gap:12px;
  color:#475569;
}
.info-list b{color:#334155}
.green-text{color:#16A34A!important;font-weight:800}
.language-row{
  margin:18px 0;
}
.language-row span,.language-row b{display:inline-block;margin-left:10px}
.language-row i{
  display:block;
  height:8px;
  background:#E5E7EB;
  border-radius:99px;
  overflow:hidden;
  margin-top:8px;
}
.language-row em{
  display:block;
  height:100%;
  background:var(--yellow2);
  border-radius:99px;
}
.review{
  border-bottom:1px solid #F1F5F9;
  padding:12px 0;
}
.review span{color:#F59E0B;margin-right:12px}
.review p{color:var(--muted)}
.certificate{
  display:grid;
  grid-template-columns:60px 1fr;
  gap:8px;
  border-bottom:1px solid #F1F5F9;
  padding:12px 0;
}
.certificate small{grid-column:2;color:var(--muted)}

.messages-layout{
  display:grid;
  grid-template-columns:320px minmax(0,1fr) 330px;
  gap:20px;
}
.conversation-list,.chat-panel,.chat-info{
  background:white;
  border:1px solid var(--line);
  border-radius:22px;
  box-shadow:var(--shadow2);
  padding:20px;
}
.local{height:44px;margin-bottom:14px}
.message-tabs{
  display:flex;
  gap:10px;
  margin-bottom:14px;
}
.message-tabs button{
  border:0;
  background:#F8FAFC;
  padding:8px 12px;
  border-radius:999px;
  font-weight:800;
  color:#475569;
}
.message-tabs button.active{
  background:#FFF4CB;
  color:#B45309;
}
.conversation{
  width:100%;
  display:grid;
  grid-template-columns:auto 1fr auto;
  gap:12px;
  align-items:center;
  text-align:right;
  border:0;
  border-bottom:1px solid #F1F5F9;
  background:white;
  padding:14px 10px;
  border-radius:14px;
}
.conversation.active{background:#FFF4CB}
.conversation small{display:block;color:var(--muted)}
.chat-head{
  display:grid;
  grid-template-columns:auto 1fr auto auto;
  gap:12px;
  align-items:center;
  border-bottom:1px solid var(--line);
  padding-bottom:16px;
}
.chat-head h2{margin:0}
.chat-head button,.square-btn{
  border:0;
  background:white;
  font-size:20px;
}
.order-bar{
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:18px 0;
  border-bottom:1px solid var(--line);
}
.order-bar small{display:block;color:var(--muted)}
.chat-body{
  min-height:520px;
  padding:20px 0;
  display:flex;
  flex-direction:column;
  gap:14px;
}
.day{
  align-self:center;
  background:#F1F5F9;
  color:#64748B;
  padding:6px 14px;
  border-radius:999px;
  font-size:12px;
}
.bubble{
  max-width:70%;
  padding:14px 18px;
  border-radius:18px;
  line-height:1.8;
}
.bubble small{display:block;color:#64748B;margin-top:6px}
.bubble.other{
  align-self:flex-start;
  background:white;
  border:1px solid var(--line);
}
.bubble.me{
  align-self:flex-end;
  background:#FFF4CB;
}
.file-bubble{
  width:270px;
  border:1px solid var(--line);
  border-radius:16px;
  padding:14px;
  background:white;
}
.file-bubble small{display:block;color:var(--muted)}
.chat-input{
  display:grid;
  grid-template-columns:1fr auto auto auto;
  gap:8px;
  border:1px solid var(--line);
  border-radius:18px;
  padding:10px;
}
.chat-input input{border:0;outline:0}
.chat-input button{
  border:0;
  background:white;
}
.chat-input .send{
  background:var(--yellow2);
  color:white;
  width:42px;
  height:42px;
  border-radius:12px;
}
.profile-mini{text-align:center}
.quick-actions{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:6px;
  margin:18px 0;
}
.quick-actions button{
  border:1px solid var(--line);
  background:white;
  border-radius:12px;
  padding:12px 6px;
}
.inner{
  box-shadow:none;
  padding:18px;
  margin-top:16px;
}
.file-row{
  display:flex;
  justify-content:space-between;
  padding:12px;
  border:1px solid var(--line);
  border-radius:12px;
  margin-top:10px;
}
.file-row span{color:var(--muted)}

.notifications-page{
  display:grid;
  grid-template-columns:1fr 330px;
  gap:24px;
}
.notifications-main h1{margin-bottom:0}
.notifications-main > p{color:var(--muted)}
.filter-pills{
  display:flex;
  flex-wrap:wrap;
  gap:12px;
  margin:24px 0;
}
.filter-pills button{
  border:1px solid var(--line);
  background:white;
  border-radius:12px;
  padding:10px 22px;
  font-weight:800;
}
.filter-pills button.active{
  background:#FFF4CB;
  border-color:#FFD84D;
  color:#B45309;
}
.notification-groups h3{margin:24px 0 12px}
.notification-row{
  background:white;
  border:1px solid var(--line);
  border-radius:18px;
  padding:18px;
  margin-bottom:12px;
  display:grid;
  grid-template-columns:auto 1fr auto;
  gap:16px;
  align-items:center;
}
.notification-row p{color:var(--muted)}
.notification-row button{
  border:0;
  background:transparent;
  color:var(--blue2);
  font-weight:900;
}
.blue-dot{
  width:8px;
  height:8px;
  border-radius:50%;
  background:#2563EB;
}
.notification-icon{
  width:58px;
  height:58px;
  border-radius:50%;
  background:#FFF4CB;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:26px;
}
.switch-line{
  display:grid;
  grid-template-columns:1fr auto;
  align-items:center;
  padding:14px 0;
  border-bottom:1px solid #F1F5F9;
}
.switch-line input{display:none}
.switch-line i{
  width:48px;
  height:27px;
  background:#CBD5E1;
  border-radius:999px;
  position:relative;
}
.switch-line i:before{
  content:"";
  position:absolute;
  width:21px;
  height:21px;
  background:white;
  border-radius:50%;
  top:3px;
  left:3px;
  transition:.2s;
}
.switch-line input:checked + i{
  background:var(--yellow2);
}
.switch-line input:checked + i:before{
  left:24px;
}
.type-list p{
  display:flex;
  justify-content:space-between;
  padding:10px;
  border-radius:12px;
}
.type-list p:first-child{background:#FFF4CB}
.type-list span{
  background:#E5E7EB;
  border-radius:50%;
  width:24px;
  height:24px;
  display:inline-flex;
  align-items:center;
  justify-content:center;
}

.settings-layout{
  display:grid;
  grid-template-columns:300px 1fr;
  gap:22px;
}
.settings-menu{
  display:flex;
  flex-direction:column;
  gap:8px;
}
.settings-menu button{
  display:grid;
  grid-template-columns:auto 1fr;
  gap:12px;
  text-align:right;
  border:0;
  background:white;
  border-radius:14px;
  padding:14px;
}
.settings-menu button.active{
  background:#FFF4CB;
  box-shadow:inset -4px 0 0 var(--yellow2);
}
.settings-menu small{display:block;color:var(--muted)}
.settings-main{
  display:flex;
  flex-direction:column;
  gap:22px;
}
.settings-profile{
  display:grid;
  grid-template-columns:1fr 230px;
  gap:28px;
}
.form-grid{
  display:grid;
  grid-template-columns:repeat(2,1fr);
  gap:14px;
}
.form-grid label{
  display:flex;
  flex-direction:column;
  gap:8px;
  font-weight:800;
  color:#334155;
}
input,select{
  height:48px;
  border:1px solid var(--line);
  border-radius:12px;
  padding:0 14px;
  background:white;
  outline:0;
}
.register-card > input,
.settings-grid input,
.settings-grid select,
.settings-grid label{
  width:100%;
  margin-bottom:12px;
}
.photo-edit{
  border-right:1px solid var(--line);
  display:flex;
  align-items:center;
  justify-content:center;
  gap:14px;
  flex-direction:column;
}
.photo-edit small{color:var(--muted)}
.settings-grid{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:22px;
}

.pricing-hero{
  text-align:center;
  padding:60px 24px 28px;
}
.pricing-hero h1{
  font-size:46px;
  margin:0;
}
.pricing-hero h1 span{color:var(--yellow2)}
.pricing-hero p{color:var(--muted);font-size:18px}
.billing-toggle{
  margin:24px auto 0;
  display:inline-flex;
  align-items:center;
  gap:12px;
  background:white;
  border:1px solid var(--line);
  border-radius:16px;
  padding:10px 16px;
  box-shadow:var(--shadow2);
}
.billing-toggle button{
  width:60px;
  height:30px;
  border:0;
  border-radius:999px;
  background:var(--yellow2);
  position:relative;
}
.billing-toggle i{
  position:absolute;
  top:4px;
  left:5px;
  width:22px;
  height:22px;
  border-radius:50%;
  background:white;
}
.billing-toggle b{
  background:#DCFCE7;
  color:#15803D;
  border-radius:999px;
  padding:3px 8px;
}
.pricing-cards{
  max-width:1050px;
  margin:30px auto 60px;
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:26px;
}
.plan-card{
  position:relative;
  background:white;
  border:1px solid var(--line);
  border-radius:24px;
  padding:30px;
  box-shadow:var(--shadow2);
}
.plan-card.hot{
  border-color:var(--yellow2);
  background:linear-gradient(180deg,#FFF9E8,#fff);
  transform:translateY(-12px);
}
.hot-label{
  position:absolute;
  top:0;
  left:0;
  background:var(--yellow2);
  padding:9px 18px;
  border-radius:0 0 16px 0;
  font-weight:900;
}
.plan-icon{
  width:64px;
  height:64px;
  background:#FFF4CB;
  border-radius:18px;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:30px;
}
.plan-card h1{font-size:40px}
.plan-card p,.plan-card small{color:var(--muted)}
.plan-card ul{
  padding:0;
  list-style:none;
  line-height:2.2;
}
.comparison{
  max-width:1050px;
  margin:0 auto 50px;
}
.compare-grid{
  display:grid;
  grid-template-columns:1.2fr repeat(3,1fr);
  border:1px solid var(--line);
  border-radius:16px;
  overflow:hidden;
}
.compare-grid > *{
  padding:14px;
  border-bottom:1px solid var(--line);
  border-left:1px solid var(--line);
  text-align:center;
}
.compare-grid b{
  background:#F8FAFC;
}

.register-page{
  min-height:100vh;
  background:var(--bg);
}
.register-layout{
  max-width:1180px;
  margin:0 auto;
  padding:44px 48px 70px;
  display:grid;
  grid-template-columns:.9fr 1.1fr;
  gap:70px;
  align-items:center;
}
.register-info h1{
  font-size:42px;
  margin:0;
}
.register-info h1 span{color:var(--yellow2)}
.register-info > p{
  color:#475569;
  font-size:18px;
  line-height:1.8;
}
.benefit{
  margin-top:22px;
  display:grid;
  grid-template-columns:1fr;
  gap:4px;
}
.benefit b{font-size:18px}
.benefit p{margin:0;color:var(--muted)}
.mini-illustration{
  margin-top:40px;
  height:190px;
  border-radius:28px;
  background:linear-gradient(135deg,#FFF4CB,#FFFFFF);
  display:flex;
  align-items:center;
  justify-content:center;
  gap:22px;
  box-shadow:var(--shadow2);
}
.sun-mini{
  width:90px;
  height:90px;
  border:16px solid var(--yellow);
  border-radius:50%;
  box-shadow:0 0 40px rgba(255,216,77,.7);
}
.mini-illustration span{font-weight:900;font-size:22px}
.register-card{
  background:white;
  border:1px solid var(--line);
  border-radius:28px;
  box-shadow:var(--shadow);
  padding:38px;
}
.register-card h2{text-align:center;font-size:30px;margin:0}
.register-card > p{text-align:center;color:var(--muted)}
.role-tabs{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:12px;
  margin:22px 0;
}
.role-tabs button{
  height:54px;
  border:1px solid var(--line);
  background:white;
  border-radius:12px;
  font-weight:900;
}
.role-tabs button.active{
  border-color:var(--yellow2);
  background:#FFF9E8;
  color:#B45309;
}
.check-line{
  display:flex;
  gap:10px;
  align-items:center;
  color:#475569;
  margin:18px 0;
}
.check-line input{height:auto}
.social-row{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:12px;
  margin-top:24px;
}
.social-row button{
  height:48px;
  border:1px solid var(--line);
  background:white;
  border-radius:12px;
  font-weight:800;
}

.market-hero{
  text-align:center;
  padding:56px 24px 30px;
}
.market-hero h1{font-size:44px;margin:0}
.market-hero p{color:var(--muted);font-size:18px}
.market-search{
  max-width:750px;
  margin:24px auto 0;
  display:grid;
  grid-template-columns:1fr auto;
  gap:12px;
}
.market-layout{
  max-width:1280px;
  margin:0 auto 60px;
  padding:0 48px;
  display:grid;
  grid-template-columns:280px 1fr;
  gap:24px;
}
.filters{
  background:white;
  border:1px solid var(--line);
  border-radius:24px;
  box-shadow:var(--shadow2);
  padding:24px;
  height:max-content;
  display:flex;
  flex-direction:column;
  gap:12px;
}
.filters label{font-weight:800}
.market-main{
  min-width:0;
}
.view-toggle{
  display:flex;
  gap:8px;
}
.view-toggle button{
  border:1px solid var(--line);
  background:white;
  border-radius:10px;
  padding:8px 12px;
  font-weight:800;
}
.view-toggle .active{
  background:var(--yellow);
}

.about-hero{
  max-width:1280px;
  margin:0 auto;
  padding:70px 48px;
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:60px;
  align-items:center;
}
.eyebrow{
  color:var(--yellow2)!important;
  font-weight:900;
}
.about-hero h1{
  font-size:46px;
  line-height:1.4;
  margin:0;
}
.about-hero p{
  color:#475569;
  line-height:2;
  font-size:18px;
}
.about-visual{
  height:420px;
  background:linear-gradient(135deg,#FFF9E8,#fff);
  border-radius:32px;
  position:relative;
  overflow:hidden;
}
.about-visual .sun-large{
  top:105px;
  right:calc(50% - 90px);
}
.orbit-card{
  position:absolute;
  background:white;
  border:1px solid var(--line);
  border-radius:16px;
  padding:14px 18px;
  box-shadow:var(--shadow2);
  font-weight:900;
}
.orbit-card.top{top:42px;right:180px}
.orbit-card.right{top:180px;left:34px}
.orbit-card.bottom{bottom:50px;right:170px}
.orbit-card.left{top:180px;right:34px}
.about-grid{
  max-width:1280px;
  margin:0 auto;
  padding:0 48px 40px;
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:22px;
}
.about-grid p{color:var(--muted);line-height:1.9}
.values{
  max-width:1280px;
  margin:0 auto 70px;
  padding:0 48px;
}
.values h2{text-align:center;font-size:34px}
.values-grid{
  display:grid;
  grid-template-columns:repeat(5,1fr);
  gap:18px;
}
.values-grid div{
  background:white;
  border:1px solid var(--line);
  border-radius:22px;
  padding:24px;
  text-align:center;
  box-shadow:var(--shadow2);
}
.values-grid b{display:block;margin:12px 0;font-size:18px}
.values-grid p{color:var(--muted);line-height:1.7}

@media (max-width:1100px){
  .public-nav{display:none}
  .hero,.two-columns,.about-hero,.register-layout,.client-top,.messages-layout,.notifications-page,.settings-layout,.market-layout{
    grid-template-columns:1fr;
  }
  .category-strip,.stats-grid,.pricing-cards,.trust-strip,.service-grid,.small-freelancers,.values-grid{
    grid-template-columns:repeat(2,1fr);
  }
  .dashboard-grid,.client-grid,.profile-grid{
    grid-template-columns:1fr;
  }
  .panel.wide{grid-column:auto}
  .app-shell{grid-template-columns:1fr}
  .sidebar{display:none}
  .dash-header{
    grid-template-columns:1fr;
    height:auto;
    padding:18px;
  }
}

@media (max-width:700px){
  .public-header{padding:0 18px}
  .header-actions .ghost,.lang{display:none}
  .hero,.two-columns,.about-hero,.register-layout,.market-layout,.how-section,.category-strip,.trust-strip,.values,.about-grid{
    padding-left:18px;
    padding-right:18px;
  }
  .hero-content h1,.about-hero h1,.pricing-hero h1{font-size:34px}
  .hero{grid-template-columns:1fr}
  .hero-art{height:320px}
  .category-strip,.stats-grid,.pricing-cards,.trust-strip,.service-grid,.compact-grid,.freelancer-grid,.how-grid,.values-grid,.about-grid,.form-grid,.settings-grid{
    grid-template-columns:1fr;
  }
  .profile-hero{
    grid-template-columns:1fr;
    text-align:center;
  }
  .table-head,.table-row{
    grid-template-columns:1fr;
  }
}
`;