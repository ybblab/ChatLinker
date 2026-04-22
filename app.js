let apps = [];
let appsGrid;
let searchInput;
let currentLanguage = 'zh';
let isDarkMode = true;
let languagePreference = 'auto';
let themePreference = 'auto';

function t(key) {
    return TRANSLATIONS[currentLanguage]?.[key] || TRANSLATIONS.zh?.[key] || key;
}

function readJsonStorage(key, fallback) {
    const raw = localStorage.getItem(key);
    if (raw == null) return fallback;

    try {
        return JSON.parse(raw);
    } catch {
        return fallback;
    }
}

function detectSystemLanguage() {
    const browserLanguages = Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : [navigator.language || 'en'];

    return browserLanguages.some(lang => String(lang).toLowerCase().startsWith('zh')) ? 'zh' : 'en';
}

function detectSystemDarkMode() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
}

function syncResolvedPreferences() {
    currentLanguage = languagePreference === 'auto' ? detectSystemLanguage() : languagePreference;
    isDarkMode = themePreference === 'auto' ? detectSystemDarkMode() : themePreference === 'dark';
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function normalizeApps(rawApps) {
    return (Array.isArray(rawApps) ? rawApps : [])
        .filter(app => app && (app.placeholder || (app.name && app.url && app.icon)))
        .map(app => ({
            id: app.id || '',
            name: app.name || '',
            url: app.url || '',
            icon: app.icon || '',
            placeholder: Boolean(app.placeholder)
        }));
}

function getFilteredApps(filterText = '') {
    const searchText = filterText.trim().toLowerCase();
    if (!searchText) return apps;

    return apps.filter(app => {
        if (app.placeholder) return false;

        const pool = [
            app.id,
            app.name,
            app.url
        ]
            .filter(Boolean)
            .join(' ')
            .toLowerCase();

        return pool.includes(searchText);
    });
}

function renderApps(filterText = '') {
    if (!appsGrid) return;

    const filteredApps = getFilteredApps(filterText);

    if (filteredApps.length === 0) {
        appsGrid.innerHTML = `<p class="empty-text">${escapeHtml(t('no_apps_found'))}</p>`;
        return;
    }

    appsGrid.innerHTML = filteredApps.map(app => `
        ${app.placeholder ? `
        <div class="app-item more-item" aria-label="${escapeHtml(t('more_apps'))}" title="${escapeHtml(t('more_apps'))}">
            <div class="app-icon-wrapper more-icon-wrapper" aria-hidden="true">
                <span class="more-plus">
                    <span class="more-plus-bar more-plus-bar-horizontal"></span>
                    <span class="more-plus-bar more-plus-bar-vertical"></span>
                </span>
            </div>
            <span class="app-name more-name">...</span>
        </div>
        ` : `
        <a href="${escapeHtml(app.url)}" class="app-item" target="_blank" rel="noreferrer">
            <div class="app-icon-wrapper">
                <img src="${escapeHtml(app.icon)}" alt="${escapeHtml(app.name)}" class="app-icon">
            </div>
            <span class="app-name">${escapeHtml(app.name)}</span>
        </a>
        `}
    `).join('');
}

async function fixSpecialIcons(targetApps) {
    await Promise.all(targetApps.map(async app => {
        if (!app.icon) return;

        const lowerIcon = app.icon.toLowerCase();
        let mimeType = null;

        if (lowerIcon.endsWith('.svg+xml')) mimeType = 'image/svg+xml';
        else if (lowerIcon.endsWith('.x-icon')) mimeType = 'image/x-icon';
        else if (lowerIcon.endsWith('.vnd.microsoft.icon')) mimeType = 'image/x-icon';

        if (!mimeType) return;

        try {
            const response = await fetch(app.icon);
            const blob = await response.blob();
            const patchedBlob = new Blob([blob], { type: mimeType });
            app.icon = URL.createObjectURL(patchedBlob);
        } catch (error) {
            console.warn('[ChatLinker] Icon fix failed:', app.name, error);
        }
    }));
}

function applyTheme() {
    const themeBtn = document.getElementById('themeToggle');
    if (!themeBtn) return;

    const sunIcon = themeBtn.querySelector('.sun-icon');
    const moonIcon = themeBtn.querySelector('.moon-icon');

    if (isDarkMode) {
        document.documentElement.removeAttribute('data-theme');
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    }
}

function updateTexts() {
    document.documentElement.lang = currentLanguage === 'zh' ? 'zh-CN' : 'en';
    document.title = t('app_title');
    
    if (document.getElementById('chromeText')) document.getElementById('chromeText').textContent = t('chrome_extension');
    if (document.getElementById('edgeText')) document.getElementById('edgeText').textContent = t('edge_extension');
    if (document.getElementById('languageToggle')) document.getElementById('languageToggle').textContent = currentLanguage === 'zh' ? 'EN' : '中';
    if (searchInput) searchInput.placeholder = t('search_placeholder_simple');

    const promoTitle = document.getElementById('promoTitle');
    if (promoTitle) promoTitle.textContent = t('promo_title');
    const promoDesc = document.getElementById('promoDesc');
    if (promoDesc) promoDesc.textContent = t('promo_desc');
    
    const promoChromeText = document.getElementById('promoChromeText');
    if (promoChromeText) promoChromeText.textContent = t('promo_chrome');
    const promoEdgeText = document.getElementById('promoEdgeText');
    if (promoEdgeText) promoEdgeText.textContent = t('promo_edge');

    const feat1Title = document.getElementById('feat1Title');
    if (feat1Title) feat1Title.textContent = t('feat1_title');
    const feat1Desc = document.getElementById('feat1Desc');
    if (feat1Desc) feat1Desc.textContent = t('feat1_desc');

    const feat2Title = document.getElementById('feat2Title');
    if (feat2Title) feat2Title.textContent = t('feat2_title');
    const feat2Desc = document.getElementById('feat2Desc');
    if (feat2Desc) feat2Desc.textContent = t('feat2_desc');

    const feat3Title = document.getElementById('feat3Title');
    if (feat3Title) feat3Title.textContent = t('feat3_title');
    const feat3Desc = document.getElementById('feat3Desc');
    if (feat3Desc) feat3Desc.textContent = t('feat3_desc');

    const feat4Title = document.getElementById('feat4Title');
    if (feat4Title) feat4Title.textContent = t('feat4_title');
    const feat4Desc = document.getElementById('feat4Desc');
    if (feat4Desc) feat4Desc.textContent = t('feat4_desc');
}

function loadSettings() {
    const storedLanguage = readJsonStorage('language', null);
    languagePreference = storedLanguage === 'en' || storedLanguage === 'zh' ? storedLanguage : 'auto';

    const storedTheme = readJsonStorage('theme', null);
    if (storedTheme === 'light' || storedTheme === 'dark') {
        themePreference = storedTheme;
    } else {
        const legacyTheme = readJsonStorage('isDarkMode', null);
        themePreference = typeof legacyTheme === 'boolean' ? (legacyTheme ? 'dark' : 'light') : 'auto';
    }

    syncResolvedPreferences();
}

function saveLanguage() {
    localStorage.setItem('language', JSON.stringify(languagePreference));
}

function saveTheme() {
    localStorage.setItem('theme', JSON.stringify(themePreference));
    localStorage.removeItem('isDarkMode');
}

function handleSystemThemeChange(event) {
    if (themePreference !== 'auto') return;

    isDarkMode = event.matches;
    applyTheme();
}

function handleSystemLanguageChange() {
    if (languagePreference !== 'auto') return;

    currentLanguage = detectSystemLanguage();
    updateTexts();
    if (searchInput) renderApps(searchInput.value);
}

function setupSystemPreferenceListeners() {
    if (window.matchMedia) {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        if (typeof mediaQuery.addEventListener === 'function') {
            mediaQuery.addEventListener('change', handleSystemThemeChange);
        } else if (typeof mediaQuery.addListener === 'function') {
            mediaQuery.addListener(handleSystemThemeChange);
        }
    }

    window.addEventListener('languagechange', handleSystemLanguageChange);
}

document.addEventListener('DOMContentLoaded', () => {
    appsGrid = document.getElementById('appsGrid');
    searchInput = document.getElementById('searchInput');

    loadSettings();
    applyTheme();
    updateTexts();
    setupSystemPreferenceListeners();

    if (searchInput) {
        searchInput.addEventListener('input', (event) => {
            renderApps(event.target.value);
        });
    }

    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            themePreference = isDarkMode ? 'light' : 'dark';
            syncResolvedPreferences();
            saveTheme();
            applyTheme();
        });
    }

    const langToggle = document.getElementById('languageToggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            languagePreference = currentLanguage === 'zh' ? 'en' : 'zh';
            syncResolvedPreferences();
            saveLanguage();
            updateTexts();
            if (searchInput) renderApps(searchInput.value);
        });
    }

    fetch('models.json')
        .then(response => response.json())
        .then(async data => {
            apps = normalizeApps(data);
            await fixSpecialIcons(apps);
            updateTexts();
            if (appsGrid) renderApps();
        })
        .catch(error => {
            console.error('[ChatLinker] Failed to load models:', error);
            if (appsGrid) appsGrid.innerHTML = `<p class="empty-text">${escapeHtml(t('no_apps_found'))}</p>`;
        });

    // IntersectionObserver for Promo Features
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const featureObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.promo-feature').forEach(feature => {
        featureObserver.observe(feature);
    });
});
