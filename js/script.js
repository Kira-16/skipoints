/* ============================================
   SKI POINT OUTDOOR - PREMIUM JAVASCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // === Loader ===
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 1500);
    }

    // === Navbar Scroll Effect ===
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // === Mobile Menu Toggle ===
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }



    // === Status Widget ===
    const statusWidget = document.getElementById('statusWidget');
    const statusDot = document.getElementById('statusDot');
    const statusText = document.getElementById('statusText');

    if (statusWidget && statusDot && statusText) {
        fetch('js/piste_data.json')
            .then(res => res.json())
            .then(data => {
                const hasOpenItem = data.items && data.items.some(item => item.status === 'open');

                if (hasOpenItem) {
                    statusDot.classList.remove('closed');
                    statusDot.classList.add('open');
                    statusText.classList.remove('closed');
                    statusText.classList.add('open');
                    statusText.textContent = translations[currentLanguage]['status.open'] || 'AÇIK';
                } else {
                    statusDot.classList.remove('open');
                    statusDot.classList.add('closed');
                    statusText.classList.remove('open');
                    statusText.classList.add('closed');
                    statusText.textContent = translations[currentLanguage]['status.closed'] || 'KAPALI';
                }
            })
            .catch(err => {
                console.error('Status fetch error:', err);
            });
    }

    // === Initialize Language ===
    const savedLang = localStorage.getItem('selectedLanguage') || 'tr';
    setLanguage(savedLang);

    // === Scroll Reveal Animation ===
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe showcase section
    const showcaseSection = document.querySelector('.showcase-section');
    if (showcaseSection) {
        revealObserver.observe(showcaseSection);
    }
});

// === FAQ Toggle ===
window.toggleFaq = function (element) {
    // Close other open FAQs
    const allFaqs = document.querySelectorAll('.faq-item');
    allFaqs.forEach(faq => {
        if (faq !== element && faq.classList.contains('active')) {
            faq.classList.remove('active');
        }
    });

    element.classList.toggle('active');
};

// === Showcase Slider ===
let showcaseSlideIndex = 0;
const showcaseSlides = [
    {
        badge: { tr: 'PALANDÖKEN HAZIR', en: 'PALANDÖKEN READY', ru: 'ПАЛАНДЁКЕН ГОТОВ' },
        title: { tr: 'Zirvede Fark Yarat', en: 'Make a Difference at the Summit', ru: 'Создай разницу на вершине' },
        desc: { tr: 'Detaylı hazırlık ve uzmanlıkla şekillenen ekipmanlar, kayakta konfor ve akıcılığı bir araya getirir.', en: 'Equipment shaped by meticulous preparation and expertise brings together comfort and fluidity in skiing.', ru: 'Снаряжение, сформированное тщательной подготовкой и опытом, объединяет комфорт и плавность в катании.' },
        images: ['images/skier-1.png', 'images/skier-2.png']
    },
    {
        badge: { tr: 'SNOWBOARD TUTKUNLARI', en: 'SNOWBOARD PASSION', ru: 'СТРАСТЬ К СНОУБОРДУ' },
        title: { tr: 'Adrenalini Hisset', en: 'Feel the Adrenaline', ru: 'Почувствуй адреналин' },
        desc: { tr: 'En son model snowboard ekipmanlarıyla pistin tadını çıkarın. Profesyonel board ve botlarla özgürlüğü yaşayın.', en: 'Enjoy the slopes with the latest snowboard equipment. Experience freedom with professional boards and boots.', ru: 'Наслаждайтесь склонами с новейшим сноубордическим оборудованием. Испытайте свободу с профессиональными досками и ботинками.' },
        images: ['images/skier-3.png', 'images/skier-4.png']
    },
    {
        badge: { tr: 'PREMİUM EKİPMAN', en: 'PREMIUM EQUIPMENT', ru: 'ПРЕМИУМ СНАРЯЖЕНИЕ' },
        title: { tr: 'Kalite Farkını Yaşa', en: 'Experience the Quality Difference', ru: 'Почувствуй разницу в качестве' },
        desc: { tr: 'Yüksek kaliteli kayak takımları, kasklar ve gözlükler ile güvenliğinizi ön planda tutuyoruz.', en: 'We prioritize your safety with high-quality ski sets, helmets, and goggles.', ru: 'Мы делаем вашу безопасность приоритетом с высококачественными лыжными комплектами, шлемами и очками.' },
        images: ['images/equipment.png', 'images/helmet.png']
    }
];

window.nextShowcaseSlide = function () {
    showcaseSlideIndex = (showcaseSlideIndex + 1) % showcaseSlides.length;
    updateShowcaseSlide();
};

window.prevShowcaseSlide = function () {
    showcaseSlideIndex = (showcaseSlideIndex - 1 + showcaseSlides.length) % showcaseSlides.length;
    updateShowcaseSlide();
};

function updateShowcaseSlide() {
    const slide = showcaseSlides[showcaseSlideIndex];
    const lang = currentLanguage || 'tr';

    // Update text with fade effect
    const badge = document.querySelector('.showcase-badge');
    const title = document.querySelector('.showcase-title');
    const desc = document.querySelector('.showcase-desc');

    if (badge && title && desc) {
        badge.style.opacity = '0';
        title.style.opacity = '0';
        desc.style.opacity = '0';

        setTimeout(() => {
            badge.textContent = slide.badge[lang];
            title.textContent = slide.title[lang];
            desc.textContent = slide.desc[lang];
            badge.style.opacity = '1';
            title.style.opacity = '1';
            desc.style.opacity = '1';
        }, 200);
    }

    // Update images with fade effect
    const wrappers = document.querySelectorAll('.showcase-img-wrapper');
    wrappers.forEach((wrapper, index) => {
        const img = wrapper.querySelector('.showcase-img');
        if (img && slide.images[index]) {
            img.style.opacity = '0';
            setTimeout(() => {
                img.src = slide.images[index];
                img.style.opacity = '1';
            }, 200);
        }
    });
}

// === Translations ===
let currentLanguage = 'tr';

const translations = {
    tr: {
        // Navigation
        "nav.prices": "Fiyatlar",
        "nav.skipass": "Ski Pass",
        "nav.campaigns": "Kampanyalar",
        "nav.pisteStatus": "Pist Durumu",
        "nav.contact": "İletişim",

        // Status
        "status.header": "EJDER3200 DURUMU",
        "status.open": "AÇIK",
        "status.closed": "KAPALI",
        "status.check": "Detayları Gör",

        // Hero
        "hero.badge": "2025-2026 Sezonu Açık",
        "hero.line1": "Profesyonel Ekipman Kiralama",
        "hero.line2": "Kayağın Zirvesi",
        "hero.subtitle": "Ejder3200'de en kaliteli kayak ve snowboard ekipmanlarıyla unutulmaz bir kış deneyimi yaşayın.",
        "hero.cta": "Fiyatları Gör",
        "hero.whatsapp": "Hemen Rezervasyon",
        "hero.instagram": "Instagram",
        "hero.scroll": "Keşfet",

        // Showcase
        "showcase.badge": "PALANDÖKEN HAZIR",
        "showcase.title": "Zirvede Fark Yarat",
        "showcase.desc": "Detaylı hazırlık ve uzmanlıkla şekillenen ekipmanlar, kayakta konfor ve akıcılığı bir araya getirir.",

        // Pricing
        "pricing.title": "Ekipman Kiralama",
        "pricing.subtitle": "Profesyonel ekipmanlarla kayağın keyfini çıkarın",
        "pricing.dealBadge": "SEZONUN FIRSATI",
        "pricing.dealTitle": "Tam Set Paket",
        "pricing.dealDesc": "Kayak/Snowboard + Kıyafet + Kask + Gözlük + Baton",
        "pricing.perDay": "/ gün",
        "pricing.dealCta": "Hemen Kirala",
        "pricing.listTitle": "Detaylı Fiyat Listesi",
        "pricing.equipmentTitle": "Ekipman",
        "pricing.clothingTitle": "Kıyafet & Aksesuar",
        "pricing.skiSet": "Kayak + Bot",
        "pricing.snowboardSet": "Snowboard + Bot",
        "pricing.skiOnly": "Sadece Kayak",
        "pricing.snowboardOnly": "Sadece Snowboard",
        "pricing.skiBoot": "Kayak Botu",
        "pricing.snowboardBoot": "Snowboard Botu",
        "pricing.jacket": "Mont",
        "pricing.pants": "Pantolon",
        "pricing.helmet": "Kask",
        "pricing.goggles": "Gözlük",
        "pricing.poles": "Baton",

        // Skipass
        "skipass.title": "Skipass Ücretleri",
        "skipass.subtitle": "Ejder3200 resmi lift ücretleri",
        "skipass.type": "Tur Tipi",
        "skipass.price": "Fiyat",
        "skipass.single": "Tek Çıkış",
        "skipass.daily": "Günlük Sınırsız",
        "skipass.night": "Gece Kayağı",
        "skipass.note": "Kart ücreti 200 ₺ olup fiyatlara dahil değildir. Fiyatlar Ejder3200 tarafından belirlenmekte olup değişiklik gösterebilir.",
        "skipass.details": "Tüm Detayları Gör",

        // Campaigns
        "campaigns.title": "Kampanyalar",
        "campaigns.subtitle": "Özel fırsatlardan yararlanın",
        "campaigns.dealBadge": "FIRSAT",
        "campaigns.earlyTitle": "Erken Rezervasyon",
        "campaigns.earlyDesc": "Web sitemize özel rezervasyonlarda ekipman kiralamalarında <span class='campaign-highlight'>%20 İNDİRİM</span> kazanın.",
        "campaigns.studentBadge": "ÖĞRENCİ",
        "campaigns.studentTitle": "Öğrencilere Özel",
        "campaigns.studentDesc": "Tüm öğrencilere kayak ekipman kiralama işlemlerinde <span class='campaign-highlight'>%10 İNDİRİM</span> fırsatı.",
        "campaigns.contact": "Bilgi Al",
        "time.hours": "Saat",
        "time.minutes": "Dk",
        "time.seconds": "Sn",

        // Reviews
        "reviews.title": "Müşteri Yorumları",
        "reviews.subtitle": "Misafirlerimiz ne diyor?",
        "reviews.r1": "\"Mekân gerçekten çok temizdi. Kıyafetler son derece temiz ve düzenliydi. Çalışanlar aşırı ilgiliydi. Ekipmanlar hem kaliteli hem de tertemizdi. Ayrıca eşyalarınızı bırakabileceğiniz dolapların olması da büyük bir artı. Gönül rahatlığıyla tavsiye ederim.\"",
        "reviews.r2": "\"Kaliteli hizmet. Kabinlerde üstünüzü değiştirip size özel dolaplara eşyalarınızı koyabilirsiniz ayrıca merkezi, kolay ulaşılabilir bir yerde.\"",
        "reviews.r3": "\"İlk kez kayak yapacak biri olarak çok memnun kaldım. Ekipmanlar kaliteli, beden ve ayar konusunda çok yardımcı oldular. İlgi, alaka ve samimiyet için teşekkür ederim.\"",

        // FAQ
        "faq.title": "Sıkça Sorulan Sorular",
        "faq.q1": "Ekipmanlarınız yeni mi?",
        "faq.a1": "Evet, tüm kayak ve snowboard ekipmanlarımız her sezon yenilenmekte ve her kiralama sonrası profesyonel bakımdan geçmektedir.",
        "faq.q2": "Önceden rezervasyon yapmalı mıyım?",
        "faq.a2": "Özellikle hafta sonları ve resmi tatillerde yoğunluk yaşanabildiği için web sitemiz veya WhatsApp üzerinden önceden rezervasyon yapmanızı tavsiye ederiz.",
        "faq.q3": "Kıyafet kiralıyor musunuz?",
        "faq.a3": "Evet; kayak montu, pantolonu, kask ve gözlük gibi tüm kıyafet ve aksesuarları mağazamızdan kiralayabilirsiniz. Eldivenler hijyen sebebiyle sadece satılmaktadır.",
        "faq.q4": "Kredi kartı geçerli mi?",
        "faq.a4": "Evet, mağazamızda tüm kredi kartları geçerlidir. Ayrıca temassız ödeme imkanımız da bulunmaktadır.",

        // Contact
        "contact.title": "İletişim",
        "contact.subtitle": "Bize ulaşın, hemen yardımcı olalım",
        "contact.phoneLabel": "Rezervasyon Hattı",
        "contact.availability": "Hatlar Açık (09:00 - 21:00)",
        "contact.call": "Şimdi Ara",
        "contact.whatsapp": "WhatsApp",
        "contact.addressLabel": "Adres",
        "contact.address": "Palandöken Kayak Merkezi, Erzurum",
        "contact.emailLabel": "E-posta",

        // Footer
        "footer.rights": "© 2024 Ski Point Outdoor. Tüm hakları saklıdır.",

        // Piste Page
        "pistePage.title": "Canlı Pist Durumu",
        "pistePage.subtitle": "Ejder3200 anlık pist ve lift verileri",
        "pistePage.all": "Tümü",
        "pistePage.lifts": "Teleferikler",
        "pistePage.runs": "Pistler",
        "pistePage.loading": "Veriler yükleniyor...",
        "pistePage.lastUpdate": "Son Güncelleme:",

        // Skipass Page
        "skipassPage.title": "Skipass Fiyatları",
        "skipassPage.subtitle": "Ejder3200 tarafından yayınlanan resmi fiyat listesi",
        "skipassPage.loading": "Fiyat listesi yükleniyor..."
    },
    en: {
        // Navigation
        "nav.prices": "Prices",
        "nav.skipass": "Ski Pass",
        "nav.campaigns": "Campaigns",
        "nav.pisteStatus": "Piste Status",
        "nav.contact": "Contact",

        // Status
        "status.header": "EJDER3200 STATUS",
        "status.open": "OPEN",
        "status.closed": "CLOSED",
        "status.check": "View Details",

        // Hero
        "hero.badge": "2025-2026 Season Open",
        "hero.line1": "Professional Equipment Rental",
        "hero.line2": "Peak of Skiing",
        "hero.subtitle": "Experience an unforgettable winter with the highest quality ski and snowboard equipment at Ejder3200.",
        "hero.cta": "View Prices",
        "hero.whatsapp": "Book Now",
        "hero.instagram": "Instagram",
        "hero.scroll": "Explore",

        // Showcase
        "showcase.badge": "PALANDÖKEN READY",
        "showcase.title": "Make a Difference at the Summit",
        "showcase.desc": "Equipment shaped by meticulous preparation and expertise brings together comfort and fluidity in skiing.",

        // Pricing
        "pricing.title": "Equipment Rental",
        "pricing.subtitle": "Enjoy skiing with professional equipment",
        "pricing.dealBadge": "SEASON'S BEST DEAL",
        "pricing.dealTitle": "Full Set Package",
        "pricing.dealDesc": "Ski/Snowboard + Clothing + Helmet + Goggles + Poles",
        "pricing.perDay": "/ day",
        "pricing.dealCta": "Rent Now",
        "pricing.listTitle": "Detailed Price List",
        "pricing.equipmentTitle": "Equipment",
        "pricing.clothingTitle": "Clothing & Accessories",
        "pricing.skiSet": "Ski + Boots",
        "pricing.snowboardSet": "Snowboard + Boots",
        "pricing.skiOnly": "Ski Only",
        "pricing.snowboardOnly": "Snowboard Only",
        "pricing.skiBoot": "Ski Boots",
        "pricing.snowboardBoot": "Snowboard Boots",
        "pricing.jacket": "Jacket",
        "pricing.pants": "Pants",
        "pricing.helmet": "Helmet",
        "pricing.goggles": "Goggles",
        "pricing.poles": "Poles",

        // Skipass
        "skipass.title": "Skipass Prices",
        "skipass.subtitle": "Official Ejder3200 lift prices",
        "skipass.type": "Tour Type",
        "skipass.price": "Price",
        "skipass.single": "Single Exit",
        "skipass.daily": "Daily Unlimited",
        "skipass.night": "Night Skiing",
        "skipass.note": "Card fee is 200 ₺ and not included in prices. Prices are set by Ejder3200 and subject to change.",
        "skipass.details": "View All Details",

        // Campaigns
        "campaigns.title": "Campaigns",
        "campaigns.subtitle": "Take advantage of special offers",
        "campaigns.dealBadge": "DEAL",
        "campaigns.earlyTitle": "Early Booking",
        "campaigns.earlyDesc": "Get <span class='campaign-highlight'>20% OFF</span> on equipment rentals for online reservations.",
        "campaigns.studentBadge": "STUDENT",
        "campaigns.studentTitle": "Student Special",
        "campaigns.studentDesc": "<span class='campaign-highlight'>10% OFF</span> on equipment rentals for all students.",
        "campaigns.contact": "Get Info",
        "time.hours": "Hrs",
        "time.minutes": "Min",
        "time.seconds": "Sec",

        // Reviews
        "reviews.title": "Customer Reviews",
        "reviews.subtitle": "What our guests say",
        "reviews.r1": "\"The place was really clean. The clothes were extremely clean and organized. The staff was extremely attentive. The equipment was both high quality and spotless. Having lockers to leave your belongings is also a big plus. I recommend it with peace of mind.\"",
        "reviews.r2": "\"Quality service. You can change in cabins and put your belongings in private lockers. It is also in a central, easily accessible location.\"",
        "reviews.r3": "\"As a first-time skier, I was very satisfied. The equipment was high quality, they were very helpful with sizing and adjustments. Thank you for the interest and sincerity.\"",

        // FAQ
        "faq.title": "Frequently Asked Questions",
        "faq.q1": "Is your equipment new?",
        "faq.a1": "Yes, all our ski and snowboard equipment is renewed every season and undergoes professional maintenance after each rental.",
        "faq.q2": "Should I book in advance?",
        "faq.a2": "We recommend booking in advance via our website or WhatsApp, especially on weekends and public holidays due to high demand.",
        "faq.q3": "Do you rent clothing?",
        "faq.a3": "Yes; you can rent ski jackets, pants, helmets, and goggles from our shop. Gloves are only for sale due to hygiene reasons.",
        "faq.q4": "Is credit card accepted?",
        "faq.a4": "Yes, all credit cards are accepted in our shop. We also have contactless payment options.",

        // Contact
        "contact.title": "Contact",
        "contact.subtitle": "Reach out to us, we're here to help",
        "contact.phoneLabel": "Reservation Line",
        "contact.availability": "Lines Open (09:00 - 21:00)",
        "contact.call": "Call Now",
        "contact.whatsapp": "WhatsApp",
        "contact.addressLabel": "Address",
        "contact.address": "Palandöken Ski Center, Erzurum",
        "contact.emailLabel": "E-mail",

        // Footer
        "footer.rights": "© 2024 Ski Point Outdoor. All rights reserved.",

        // Piste Page
        "pistePage.title": "Live Piste Status",
        "pistePage.subtitle": "Real-time Ejder3200 piste and lift data",
        "pistePage.all": "All",
        "pistePage.lifts": "Cable Cars",
        "pistePage.runs": "Runs",
        "pistePage.loading": "Loading data...",
        "pistePage.lastUpdate": "Last Update:",

        // Skipass Page
        "skipassPage.title": "Skipass Prices",
        "skipassPage.subtitle": "Official price list published by Ejder3200",
        "skipassPage.loading": "Loading price list..."
    },
    ru: {
        // Navigation
        "nav.prices": "Цены",
        "nav.skipass": "Ски-пасс",
        "nav.campaigns": "Акции",
        "nav.pisteStatus": "Статус трасс",
        "nav.contact": "Контакты",

        // Status
        "status.header": "СТАТУС EJDER3200",
        "status.open": "ОТКРЫТО",
        "status.closed": "ЗАКРЫТО",
        "status.check": "Подробнее",

        // Hero
        "hero.badge": "Сезон 2025-2026 открыт",
        "hero.line1": "Профессиональный прокат снаряжения",
        "hero.line2": "Вершина катания",
        "hero.subtitle": "Незабываемые зимние впечатления с лучшим лыжным и сноубордическим оборудованием на Ejder3200.",
        "hero.cta": "Смотреть цены",
        "hero.whatsapp": "Забронировать",
        "hero.instagram": "Instagram",
        "hero.scroll": "Исследовать",

        // Showcase
        "showcase.badge": "ПАЛАНДЁКЕН ГОТОВ",
        "showcase.title": "Создай разницу на вершине",
        "showcase.desc": "Снаряжение, сформированное тщательной подготовкой и опытом, объединяет комфорт и плавность в катании.",

        // Pricing
        "pricing.title": "Прокат снаряжения",
        "pricing.subtitle": "Наслаждайтесь катанием с профессиональным оборудованием",
        "pricing.dealBadge": "ЛУЧШЕЕ ПРЕДЛОЖЕНИЕ",
        "pricing.dealTitle": "Полный комплект",
        "pricing.dealDesc": "Лыжи/Сноуборд + Одежда + Шлем + Очки + Палки",
        "pricing.perDay": "/ день",
        "pricing.dealCta": "Арендовать",
        "pricing.listTitle": "Подробный прайс-лист",
        "pricing.equipmentTitle": "Снаряжение",
        "pricing.clothingTitle": "Одежда и аксессуары",
        "pricing.skiSet": "Лыжи + Ботинки",
        "pricing.snowboardSet": "Сноуборд + Ботинки",
        "pricing.skiOnly": "Только лыжи",
        "pricing.snowboardOnly": "Только сноуборд",
        "pricing.skiBoot": "Лыжные ботинки",
        "pricing.snowboardBoot": "Ботинки для сноуборда",
        "pricing.jacket": "Куртка",
        "pricing.pants": "Брюки",
        "pricing.helmet": "Шлем",
        "pricing.goggles": "Очки",
        "pricing.poles": "Палки",

        // Skipass
        "skipass.title": "Цены на ски-пасс",
        "skipass.subtitle": "Официальные цены подъёмников Ejder3200",
        "skipass.type": "Тип тура",
        "skipass.price": "Цена",
        "skipass.single": "Один подъём",
        "skipass.daily": "Дневной безлимит",
        "skipass.night": "Ночное катание",
        "skipass.note": "Стоимость карты 200 ₺ не включена в цены. Цены устанавливаются Ejder3200 и могут изменяться.",
        "skipass.details": "Все подробности",

        // Campaigns
        "campaigns.title": "Акции",
        "campaigns.subtitle": "Воспользуйтесь специальными предложениями",
        "campaigns.dealBadge": "АКЦИЯ",
        "campaigns.earlyTitle": "Раннее бронирование",
        "campaigns.earlyDesc": "Получите <span class='campaign-highlight'>СКИДКУ 20%</span> на прокат снаряжения при онлайн-бронировании.",
        "campaigns.studentBadge": "СТУДЕНТ",
        "campaigns.studentTitle": "Для студентов",
        "campaigns.studentDesc": "<span class='campaign-highlight'>СКИДКА 10%</span> на прокат снаряжения для всех студентов.",
        "campaigns.contact": "Узнать больше",
        "time.hours": "Час",
        "time.minutes": "Мин",
        "time.seconds": "Сек",

        // Reviews
        "reviews.title": "Отзывы клиентов",
        "reviews.subtitle": "Что говорят наши гости",
        "reviews.r1": "\"Место было действительно очень чистым. Одежда была исключительно чистой и аккуратной. Персонал был очень внимателен. Снаряжение качественное и безупречное. Наличие шкафчиков для вещей — большой плюс. Рекомендую со спокойной душой.\"",
        "reviews.r2": "\"Качественный сервис. Вы можете переодеться в кабинках и оставить вещи в личных шкафчиках. Также место находится в центре и легко доступно.\"",
        "reviews.r3": "\"Как новичок в лыжном спорте, я осталась очень довольна. Снаряжение качественное, очень помогли с подбором размера и настройкой. Спасибо за внимание и искренность.\"",

        // FAQ
        "faq.title": "Часто задаваемые вопросы",
        "faq.q1": "Ваше снаряжение новое?",
        "faq.a1": "Да, всё наше снаряжение обновляется каждый сезон и проходит профессиональное обслуживание после каждой аренды.",
        "faq.q2": "Нужно ли бронировать заранее?",
        "faq.a2": "Рекомендуем бронировать заранее через наш сайт или WhatsApp, особенно в выходные из-за высокого спроса.",
        "faq.q3": "Вы сдаёте одежду напрокат?",
        "faq.a3": "Да; можно арендовать куртки, брюки, шлемы и очки. Перчатки только продаются из гигиенических соображений.",
        "faq.q4": "Принимаете кредитные карты?",
        "faq.a4": "Да, принимаются все кредитные карты. Также доступна бесконтактная оплата.",

        // Contact
        "contact.title": "Контакты",
        "contact.subtitle": "Свяжитесь с нами, мы поможем",
        "contact.phoneLabel": "Линия бронирования",
        "contact.availability": "Работаем (09:00 - 21:00)",
        "contact.call": "Позвонить",
        "contact.whatsapp": "WhatsApp",
        "contact.addressLabel": "Адрес",
        "contact.address": "Горнолыжный центр Паландокен, Эрзурум",
        "contact.emailLabel": "Эл. почта",

        // Footer
        "footer.rights": "© 2024 Ski Point Outdoor. Все права защищены.",

        // Piste Page
        "pistePage.title": "Статус трасс онлайн",
        "pistePage.subtitle": "Данные о трассах Ejder3200 в реальном времени",
        "pistePage.all": "Все",
        "pistePage.lifts": "Подъёмники",
        "pistePage.runs": "Трассы",
        "pistePage.loading": "Загрузка...",
        "pistePage.lastUpdate": "Обновлено:",

        // Skipass Page
        "skipassPage.title": "Цены на ски-пасс",
        "skipassPage.subtitle": "Официальный прайс-лист Ejder3200",
        "skipassPage.loading": "Загрузка..."
    }
};

// === Set Language Function ===
window.setLanguage = function (lang) {
    currentLanguage = lang;
    localStorage.setItem('selectedLanguage', lang);

    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase() === lang) {
            btn.classList.add('active');
        }
    });

    // Translate elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    // Dispatch event for other scripts
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
};


