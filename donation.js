/* ==========================================================================
   EcoSphere Animated Roll-up Counters
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const counterElements = document.querySelectorAll('[data-counter]');

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const prefix = el.getAttribute('data-prefix') || '';
    const duration = 2000; // 2 seconds
    const frameRate = 60;
    const totalFrames = Math.round((duration / 1000) * frameRate);
    let frame = 0;

    const easeOutQuad = (t) => t * (2 - t);

    const counterInterval = setInterval(() => {
      frame++;
      const progress = easeOutQuad(frame / totalFrames);
      const currentCount = Math.round(target * progress);

      el.textContent = `${prefix}${currentCount.toLocaleString()}${suffix}`;

      if (frame === totalFrames) {
        clearInterval(counterInterval);
        el.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
      }
    }, 1000 / frameRate);
  };

  const observerOptions = {
    threshold: 0.3
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target); // Run animation once
      }
    });
  }, observerOptions);

  counterElements.forEach(el => observer.observe(el));
});
