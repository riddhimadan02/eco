/* ==========================================================================
   EcoSphere Interactive Donation Hub
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const tierBtns = document.querySelectorAll('.tier-btn');
  const customInput = document.getElementById('custom-donation');
  const selectedAmountDisplay = document.getElementById('donation-selected-amount');
  const impactSummaryText = document.getElementById('donation-impact-summary');
  const donateSubmitBtn = document.getElementById('donate-now-btn');
  const frequencyBtns = document.querySelectorAll('.frequency-btn');
  
  let currentAmount = 2500; // Default tier
  let isMonthly = false;

  const updateImpactSummary = (amount) => {
    const trees = Math.floor(amount / 50);
    const waterLiters = amount * 10;
    impactSummaryText.innerHTML = `Your <strong>₹${amount.toLocaleString()}</strong> ${isMonthly ? 'monthly' : 'one-time'} contribution plants approximately <strong>${trees} native trees</strong> and provides <strong>${waterLiters.toLocaleString()}L of clean water</strong> to remote eco-communities!`;
  };

  tierBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tierBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (customInput) customInput.value = '';

      currentAmount = parseInt(btn.getAttribute('data-amount'), 10);
      if (selectedAmountDisplay) selectedAmountDisplay.textContent = `₹${currentAmount.toLocaleString()}`;
      updateImpactSummary(currentAmount);
    });
  });

  if (customInput) {
    customInput.addEventListener('input', (e) => {
      tierBtns.forEach(b => b.classList.remove('active'));
      const val = parseInt(e.target.value, 10);
      if (!isNaN(val) && val > 0) {
        currentAmount = val;
      } else {
        currentAmount = 0;
      }
      if (selectedAmountDisplay) selectedAmountDisplay.textContent = `₹${currentAmount.toLocaleString()}`;
      updateImpactSummary(currentAmount);
    });
  }

  frequencyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      frequencyBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      isMonthly = btn.getAttribute('data-freq') === 'monthly';
      updateImpactSummary(currentAmount);
    });
  });

  if (donateSubmitBtn) {
    donateSubmitBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (currentAmount <= 0) {
        if (window.showToast) window.showToast('Please select or enter a valid donation amount.');
        return;
      }

      // Update goal progress bar visually!
      const raisedElement = document.getElementById('raised-amount-num');
      const progressFill = document.querySelector('.progress-bar-fill');
      const goalTotal = 1000000;
      const currentRaised = 785000 + currentAmount;

      if (raisedElement) raisedElement.textContent = `₹${currentRaised.toLocaleString()}`;
      if (progressFill) {
        const percentage = Math.min(100, (currentRaised / goalTotal) * 100).toFixed(1);
        progressFill.style.width = `${percentage}%`;
      }

      // Open Thank You Modal
      const modal = document.getElementById('donation-thankyou-modal');
      const modalAmount = document.getElementById('modal-thankyou-amount');
      if (modalAmount) modalAmount.textContent = `₹${currentAmount.toLocaleString()}`;
      if (modal) modal.classList.add('active');

      if (window.showToast) {
        window.showToast(`Thank you! Your donation of ₹${currentAmount.toLocaleString()} was successful! 🌱`);
      }
    });
  }
});
