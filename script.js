const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');
const mobile = window.matchMedia('(max-width: 700px)');

function setMenu(open) {
  navigation.hidden = mobile.matches && !open;
  menu.setAttribute('aria-expanded', String(mobile.matches && open));
}

function syncNavigation() {
  const focusInNavigation = navigation.contains(document.activeElement);
  const focusOnMenu = document.activeElement === menu;
  menu.hidden = !mobile.matches;
  setMenu(mobile.matches && focusInNavigation);
  if (!mobile.matches && focusOnMenu) navigation.querySelector('a').focus();
}

syncNavigation();
mobile.addEventListener('change', syncNavigation);
menu.addEventListener('click', () => setMenu(navigation.hidden));

navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!mobile.matches || !link) return;

  const section = document.querySelector(link.hash);
  setMenu(false);
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
});

document.querySelector('.header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobile.matches && !navigation.hidden) {
    setMenu(false);
    menu.focus();
  }
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
}

const copyEmail = document.querySelector('.copy-email');
const contactEmail = document.querySelector('.contact-email');
const copyStatus = document.querySelector('.copy-status');

copyEmail.hidden = false;
copyEmail.addEventListener('click', async () => {
  copyStatus.textContent = '';
  try {
    await navigator.clipboard.writeText(contactEmail.textContent.trim());
    copyStatus.textContent = 'Email address copied.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(contactEmail);
    selection.removeAllRanges();
    selection.addRange(range);

    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      // The address stays selected for manual copying.
    }
    if (copied) selection.removeAllRanges();
    copyStatus.textContent = copied ? 'Email address copied.' : 'Email address selected. Copy it manually.';
  }
});