
document.addEventListener('DOMContentLoaded', () => {

  const nav = document.querySelector('nav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      nav.style.borderBottomColor = 'rgba(255,255,255,0.08)';
    } else {
      nav.style.borderBottomColor = 'rgba(255,255,255,0.1)';
    }
  }, { passive: true });


  const blob = document.querySelector('.color-blob');

  window.addEventListener('mousemove', (e) => {
    const xRatio = (e.clientX / window.innerWidth - 0.5) * 2;
    const yRatio = (e.clientY / window.innerHeight - 0.5) * 2; 

    const moveX = xRatio * 30;
    const moveY = yRatio * 15;

    blob.style.transform = `translateX(calc(-50% + ${moveX}px)) translateY(${moveY}px)`;
  }, { passive: true });


  const navItems = document.querySelectorAll('.nav-links li');

  navItems.forEach((item, i) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(-6px)';
    item.style.transition = `opacity 0.4s ease ${i * 60}ms, transform 0.4s ease ${i * 60}ms`;


    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
      });
    });
  });



  const rippleButtons = document.querySelectorAll('.btn-hero-primary, .btn-hero-secondary');

  rippleButtons.forEach(btn => {
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';

    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        transform: scale(0);
        animation: rippleAnim 0.5s linear;
        background: rgba(255,255,255,0.25);
        width: 100px;
        height: 100px;
        left: ${x - 50}px;
        top: ${y - 50}px;
        pointer-events: none;
      `;

      this.appendChild(ripple);

      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });


  if (!document.getElementById('ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `
      @keyframes rippleAnim {
        to { transform: scale(4); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }


  const triangleWrap = document.querySelector('.triangle-wrap');

  window.addEventListener('mousemove', (e) => {
    const xRatio = (e.clientX / window.innerWidth - 0.5);
    const yRatio = (e.clientY / window.innerHeight - 0.5);

    const rotateX = yRatio * -8;
    const rotateY = xRatio * 8;

    triangleWrap.style.transform =
      `translateX(-50%) perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }, { passive: true });

});