 const menuIcon = document.getElementById('menu-icon');
    const overlay = document.getElementById('overlay');
    const closeBtn = document.getElementById('close-btn');

    menuIcon.addEventListener('click', () => {
        overlay.classList.add('active');
    });

    closeBtn.addEventListener('click', () => {
        overlay.classList.remove('active');
    });

    document.addEventListener("DOMContentLoaded", function () {
    const cookiePopup = document.getElementById('cookie-popup');
    const acceptBtn = document.getElementById('accept-cookies');
    const rejectBtn = document.getElementById('reject-cookies');

    if (!localStorage.getItem('cookieConsent')) {
      setTimeout(() => {
        cookiePopup.classList.add('show');
      }, 500); // slight delay
    }

    acceptBtn.addEventListener('click', () => {
      localStorage.setItem('cookieConsent', 'accepted');
      cookiePopup.classList.remove('show');
    });

    rejectBtn.addEventListener('click', () => {
      localStorage.setItem('cookieConsent', 'rejected');
      cookiePopup.classList.remove('show');
    });
  });