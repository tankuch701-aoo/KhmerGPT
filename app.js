(function () {
  'use strict';

  const config = window.APP_CONFIG || {};
  const translations = {
    en: {
      navHome: "Home", navDownload: "Download", eyebrow: "OFFICIAL APP WEBSITE",
      heroTitleA: "Subject the Solver.", heroTitleB: "Ready to download.", getApp: "Get the app",
      learnMore: "Learn more", latestVersion: "Latest version", readyTag: "Ready to install",
      aboutEyebrow: "ABOUT THE APP", aboutTitle: "Your app, in one place.",
      cardOneTitle: "Easy access", cardOneBody: "Find app information and the official download in one simple website.",
      cardTwoTitle: "Latest version", cardTwoBody: "See the version number before downloading the app.",
      cardThreeTitle: "Two languages", cardThreeBody: "Switch between English and Khmer whenever you need.",
      readyEyebrow: "READY WHEN YOU ARE", readyTitle: "Get the latest app version.",
      readyBody: "Open the download page to see the app icon, version, and download button.",
      goToDownload: "Go to download", footerRights: "All rights reserved.",
      backHome: "Back to home", officialDownload: "OFFICIAL DOWNLOAD",
      downloadDescription: "Download the latest available Android version below.", versionLabel: "APP VERSION",
      currentVersion: "Current version", downloadNow: "Download APK",
      downloadFootnote: "Your download is provided by the app's GitHub release.",
      releasePage: "Having trouble? Open the GitHub release page.",
      missingUrl: "The APK download link is not configured. Please check app-config.js.",
      invalidUrl: "The APK link is invalid. Please check app-config.js."
    },
    km: {
      navHome: "ទំព័រដើម", navDownload: "ទាញយក", eyebrow: "គេហទំព័រកម្មវិធីផ្លូវការ",
      heroTitleA: "Subject the Solver។", heroTitleB: "រួចរាល់សម្រាប់ទាញយក។", getApp: "ទាញយកកម្មវិធី",
      learnMore: "ស្វែងយល់បន្ថែម", latestVersion: "កំណែចុងក្រោយ", readyTag: "រួចរាល់សម្រាប់ដំឡើង",
      aboutEyebrow: "អំពីកម្មវិធី", aboutTitle: "កម្មវិធីរបស់អ្នក នៅកន្លែងតែមួយ។",
      cardOneTitle: "ងាយស្រួលចូលប្រើ", cardOneBody: "ស្វែងរកព័ត៌មានកម្មវិធី និងតំណទាញយកផ្លូវការនៅលើគេហទំព័រតែមួយ។",
      cardTwoTitle: "កំណែចុងក្រោយ", cardTwoBody: "ពិនិត្យមើលលេខកំណែមុនពេលទាញយកកម្មវិធី។",
      cardThreeTitle: "ពីរភាសា", cardThreeBody: "ប្ដូររវាងភាសាអង់គ្លេស និងភាសាខ្មែរបានគ្រប់ពេល។",
      readyEyebrow: "រួចរាល់នៅពេលអ្នកចង់បាន", readyTitle: "ទាញយកកម្មវិធីកំណែចុងក្រោយ។",
      readyBody: "បើកទំព័រទាញយក ដើម្បីមើលរូបតំណាង លេខកំណែ និងប៊ូតុងទាញយក។",
      goToDownload: "ទៅកាន់ទំព័រទាញយក", footerRights: "រក្សាសិទ្ធិគ្រប់យ៉ាង។",
      backHome: "ត្រឡប់ទៅទំព័រដើម", officialDownload: "ទាញយកផ្លូវការ",
      downloadDescription: "ទាញយកកម្មវិធី Android ជំនាន់ចុងក្រោយដែលមាននៅខាងក្រោម។", versionLabel: "កំណែកម្មវិធី",
      currentVersion: "កំណែបច្ចុប្បន្ន", downloadNow: "ទាញយក APK",
      downloadFootnote: "ឯកសារទាញយកត្រូវបានផ្តល់តាមរយៈ GitHub Release របស់កម្មវិធី។",
      releasePage: "មានបញ្ហាក្នុងការទាញយកមែនទេ? បើកទំព័រ GitHub Release។",
      missingUrl: "មិនទាន់បានកំណត់តំណទាញយក APK ទេ។ សូមពិនិត្យ app-config.js។",
      invalidUrl: "តំណ APK មិនត្រឹមត្រូវទេ។ សូមពិនិត្យ app-config.js។"
    }
  };

  let currentLanguage = 'en';
  try {
    const savedLanguage = localStorage.getItem('app-site-language');
    if (savedLanguage && translations[savedLanguage]) currentLanguage = savedLanguage;
  } catch (_error) {
    // Language switching still works when browser storage is unavailable.
  }

  function getWebUrl(value) {
    try {
      const parsed = new URL(String(value || '').trim());
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.href;
    } catch (_error) {
      // Return null for empty or malformed URLs.
    }
    return null;
  }

  const appName = String(config.appName || 'Subject the Solver');
  const version = String(config.version || '1.7.8');
  document.querySelectorAll('[data-app-name]').forEach((element) => {
    element.textContent = appName;
  });
  document.querySelectorAll('[data-app-version]').forEach((element) => {
    element.textContent = version;
  });
  document.title = document.title.replace(/My App|Subject the Solver/g, appName);

  const downloadButton = document.getElementById('download-button');
  const downloadMessage = document.getElementById('download-message');
  const releasePageLink = document.getElementById('release-page-link');
  const validDownloadUrl = getWebUrl(config.downloadUrl);
  const validReleaseUrl = getWebUrl(config.releasePageUrl);

  // Set the actual link as soon as the page loads. The button does not rely on
  // a click handler to assign its href, which avoids the previous dead-button bug.
  if (downloadButton && validDownloadUrl) {
    downloadButton.href = validDownloadUrl;
    downloadButton.target = '_self';
    downloadButton.rel = 'noopener';
    downloadButton.removeAttribute('aria-disabled');
    downloadButton.classList.remove('is-disabled');
  } else if (downloadButton) {
    downloadButton.removeAttribute('href');
    downloadButton.setAttribute('aria-disabled', 'true');
    downloadButton.classList.add('is-disabled');
    if (downloadMessage) {
      downloadMessage.dataset.messageKey = validDownloadUrl ? 'missingUrl' : (config.downloadUrl ? 'invalidUrl' : 'missingUrl');
    }
  }

  if (releasePageLink && validReleaseUrl) {
    releasePageLink.href = validReleaseUrl;
    releasePageLink.hidden = false;
  }

  function applyLanguage(language) {
    if (!translations[language]) language = 'en';
    currentLanguage = language;
    try { localStorage.setItem('app-site-language', language); } catch (_error) {}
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
    if (downloadMessage && downloadMessage.dataset.messageKey) {
      downloadMessage.textContent = translations[language][downloadMessage.dataset.messageKey] || '';
    }
  }

  document.querySelectorAll('.lang-button').forEach((button) => {
    button.addEventListener('click', () => applyLanguage(button.getAttribute('data-lang')));
  });
  document.querySelectorAll('[data-app-year]').forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
  applyLanguage(currentLanguage);
})();
