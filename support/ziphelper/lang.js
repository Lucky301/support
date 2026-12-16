// Keep language selection local to Zip Helper, including links shared with support.
const articles = [...document.querySelectorAll('article[data-page]')];
const codes = articles.map(page => page.dataset.page);
const explicit = new URLSearchParams(location.search).get('lang');

function preferredLanguage() {
  for (const tag of navigator.languages?.length ? navigator.languages : [navigator.language]) {
    const locale = tag.toLowerCase().replaceAll('_', '-');
    const language = locale.split('-')[0];
    if (language === 'zh' && !/^zh-(hant|tw|hk|mo)($|-)/.test(locale)) return 'zh-Hans';
    if (codes.includes(language)) return language;
  }
  return 'en';
}

function showLanguage() {
  const target = document.getElementById(location.hash.slice(1));
  const fragment = target?.closest('article')?.dataset.page;
  const current = fragment || (codes.includes(explicit) ? explicit : preferredLanguage());
  document.documentElement.lang = current;
  for (const page of articles) {
    page.hidden = page.dataset.page !== current;
    if (!page.hidden) document.title = page.dataset.title;
  }
  for (const link of document.querySelectorAll('[data-code]')) {
    if (link.dataset.code === current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (target) target.scrollIntoView();
}

showLanguage();
window.addEventListener('hashchange', showLanguage);
window.addEventListener('languagechange', showLanguage);
