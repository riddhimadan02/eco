/* ==========================================================================
   EcoSphere Form Validation & Toast Notification System
   ========================================================================== */

// Global Toast Handler
window.showToast = (message) => {
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#31D67B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 11.08V12a10 10 10 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);

  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 50);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 4000);
};

document.addEventListener('DOMContentLoaded', () => {
  // Volunteer Form Handler
  const volunteerForm = document.getElementById('volunteer-form');
  if (volunteerForm) {
    volunteerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('vol-name')?.value.trim();
      const email = document.getElementById('vol-email')?.value.trim();
      const interest = document.getElementById('vol-interest')?.value;

      if (!name || !email) {
        window.showToast('Please fill in all required fields.');
        return;
      }

      window.showToast(`Thank you, ${name}! Your volunteer application for ${interest || 'environmental initiatives'} has been received.`);
      volunteerForm.reset();
    });
  }

  // Contact Form Handler
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name')?.value.trim();
      const email = document.getElementById('contact-email')?.value.trim();

      if (!name || !email) {
        window.showToast('Please provide your name and email address.');
        return;
      }

      window.showToast(`Message sent successfully! Our team will reply to ${email} within 24 hours.`);
      contactForm.reset();
    });
  }

  // Newsletter Form Handler
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      const email = emailInput ? emailInput.value.trim() : '';

      if (!email) {
        window.showToast('Please enter a valid email address.');
        return;
      }

      window.showToast(`Subscribed! You will now receive monthly EcoSphere updates.`);
      newsletterForm.reset();
    });
  }
});
