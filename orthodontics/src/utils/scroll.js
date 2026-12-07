export function scrollToForm(e, afterAction) {
  if (e) e.preventDefault();
  if (afterAction) afterAction();
  const formEl = document.getElementById('lead-form');
  if (formEl) {
    formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
      const input = formEl.querySelector('input');
      if (input) input.focus();
    }, 500);
  }
}

export function scrollToSection(e, href, afterAction) {
  if (e) e.preventDefault();
  if (afterAction) afterAction();
  const target = document.querySelector(href);
  if (target) {
    const navHeight = 80;
    const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
