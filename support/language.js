const languageControls = document.querySelectorAll('[data-language]');
const localizedContent = document.querySelectorAll('[data-content]');
const pageTitle = document.querySelector('title');

function preferredLanguage() {
  const preferences = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const preference of preferences) {
    const language = preference?.toLowerCase().split(/[-_]/)[0];
    if (language === 'ko' || language === 'en') return language;
  }
  return 'en';
}

function updateLanguage(scrollToFragment = false) {
  const target = document.getElementById(location.hash.slice(1));
  const language = target?.closest('[data-content]')?.dataset.content ?? preferredLanguage();
  const wasHidden = target?.closest('[hidden]');

  document.documentElement.lang = language;
  document.title = language === 'ko' ? pageTitle.dataset.titleKo : pageTitle.dataset.titleEn;
  for (const element of localizedContent) {
    element.hidden = element.dataset.content !== language;
  }
  for (const control of languageControls) {
    const selected = control.dataset.language === language;
    if (control.tagName === 'BUTTON') {
      control.setAttribute('aria-pressed', String(selected));
    } else if (selected) {
      control.setAttribute('aria-current', 'true');
    } else {
      control.removeAttribute('aria-current');
    }
  }
  // A fragment inside the other translation was hidden when the browser tried to scroll.
  if (scrollToFragment && wasHidden) target.scrollIntoView();
}

for (const button of document.querySelectorAll('button[data-language]')) {
  button.addEventListener('click', () => {
    const language = button.dataset.language;
    if (language === document.documentElement.lang) return;
    const top = document.getElementById('top-' + language);
    history.pushState(null, '', '#' + (top?.id ?? language));
    updateLanguage();
  });
}

window.addEventListener('hashchange', () => updateLanguage(true));
window.addEventListener('languagechange', () => updateLanguage());
updateLanguage();
