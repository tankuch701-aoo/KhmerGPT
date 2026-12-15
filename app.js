(function () {
  const config = window.APP_CONFIG || {};
  const translations = {
    en: {
      navHome: "Home", navDownload: "Download", eyebrow: "OFFICIAL APP WEBSITE",
      heroTitleA: "Your app.", heroTitleB: "Ready to download.", getApp: "Get the app",
      learnMore: "Learn more", latestVersion: "Latest version", readyTag: "Ready to install",
      aboutEyebrow: "ABOUT THE APP", aboutTitle: "Everything you need, in one place.",
      cardOneTitle: "Easy access", cardOneBody: "Find the app information and download link in one simple website.",
      cardTwoTitle: "Latest version", cardTwoBody: "Check the displayed version before downloading an update.",
      cardThreeTitle: "Two languages", cardThreeBody: "Switch between English and Khmer whenever you need.",
      readyEyebrow: "READY WHEN YOU ARE", readyTitle: "Get the latest app version.",
      readyBody: "Visit the download page to see the app icon, version, and download button.",
      goToDownload: "Go to download", footerRights: "All rights reserved.",
      backHome: "Back to home", officialDownload: "OFFICIAL DOWNLOAD",
      downloadDescription: "Download the latest available version below.", versionLabel: "APP VERSION",
      currentVersion: "Current version", downloadNow: "Download now",
      downloadFootnote: "Only download app files from a source you trust.",
      missingUrl: "The download link has not been added yet. Please check back later.",
      invalidUrl: "The download link is not a valid web address. Please update app-config.js."
    },
    km: {
      navHome: "ទំព័រដើម", navDownload: "ទាញយក", eyebrow: "គេហទំព័រកម្មវិធីផ្លូវការ",
      heroTitleA: "កម្មវិធីរបស់អ្នក។", heroTitleB: "រួចរាល់សម្រាប់ទាញយក។", getApp: "ទាញយកកម្មវិធី",
      learnMore: "ស្វែងយល់បន្ថែម", latestVersion: "កំណែចុងក្រោយ", readyTag: "រួចរាល់សម្រាប់ដំឡើង",
      aboutEyebrow: "អំពីកម្មវិធី", aboutTitle: "អ្វីៗដែលអ្នកត្រូវការ នៅកន្លែងតែមួយ។",
      cardOneTitle: "ងាយស្រួលចូលប្រើ", cardOneBody: "ស្វែងរកព័ត៌មានកម្មវិធី និងតំណទាញយកនៅលើគេហទំព័រតែមួយ។",
      cardTwoTitle: "កំណែចុងក្រោយ", cardTwoBody: "ពិនិត្យមើលលេខកំណែមុនពេលទាញយកបច្ចុប្បន្នភាព។",
      cardThreeTitle: "ពីរភាសា", cardThreeBody: "ប្ដូររវាងភាសាអង់គ្លេស និងភាសាខ្មែរបានគ្រប់ពេល។",
      readyEyebrow: "រួចរាល់នៅពេលអ្នកចង់បាន", readyTitle: "ទាញយកកម្មវិធីកំណែចុងក្រោយ។",
      readyBody: "ចូលទៅទំព័រទាញយក ដើម្បីមើលរូបតំណាង លេខកំណែ និងប៊ូតុងទាញយក។",
      goToDownload: "ទៅកាន់ទំព័រទាញយក", footerRights: "រក្សាសិទ្ធិគ្រប់យ៉ាង។",
      backHome: "ត្រឡប់ទៅទំព័រដើម", officialDownload: "ទាញយកផ្លូវការ",
      downloadDescription: "ទាញយកកំណែចុងក្រោយដែលមាននៅខាងក្រោម។", versionLabel: "កំណែកម្មវិធី",
      currentVersion: "កំណែបច្ចុប្បន្ន", downloadNow: "ទាញយកឥឡូវនេះ",
      downloadFootnote: "សូមទាញយកឯកសារកម្មវិធីតែពីប្រភពដែលអ្នកទុកចិត្តប៉ុណ្ណោះ។",
      missingUrl: "មិនទាន់បានបញ្ចូលតំណទាញយកទេ។ សូមពិនិត្យម្ដងទៀតនៅពេលក្រោយ។",
      invalidUrl: "តំណទាញយកមិនត្រឹមត្រូវទេ។ សូមកែប្រែ app-config.js។"
    }
  };

  let currentLanguage = localStorage.getItem('app-site-language') || 'en';
  if (!translations[currentLanguage]) currentLanguage = 'en';

  function applyLanguage(language) {
    currentLanguage = language;
    localStorage.setItem('app-site-language', language);
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.getAttribute('data-i18n');
      if (translations[language][key]) element.textContent = translations[language][key];
    });
    document.querySelectorAll('[data-lang]').forEach((button) => {
      const selected = button.getAttribute('data-lang') === language;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    document.querySelectorAll('[data-config-description]').forEach((element) => {
      element.textContent = (config.description && config.description[language]) || '';
    });
    document.querySelectorAll('[data-config-short-info]').forEach((element) => {
      element.textContent = (config.shortInfo && config.shortInfo[language]) || '';
    });
    const message = document.getElementById('download-message');
    if (message && message.dataset.messageKey) {
      message.textContent = translations[language][message.dataset.messageKey];
    }
  }

  document.querySelectorAll('[data-app-name]').forEach((element) => {
    element.textContent = config.appName || 'My App';
  });
  document.querySelectorAll('[data-app-version]').forEach((element) => {
    element.textContent = config.version || '1.0.0';
  });
  document.querySelectorAll('.lang-button').forEach((button) => {
    button.addEventListener('click', () => applyLanguage(button.getAttribute('data-lang')));
  });
  document.getElementById('current-year')?.replaceChildren(String(new Date().getFullYear()));

  const downloadButton = document.getElementById('download-button');
  if (downloadButton) {
    downloadButton.addEventListener('click', (event) => {
      const rawUrl = (config.downloadUrl || '').trim();
      const message = document.getElementById('download-message');
      if (!rawUrl || rawUrl === 'PASTE_YOUR_GITHUB_DOWNLOAD_URL_HERE') {
        event.preventDefault();
        message.dataset.messageKey = 'missingUrl';
        message.textContent = translations[currentLanguage].missingUrl;
        return;
      }
      try {
        const parsed = new URL(rawUrl);
        if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') throw new Error('Unsupported protocol');
        downloadButton.href = parsed.href;
        downloadButton.target = '_blank';
      } catch (_error) {
        event.preventDefault();
        message.dataset.messageKey = 'invalidUrl';
        message.textContent = translations[currentLanguage].invalidUrl;
      }
    });
  }

  applyLanguage(currentLanguage);
})();
