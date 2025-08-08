// Mask Platform Enhancement Script
document.addEventListener('DOMContentLoaded', function() {
  // Add smooth scroll behavior
  document.documentElement.style.scrollBehavior = 'smooth';
  
  // Enhance card interactions
  const cards = document.querySelectorAll('.rounded-lg.border');
  cards.forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('mouseenter', function() {
      this.style.boxShadow = '0 10px 15px -3px rgba(99, 102, 241, 0.1), 0 4px 6px -2px rgba(99, 102, 241, 0.05)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.boxShadow = '';
    });
  });

  // Animate numbers on scroll
  const animateValue = (element, start, end, duration) => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const value = progress * (end - start) + start;
      
      if (element.textContent.includes('$')) {
        element.textContent = '$' + (value / 1000).toFixed(1) + 'B';
      } else if (element.textContent.includes('%')) {
        element.textContent = value.toFixed(1) + '%';
      } else if (element.textContent.includes('+')) {
        element.textContent = value.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '+';
      }
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  };

  // Observe number elements for animation
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = 'true';
        const text = entry.target.textContent;
        
        if (text.includes('$') && text.includes('B')) {
          const value = parseFloat(text.replace(/[$B]/g, ''));
          animateValue(entry.target, 0, value * 1000, 1000);
        } else if (text.includes('%')) {
          const value = parseFloat(text.replace('%', ''));
          animateValue(entry.target, 0, value, 1000);
        } else if (text.includes('+') && text.match(/\d/)) {
          const value = parseInt(text.replace(/[+,]/g, ''));
          animateValue(entry.target, 0, value, 1000);
        }
      }
    });
  }, { threshold: 0.5 });

  // Start observing metric values
  document.querySelectorAll('.text-2xl.font-bold').forEach(el => {
    observer.observe(el);
  });
});