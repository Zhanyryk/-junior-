// Скрипт отвечает за переключение языков и простую обработку формы.
// Есть пара опечаток в комментах (как просили).

const translations = {
  ru: {
    nav_about: 'О себе',
    nav_services: 'Услуги',
    nav_notes: 'Заметки',
    nav_contact: 'Контакты',
    title: 'Привет — я Жанырык',
    subtitle: 'Фронтенд разработчик (junior). Родтлся 25.05.2010.',
    contact: 'Связаться',
    about_title: 'О себе',
    about_text: 'Я — Жанфрык, начинающий фронтенд разработчик. Работаю с HTML, CSS и JavaScript.',
    services_title: 'Услуги',
    notes_title: 'Заметки / Коментарии',
    contact_title: 'Контакты'
  },
  en: {
    nav_about: 'About',
    nav_services: 'Services',
    nav_notes: 'Notes',
    nav_contact: 'Contact',
    title: 'Hi — I am Zhanyryk',
    subtitle: 'Frontend developer (junior). Born 25.05.2010.',
    contact: 'Contact me',
    about_title: 'About me',
    about_text: 'I am Zhanfryk, a junior frontend dev. I work with HTML, CSS and JS.',
    services_title: 'Services',
    notes_title: 'Notes / Comments',
    contact_title: 'Contact'
  },
  ky: {
    nav_about: 'Өзүм жөнүндө',
    nav_services: 'Кызматтар',
    nav_notes: 'Эскертүүлөр',
    nav_contact: 'Байланыш',
    title: 'Салам — мен Жанырык',
    subtitle: 'Фронтенд программист (junior). Туулган күнү 25.05.2010.',
    contact: 'Байланыш',
    about_title: 'Өзүм жөнүндө',
    about_text: 'Мен — Жанфрык, фронтенд түзүүчү. HTML, CSS жана JavaScript менен иштейм.',
    services_title: 'Кызматтар',
    notes_title: 'Эскертүүлөр / Комментарий',
    contact_title: 'Байланыш'
  }
};

function setLanguage(lang){
  const elems = document.querySelectorAll('[data-i18n]');
  elems.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if(translations[lang] && translations[lang][key]){
      el.textContent = translations[lang][key];
    }
  });
  localStorage.setItem('lang', lang);
}

document.addEventListener('DOMContentLoaded', ()=>{
  // Устанавливаем язык из localStorage или по умолчанию ru
  const saved = localStorage.getItem('lang') || 'ru';
  setLanguage(saved);


  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', ()=>{
      const l = btn.getAttribute('data-lang');
      setLanguage(l);
    });
  });

  // Простая обработка формы
  const form = document.getElementById('contactForm');
  const result = document.getElementById('formResult');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const fd = new FormData(form);
    // Здесь можно отправлять на сервер
    result.textContent = 'Сообщение отпр — пока имитируем успехавлено. Спасибо! (за инфрмация)';
    form.reset();
    setTimeout(()=>result.textContent = '', 4000);
  });
});

/* TODO: можно добавить загрузку фото и мини-галерею. */
