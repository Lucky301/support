const languageLinks = document.querySelectorAll('[data-language]');
const translations = document.querySelectorAll('[data-content]');

function languageFromHash() {
  const target = document.getElementById(location.hash.slice(1));
  return target?.closest('[data-content]')?.dataset.content;
}

function showLanguage(language) {
  document.documentElement.lang = language;
  for (const translation of translations) {
    translation.hidden = translation.dataset.content !== language;
  }
  for (const link of languageLinks) {
    if (link.dataset.language === language) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

const deviceLanguage = navigator.language?.toLowerCase().startsWith('ko') ? 'ko' : 'en';
showLanguage(languageFromHash() ?? deviceLanguage);

window.addEventListener('hashchange', () => {
  const language = languageFromHash() ?? deviceLanguage;
  if (language === document.documentElement.lang) return;

  showLanguage(language);
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
});
