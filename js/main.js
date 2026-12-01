document.addEventListener('DOMContentLoaded', function () {
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 850,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
      mirror: false
    });
  }

  var header = document.getElementById('siteHeader');
  var menuToggle = document.getElementById('menuToggle');
  var mobileMenu = document.getElementById('mobileMenu');
  var menuIconOpen = document.getElementById('menuIconOpen');
  var menuIconClose = document.getElementById('menuIconClose');
  var mobileLinks = document.querySelectorAll('#mobileMenu a');

  function setMenuOpen(open) {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.classList.toggle('hidden', !open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (menuIconOpen) menuIconOpen.classList.toggle('hidden', open);
    if (menuIconClose) menuIconClose.classList.toggle('hidden', !open);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      var isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });
  }

  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  var lastScrollY = window.scrollY;
  window.addEventListener(
    'scroll',
    function () {
      var y = window.scrollY;
      if (header) header.classList.toggle('scrolled', y > 24);

      // Close mobile nav automatically when user scrolls
      if (Math.abs(y - lastScrollY) > 8) {
        closeMenu();
      }
      lastScrollY = y;
    },
    { passive: true }
  );

  // Mobile: digits only
  var mobileInputs = document.querySelectorAll('#mobile');
  mobileInputs.forEach(function (input) {
    input.addEventListener('input', function () {
      this.value = this.value.replace(/\D/g, '').slice(0, 10);
    });
    input.addEventListener('keypress', function (e) {
      if (!/[0-9]/.test(e.key)) e.preventDefault();
    });
    input.addEventListener('paste', function (e) {
      e.preventDefault();
      var pasted = (e.clipboardData || window.clipboardData).getData('text') || '';
      this.value = pasted.replace(/\D/g, '').slice(0, 10);
    });
  });

  // WhatsApp booking form
  var forms = document.querySelectorAll('form.whatsappBookingForm');
  var clinicWhatsApp = '918169379580';

  forms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = (form.querySelector('#name') || {}).value || '';
      var email = (form.querySelector('#email') || {}).value || '';
      var mobile = (form.querySelector('#mobile') || {}).value || '';
      var service = (form.querySelector('#service') || {}).value || '';
      var message = (form.querySelector('#message') || {}).value || '';

      mobile = String(mobile).replace(/\D/g, '');
      if (mobile.length !== 10) {
        alert('Please enter a valid 10-digit mobile number.');
        return;
      }

      var text =
        'Hello Matoshree Clinic,\n\n' +
        'I would like to book an appointment.\n\n' +
        '*Name:* ' + name.trim() + '\n' +
        '*Email:* ' + email.trim() + '\n' +
        '*Mobile:* ' + mobile + '\n' +
        '*Service:* ' + service.trim() + '\n' +
        '*Message:* ' + message.trim();

      window.open(
        'https://wa.me/' + clinicWhatsApp + '?text=' + encodeURIComponent(text),
        '_blank'
      );

      form.reset();
    });
  });
});
