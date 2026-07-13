// ===================================
// SmartHire Landing Page JavaScript
// ===================================

// Translations Object (i18n)
const translations = {
    az: {
        // Meta
        meta_title: 'SmartHire - AI Dəstəkli Rekrutinq Platforması',
        meta_description: 'İşəqəbul prosesinizi süni intellektlə avtomatlaşdırın. CV analizi, uyğunluq skorları və avtomatik bildirişlər ilə 10 qat sürətləndirin.',

        // Navigation
        nav_features: 'Xüsusiyyətlər',
        nav_pricing: 'Qiymətləndirmə',
        nav_about: 'Haqqımızda',
        nav_contact: 'Əlaqə',
        nav_faq: 'Suallar',
        nav_login: 'Daxil Ol',
        nav_register: 'Qeydiyyat',

        // Hero Section
        hero_badge: 'AI ilə gücləndirilmiş',
        hero_title_1: 'İşəqəbul prosesinizi',
        hero_title_2: 'Süni İntellektlə',
        hero_title_3: '10 qat sürətləndirin',
        hero_description: 'SmartHire ilə CV-ləri avtomatik analiz edin, namizədləri intellektli uyğunluq skorları ilə sıralayın və bildirişləri avtomatlaşdırın. HR komandanızın vaxtını 80% qənaət edin.',
        hero_cta_primary: 'Pulsuz Sına',
        hero_cta_secondary: 'Demoya Bax',
        hero_trust: '500+ şirkət etibar edir',

        // Dashboard
        dashboard_candidates: 'Namizədlər',
        dashboard_interviews: 'Müsahibə',
        dashboard_match: 'Uyğunluq',
        kanban_new: 'Yeni',
        kanban_screening: 'Süzme',
        kanban_interview: 'Müsahibə',
        kanban_offer: 'Təklif',
        dashboard_chart: 'Analitik',
        float_notification_title: 'CV analiz edildi',
        float_notification_time: '2 saniyə əvvəl',

        // About Section
        about_badge: 'Haqqımızda',
        about_title_1: 'HR dünyasının',
        about_title_2: 'ən böyük problemini həll edirik',
        about_description_1: 'Hər il şirkətlər minlərlə CV-ni əllə analiz edir, yanlış namizədləri işə götürür və vaxt itirir. SmartHire bu prosesi avtomatlaşdıraraq HR komandalarını strateji işlərə yönəldir.',
        about_description_2: 'Missiyamız: Azərbayjan və region şirkətlərinə dünya səviyyəli işəqəbul texnologiyaları təqdim etmək və HR proseslərini şəffaf, sürətli və ədalətli etmək.',
        about_value_1_title: 'Dəqiq Uyğunluq',
        about_value_1_desc: 'AI 98% dəqiqliklə namizəd uyğunluğunu təyin edir',
        about_value_2_title: 'Vaxt Qənaəti',
        about_value_2_desc: 'İşəqəbul vaxtını 80% azaldır',

        // Features Section
        features_badge: 'Xüsusiyyətlər',
        features_title: 'İstədiyiniz Bütün HR Alətləri Bir Yerdə',
        features_subtitle: 'Süni intellekt və avtomatlaşdırma ilə işəqəbul prosesinizi optimallaşdırın',
        feature_1_title: 'AI CV Parser',
        feature_1_desc: 'Yüzlərlə PDF və Word formatlı CV-ləri saniyələr içində oxuyub strukturlaşdırır. Bacarıqları, təcrübəni və təhsili avtomatik çıxarır.',
        feature_2_title: 'Ağıllı Uyğunluq Skoru',
        feature_2_desc: 'Namizədləri vakansiya tələblərinə görə 100 ballıq skala ilə avtomatik xallayır. Ən uyğun namizədləri bir kliklə tapın.',
        feature_3_title: 'Avtomatlaşdırılmış Kanban',
        feature_3_desc: 'Namizədin mərhələsi dəyişdikdə avtomatik SMS və E-mail bildirişləri göndərir. Heç bir namizəd unudulmur.',
        feature_4_title: 'Avtomatik Bildirişlər',
        feature_4_desc: 'SMS və Email inteqrasiyası ilə namizədləri vaxtında məlumatlandırın. Müsahibə xatırlatmaları və status yeniləmələri avtomatik.',
        feature_5_title: 'Analitik Dashboard',
        feature_5_desc: 'Ətraflı hesabatlar və vizual qrafiklərlə işəqəbul prosesinizi izləyin. KPI-ları real-time ölçün və optimallaşdırın.',
        feature_6_title: 'Təhlükəsizlik',
        feature_6_desc: 'KVKK və GDPR qaydalarına tam uyğunluq. Məlumatlarınız şifrəli saxlanılır və müntəzəm təhlükəsizlik testləri keçirilir.',

        // Pricing Section
        pricing_badge: 'Qiymətləndirmə',
        pricing_title: 'Hər Büdcəyə Uyğun Planlar',
        pricing_subtitle: 'Hər ölçüdə şirkət üçün çevik və uyğun tarif planları.',
        pricing_monthly: 'Aylıq',
        pricing_yearly: 'İllik',
        pricing_save: '20% Qənaət',
        pricing_currency: '₼/ay',
        pricing_starter_name: 'Başlanğıc',
        pricing_starter_desc: 'Kiçik komandalar üçün',
        pricing_starter_feature_1: '3 aktiv vakansiya',
        pricing_starter_feature_2: '500 CV analizi/ay',
        pricing_starter_feature_3: '2 HR istifadəçisi',
        pricing_starter_feature_4: 'Email dəstək',
        pricing_pro_name: 'Peşəkar',
        pricing_pro_desc: 'Böyüyən komandalar üçün',
        pricing_pro_feature_1: '15 aktiv vakansiya',
        pricing_pro_feature_2: 'Limitsiz CV analizi',
        pricing_pro_feature_3: '10 HR istifadəçisi',
        pricing_pro_feature_4: 'SMS və Email bildirişləri',
        pricing_pro_feature_5: 'Prioritet dəstək',
        pricing_enterprise_name: 'Müəssisə',
        pricing_enterprise_desc: 'Böyük korporasiyalar üçün',
        pricing_enterprise_feature_1: 'Limitsiz vakansiya',
        pricing_enterprise_feature_2: 'Limitsiz hər şey',
        pricing_enterprise_feature_3: 'API inteqrasiyası',
        pricing_enterprise_feature_4: 'Xüsusi hesab müdiri',
        pricing_enterprise_feature_5: 'SLA zəmanəti',
        pricing_popular: 'Ən Populyar',
        pricing_custom: 'Fərdi',
        pricing_cta_start: 'İndi Başla',
        pricing_cta_contact: 'Bizimlə Əlaqə',

        // FAQ Section
        faq_badge: 'Tez-tez Soruşulan Suallar',
        faq_title: 'Suallarınız var? Cavablayaq',
        faq_q1: 'Məlumatlarım təhlükəsiz saxlanılır?',
        faq_a1: 'Bəli, məlumatlarınızı AWS serverlərində şifrəli şəkildə saxlayırıq. KVKK və GDPR qaydalarına tam uyğunluq təmin edirik. Bütün bağlantılar HTTPS ilə təhlükəsizdir və mütəmadi təhlükəsizlik testləri keçiririk.',
        faq_q2: 'Azərbaycan dili tam dəstəklənir?',
        faq_a2: 'Bəli! Platforma tamamilə Azərbaycan dilindədir. İnterface, CV analizi və bildirişlər azərbayjanca işləyir. Həmçinin ingilis və rus dilləri də dəstəklənir.',
        faq_q3: 'Abunəliyi istədiyim vaxta ləğv edə bilərəm?',
        faq_a3: 'Əlbəttə! Abunəliyi istənilən vaxt ləğv edə bilərsiniz. Heç bir gizli ödəniş və ya ceza yoxdur. Ləğv etdikdə cari ayın sonuna qədər platformaya tam giriş saxlanılır.',
        faq_q4: 'CV-lər necə analiz edilir?',
        faq_a4: 'AI CV-ləri təhlil edərək bacarıqları, təcrübəni, təhsili və digər məlumatları çıxarır. Sonra vakansiya tələbləri ilə uyğunluq skorunu hesablayır. Proses tam avtomatik və saniyələr içində baş verir.',
        faq_q5: 'Demo versiya var?',
        faq_a5: 'Bəli! 14 günlük pulsuz sınaq versiyası təqdim edirik. Heç bir kredit kartı tələb olunmur. Sınaq dövründə bütün xüsusiyyətlərə tam çıxış əldə edərsiniz.',

        // Contact Section
        contact_badge: 'Əlaqə',
        contact_title: 'Demo sifariş et və ya sual ver',
        contact_description: 'HR prosesinizi modernləşdirmək üçün ilk addımı atın. Komandamız sizinlə əlaqə saxlayacaq.',
        contact_email_title: 'E-mail',
        contact_phone_title: 'Telefon',
        contact_address_title: 'Ünvan',
        contact_address_value: 'Bakı, Azadlıq pr. 45, AF Business House',

        // Form
        form_name: 'Ad Soyad',
        form_company: 'Şirkət Adı',
        form_email: 'İş E-maili',
        form_phone: 'Telefon',
        form_message: 'Mesajınız',
        form_submit: 'Mesaj Göndər',
        form_password: 'Şifrə',
        form_remember: 'Məni xatırla',
        form_forgot: 'Şifrəni unutmusunuz?',
        form_login_submit: 'Daxil Ol',
        form_no_account: 'Hesabınız yoxdur?',
        form_register_link: 'Qeydiyyatdan keç',
        form_register_submit: 'Qeydiyyatdan Keç',
        form_have_account: 'Hesabınız var?',
        form_login_link: 'Daxil ol',
        form_forgot_desc: 'E-mail ünvanınızı daxil edin və bərpa linki göndərəcəyik.',
        form_forgot_submit: 'Bərpa Linki Göndər',
        form_back_login: 'Giriş səhifəsinə qayıt',
        form_verify_desc: 'Təsdiq kodu e-mailinizə göndərildi. 4 rəqəmli kodu daxil edin.',
        form_verify_submit: 'Təsdiqlə',
        form_verify_no_code: 'Kod gəlmədi?',
        form_verify_resend: 'Yenidən göndər',
        form_terms: '<a href="#" class="text-primary-500 hover:underline">Xidmət şərtləri</a> ilə razıyam',

        // Footer
        footer_description: 'AI dəstəkli rekrutinq platforması. HR proseslərinizi avtomatlaşdırın, düzgün namizədləri tapın.',
        footer_links_title: 'Faydalı Linklər',
        footer_privacy: 'Məxfilik Siyasəti',
        footer_terms: 'İstifadə Şərtləri',
        footer_newsletter_title: 'Bülleten',
        footer_newsletter_desc: 'HR trendləri və yeniliklər haqqında məlumat alın.',
        footer_copyright: '© 2024 SmartHire. Bütün hüquqlar qorunur.'
    },
    en: {
        // Meta
        meta_title: 'SmartHire - AI-Powered Recruitment Platform',
        meta_description: 'Automate your hiring process with AI. CV analysis, match scores, and automated notifications to speed up 10x.',

        // Navigation
        nav_features: 'Features',
        nav_pricing: 'Pricing',
        nav_about: 'About',
        nav_faq: 'Questions',
        nav_contact: 'Contact',
        nav_login: 'Log In',
        nav_register: 'Sign Up',

        // Hero Section
        hero_badge: 'AI-Powered',
        hero_title_1: 'Accelerate Your Hiring',
        hero_title_2: 'Process by 10x',
        hero_title_3: 'with Artificial Intelligence',
        hero_description: 'Automate CV analysis, rank candidates with intelligent match scores, and automate notifications. Save 80% of your HR team\'s time with SmartHire.',
        hero_cta_primary: 'Try Free',
        hero_cta_secondary: 'View Demo',
        hero_trust: 'Trusted by 500+ companies',

        // Dashboard
        dashboard_candidates: 'Candidates',
        dashboard_interviews: 'Interviews',
        dashboard_match: 'Match',
        kanban_new: 'New',
        kanban_screening: 'Screening',
        kanban_interview: 'Interview',
        kanban_offer: 'Offer',
        dashboard_chart: 'Analytics',
        float_notification_title: 'CV analyzed',
        float_notification_time: '2 seconds ago',

        // About Section
        about_badge: 'About Us',
        about_title_1: 'Solving HR\'s',
        about_title_2: 'Biggest Problem',
        about_description_1: 'Every year companies manually analyze thousands of CVs, hire wrong candidates, and waste time. SmartHire automates this process, freeing HR teams for strategic work.',
        about_description_2: 'Our mission: Provide world-class hiring technology to Azerbaijan and regional companies, making HR processes transparent, fast, and fair.',
        about_value_1_title: 'Precise Matching',
        about_value_1_desc: 'AI determines candidate fit with 98% accuracy',
        about_value_2_title: 'Time Savings',
        about_value_2_desc: 'Reduces hiring time by 80%',

        // Features Section
        features_badge: 'Features',
        features_title: 'All HR Tools You Need in One Place',
        features_subtitle: 'Optimize your hiring process with AI and automation',
        feature_1_title: 'AI CV Parser',
        feature_1_desc: 'Read and structure hundreds of PDF and Word CVs in seconds. Automatically extracts skills, experience, and education.',
        feature_2_title: 'Smart Match Score',
        feature_2_desc: 'Automatically scores candidates on a 100-point scale based on job requirements. Find the best matches with one click.',
        feature_3_title: 'Automated Kanban',
        feature_3_desc: 'Automatically sends SMS and Email notifications when candidate stage changes. No candidate is forgotten.',
        feature_4_title: 'Auto Notifications',
        feature_4_desc: 'Keep candidates informed with SMS and Email integration. Interview reminders and status updates are automatic.',
        feature_5_title: 'Analytics Dashboard',
        feature_5_desc: 'Track your hiring process with detailed reports and visual charts. Measure and optimize KPIs in real-time.',
        feature_6_title: 'Security',
        feature_6_desc: 'Full compliance with KVKK and GDPR regulations. Your data is encrypted and regular security tests are conducted.',

        // Pricing Section
        pricing_badge: 'Pricing',
        pricing_title: 'Plans for Every Budget',
        pricing_subtitle: 'From small startups to large corporations, find the perfect plan',
        pricing_monthly: 'Monthly',
        pricing_yearly: 'Annual',
        pricing_save: 'Save 20%',
        pricing_currency: '$/mo',
        pricing_starter_name: 'Starter',
        pricing_starter_desc: 'For small teams',
        pricing_starter_feature_1: '3 active jobs',
        pricing_starter_feature_2: '500 CV analyses/month',
        pricing_starter_feature_3: '2 HR users',
        pricing_starter_feature_4: 'Email support',
        pricing_pro_name: 'Professional',
        pricing_pro_desc: 'For growing teams',
        pricing_pro_feature_1: '15 active jobs',
        pricing_pro_feature_2: 'Unlimited CV analysis',
        pricing_pro_feature_3: '10 HR users',
        pricing_pro_feature_4: 'SMS and Email notifications',
        pricing_pro_feature_5: 'Priority support',
        pricing_enterprise_name: 'Enterprise',
        pricing_enterprise_desc: 'For large corporations',
        pricing_enterprise_feature_1: 'Unlimited jobs',
        pricing_enterprise_feature_2: 'Unlimited everything',
        pricing_enterprise_feature_3: 'API integration',
        pricing_enterprise_feature_4: 'Dedicated account manager',
        pricing_enterprise_feature_5: 'SLA guarantee',
        pricing_popular: 'Most Popular',
        pricing_custom: 'Custom',
        pricing_cta_start: 'Get Started',
        pricing_cta_contact: 'Contact Us',

        // FAQ Section
        faq_badge: 'FAQ',
        faq_title: 'Questions? Let\'s Answer',
        faq_q1: 'Is my data stored securely?',
        faq_a1: 'Yes, we store your data encrypted on AWS servers. We ensure full compliance with KVKK and GDPR regulations. All connections are secured with HTTPS and we conduct regular security tests.',
        faq_q2: 'Is Azerbaijani language fully supported?',
        faq_a2: 'Yes! The platform is fully in Azerbaijani. Interface, CV analysis, and notifications work in Azerbaijani. English and Russian languages are also supported.',
        faq_q3: 'Can I cancel my subscription anytime?',
        faq_a3: 'Absolutely! You can cancel your subscription anytime. No hidden fees or penalties. When cancelled, you retain full access until the end of the current month.',
        faq_q4: 'How are CVs analyzed?',
        faq_a4: 'AI analyzes CVs to extract skills, experience, education, and other information. It then calculates a match score against job requirements. The process is fully automatic and happens in seconds.',
        faq_q5: 'Is there a demo version?',
        faq_a5: 'Yes! We offer a 14-day free trial. No credit card required. You get full access to all features during the trial period.',

        // Contact Section
        contact_badge: 'Contact',
        contact_title: 'Request a Demo or Ask a Question',
        contact_description: 'Take the first step to modernize your HR. Our team will contact you.',
        contact_email_title: 'E-mail',
        contact_phone_title: 'Phone',
        contact_address_title: 'Address',
        contact_address_value: 'Baku, Azadliq Ave 45, AF Business House',

        // Form
        form_name: 'Full Name',
        form_company: 'Company Name',
        form_email: 'Work Email',
        form_phone: 'Phone',
        form_message: 'Your Message',
        form_submit: 'Send Message',
        form_password: 'Password',
        form_remember: 'Remember me',
        form_forgot: 'Forgot password?',
        form_login_submit: 'Log In',
        form_no_account: 'Don\'t have an account?',
        form_register_link: 'Sign up',
        form_register_submit: 'Sign Up',
        form_have_account: 'Have an account?',
        form_login_link: 'Log in',
        form_forgot_desc: 'Enter your email address and we\'ll send you a recovery link.',
        form_forgot_submit: 'Send Recovery Link',
        form_back_login: 'Back to login',
        form_verify_desc: 'A verification code has been sent to your email. Enter the 4-digit code.',
        form_verify_submit: 'Verify',
        form_verify_no_code: 'Didn\'t receive code?',
        form_verify_resend: 'Resend',
        form_terms: 'I agree to the <a href="#" class="text-primary-500 hover:underline">Terms of Service</a>',

        // Footer
        footer_description: 'AI-powered recruitment platform. Automate your HR processes and find the right candidates.',
        footer_links_title: 'Useful Links',
        footer_privacy: 'Privacy Policy',
        footer_terms: 'Terms of Service',
        footer_newsletter_title: 'Newsletter',
        footer_newsletter_desc: 'Get HR trends and updates.',
        footer_copyright: 'Â© 2024 SmartHire. All rights reserved.'
    }
};

// State
let currentLang = localStorage.getItem('smarthire-lang') || 'az';
let currentTheme = localStorage.getItem('smarthire-theme') || 'light';
let isYearlyPricing = false;

// DOM Elements
const html = document.documentElement;
const langDropdownBtn = document.getElementById('langDropdownBtn');
const langDropdown = document.getElementById('langDropdown');
const currentLangSpan = document.getElementById('currentLang');
const themeToggle = document.getElementById('themeToggle');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const authModal = document.getElementById('authModal');
const modalTitle = document.getElementById('modalTitle');
const contactForm = document.getElementById('contactForm');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguage();
    initMobileMenu();
    initPricingToggle();
    initAccordion();
    initOTPInputs();
    initContactForm();
    initScrollEffects();
    initFeatureCardEffects();
});

// Theme Functions
function initTheme() {
    if (currentTheme === 'dark' || (!currentTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        html.classList.add('dark');
        currentTheme = 'dark';
    }
    localStorage.setItem('smarthire-theme', currentTheme);

    themeToggle.addEventListener('click', toggleTheme);
}

function toggleTheme() {
    const isDark = html.classList.contains('dark');
    if (isDark) {
        html.classList.remove('dark');
        currentTheme = 'light';
    } else {
        html.classList.add('dark');
        currentTheme = 'dark';
    }
    localStorage.setItem('smarthire-theme', currentTheme);
}

// Language Functions
function initLanguage() {
    applyTranslations(currentLang);
    currentLangSpan.textContent = currentLang.toUpperCase();

    langDropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle('opacity-0');
        langDropdown.classList.toggle('invisible');
        langDropdown.classList.toggle('translate-y-2');
    });

    document.querySelectorAll('[data-lang]').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            changeLanguage(lang);
            langDropdown.classList.add('opacity-0', 'invisible', 'translate-y-2');
        });
    });

    document.addEventListener('click', (e) => {
        if (!langDropdown.contains(e.target) && !langDropdownBtn.contains(e.target)) {
            langDropdown.classList.add('opacity-0', 'invisible', 'translate-y-2');
        }
    });
}

function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('smarthire-lang', lang);
    currentLangSpan.textContent = lang.toUpperCase();
    applyTranslations(lang);
    document.documentElement.lang = lang === 'az' ? 'az' : 'en';
}

function applyTranslations(lang) {
    const trans = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (trans[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = trans[key];
            } else {
                el.innerHTML = trans[key];
            }
        }
    });
}

// Mobile Menu Functions
function initMobileMenu() {
    const menuIcon = document.getElementById('menuIcon');
    const closeIcon = document.getElementById('closeIcon');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        menuIcon.classList.toggle('hidden');
        closeIcon.classList.toggle('hidden');
    });

    document.querySelectorAll('#mobileMenu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
        });
    });
}

function initFeatureCardEffects() {
    document.querySelectorAll('.feature-card').forEach(card => {
        const updateGlowPosition = (event) => {
            const rect = card.getBoundingClientRect();
            const x = ((event.clientX - rect.left) / rect.width) * 100;
            const y = ((event.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--mouse-x', `${x}%`);
            card.style.setProperty('--mouse-y', `${y}%`);
        };

        card.addEventListener('mousemove', updateGlowPosition);
        card.addEventListener('mouseenter', updateGlowPosition);
        card.addEventListener('pointermove', updateGlowPosition);
        card.addEventListener('pointerenter', updateGlowPosition);
        card.addEventListener('mouseleave', () => {
            card.style.setProperty('--mouse-x', '50%');
            card.style.setProperty('--mouse-y', '50%');
        });
        card.addEventListener('pointerleave', () => {
            card.style.setProperty('--mouse-x', '50%');
            card.style.setProperty('--mouse-y', '50%');
        });
    });
}

// Pricing Toggle Functions
function initPricingToggle() {
    const sliderBg = document.getElementById('pricingSliderBg');
    const monthlyTab = document.getElementById('monthlyTab');
    const yearlyTab = document.getElementById('yearlyTab');

    monthlyTab.addEventListener('click', () => {
        if (isYearlyPricing) {
            isYearlyPricing = false;
            updateTabStyles();
            updatePricing();
        }
    });

    yearlyTab.addEventListener('click', () => {
        if (!isYearlyPricing) {
            isYearlyPricing = true;
            updateTabStyles();
            updatePricing();
        }
    });

    function updateTabStyles() {
        const yearlyTabWidth = yearlyTab.offsetWidth;
        const containerPadding = 4;

        if (isYearlyPricing) {
            sliderBg.style.transform = `translateX(${monthlyTab.offsetWidth + containerPadding}px)`;
            sliderBg.style.width = `${yearlyTabWidth - containerPadding}px`;
            monthlyTab.classList.remove('text-slate-900', 'dark:text-white', 'font-semibold');
            monthlyTab.classList.add('text-slate-500', 'dark:text-slate-400', 'font-medium');
            yearlyTab.classList.remove('text-slate-500', 'dark:text-slate-400', 'font-medium');
            yearlyTab.classList.add('text-slate-900', 'dark:text-white', 'font-semibold');
        } else {
            sliderBg.style.transform = 'translateX(0)';
            sliderBg.style.width = `${monthlyTab.offsetWidth - containerPadding}px`;
            monthlyTab.classList.remove('text-slate-500', 'dark:text-slate-400', 'font-medium');
            monthlyTab.classList.add('text-slate-900', 'dark:text-white', 'font-semibold');
            yearlyTab.classList.remove('text-slate-900', 'dark:text-white', 'font-semibold');
            yearlyTab.classList.add('text-slate-500', 'dark:text-slate-400', 'font-medium');
        }
    }

    setTimeout(updateTabStyles, 0);
}

function updatePricing() {
    document.querySelectorAll('[data-pricing]').forEach(el => {
        const monthly = el.getAttribute('data-monthly');
        const yearly = el.getAttribute('data-yearly');
        el.textContent = isYearlyPricing ? yearly : monthly;
    });
}

// Auth Modal Functions
function openModal(type) {
    authModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    switchAuthScreen(type);
}

function closeModal() {
    authModal.classList.remove('active');
    document.body.style.overflow = '';
    resetAuthScreenFields('forgotForm');
    resetAuthScreenFields('verifyForm');
}

function resetAuthScreenFields(formId) {
    const screen = document.getElementById(formId);
    if (!screen) return;

    screen.querySelectorAll('input, textarea, select').forEach(field => {
        if (field.type === 'checkbox' || field.type === 'radio') {
            field.checked = false;
        } else {
            field.value = '';
        }
    });
}

function switchAuthScreen(type) {
    const screens = {
        'login': { form: 'loginForm', title: currentLang === 'az' ? 'Daxil Ol' : 'Log In' },
        'register': { form: 'registerForm', title: currentLang === 'az' ? 'Qeydiyyat' : 'Sign Up' },
        'forgot': { form: 'forgotForm', title: currentLang === 'az' ? 'Şifrəni Unutdum' : 'Forgot Password' },
        'verify': { form: 'verifyForm', title: currentLang === 'az' ? 'E-mail Təsdiqi' : 'Verify Email' }
    };

    document.querySelectorAll('.auth-screen').forEach(screen => {
        screen.classList.add('hidden');
    });

    const screen = screens[type];
    document.getElementById(screen.form).classList.remove('hidden');
    modalTitle.textContent = screen.title;
}

// Close modal on backdrop click
authModal.addEventListener('click', (e) => {
    if (e.target === authModal) {
        closeModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && authModal.classList.contains('active')) {
        closeModal();
    }
});

// Accordion Functions
function initAccordion() {
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const icon = header.querySelector('.accordion-icon');
            const isOpen = content.classList.contains('open');

            // Close all accordions
            document.querySelectorAll('.accordion-content').forEach(c => {
                c.classList.remove('open');
                c.style.paddingBottom = '0';
            });
            document.querySelectorAll('.accordion-icon').forEach(i => {
                i.style.transform = 'rotate(0deg)';
            });

            // Open clicked accordion if it was closed
            if (!isOpen) {
                content.classList.add('open');
                content.style.paddingBottom = '1.25rem';
                icon.style.transform = 'rotate(180deg)';
            }
        });
    });
}

// OTP Input Functions
function initOTPInputs() {
    const otpInputs = document.querySelectorAll('.otp-input');

    otpInputs.forEach((input, index) => {
        input.setAttribute('maxlength', '1');
        input.setAttribute('inputmode', 'numeric');
        input.setAttribute('pattern', '[0-9]*');

        input.addEventListener('input', (e) => {
            const value = e.target.value.replace(/\D/g, '').slice(0, 1);
            e.target.value = value;

            if (value && index < otpInputs.length - 1) {
                otpInputs[index + 1].focus();
            }
        });

        input.addEventListener('keydown', (e) => {
            const allowedKeys = ['Delete', 'Tab', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];

            if (e.key === 'Backspace') {
                e.preventDefault();

                if (e.target.value) {
                    e.target.value = '';
                    if (index > 0) {
                        otpInputs[index - 1].focus();
                    }
                    return;
                }

                if (index > 0) {
                    otpInputs[index - 1].value = '';
                    otpInputs[index - 1].focus();
                }
                return;
            }

            if (allowedKeys.includes(e.key)) {
                if (e.key === 'ArrowLeft' && index > 0) {
                    e.preventDefault();
                    otpInputs[index - 1].focus();
                } else if (e.key === 'ArrowRight' && index < otpInputs.length - 1) {
                    e.preventDefault();
                    otpInputs[index + 1].focus();
                }
                return;
            }

            if (e.key.length === 1 && !/[0-9]/.test(e.key)) {
                e.preventDefault();
            }
        });

        input.addEventListener('paste', (e) => {
            e.preventDefault();
            const pastedValue = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '').slice(0, 4);

            pastedValue.split('').forEach((digit, digitIndex) => {
                const targetInput = otpInputs[index + digitIndex];
                if (targetInput) {
                    targetInput.value = digit;
                }
            });

            const nextIndex = Math.min(index + pastedValue.length, otpInputs.length - 1);
            otpInputs[nextIndex].focus();
        });
    });
}

// Contact Form Functions
function initContactForm() {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(contactForm);
        console.log('Form submitted:', Object.fromEntries(formData));
        // Show success message
        alert(currentLang === 'az' ? 'Mesajınız göndərildi!' : 'Your message has been sent!');
        contactForm.reset();
    });
}

// Scroll Effects
function initScrollEffects() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('shadow-lg');
        } else {
            navbar.classList.remove('shadow-lg');
        }

        lastScroll = currentScroll;
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Make functions globally accessible
window.openModal = openModal;
window.closeModal = closeModal;
window.switchAuthScreen = switchAuthScreen;
