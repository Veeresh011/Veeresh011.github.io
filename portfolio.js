const year = document.getElementById('year');

if (year) {
    year.textContent = new Date().getFullYear();
}

const copyBtn = document.getElementById('copyEmail');

copyBtn.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText('vmhosamani21@gmail.com');

        copyBtn.textContent = 'Copied!';

        setTimeout(() => {
            copyBtn.textContent = 'Copy: vmhosamani21@gmail.com';
        }, 2000);

    } catch (error) {
        copyBtn.textContent = 'Copy failed!';
        console.error('Clipboard error:', error);
    }
});

document.querySelector('.btn').addEventListener('click',()=>{
    document.getElementById('contact').scrollIntoView({behavior:'smooth'});
});

// Fade sections in every time they come into view
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.intersectionRatio >= 0.15) {
    entry.target.classList.add('show');
} else {
    entry.target.classList.remove('show');
}
  });
}, { threshold: [0, 0.15] });

document.querySelectorAll('.details-text, .section-header, .project-header, .service-box1, .service-box2, .projects-box1, .projects-box2, .cta h2, .cta-buttons')
  .forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // Scroll progress bar
const bar = document.createElement('div');
bar.className = 'progress';
document.body.appendChild(bar);
function updateProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;

    const progress = max > 0 ? window.scrollY / max : 0;

    bar.style.transform = `scaleX(${progress})`;
}

window.addEventListener('scroll', updateProgress);
window.addEventListener('resize', updateProgress);

updateProgress();

// Light that follows the mouse on cards
document.querySelectorAll('.service-box1, .service-box2, .projects-box1, .projects-box2')
  .forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const box = card.getBoundingClientRect();
      card.style.setProperty('--x', `${e.clientX - box.left}px`);
      card.style.setProperty('--y', `${e.clientY - box.top}px`);
    });
  });

  // Cursor effect (only for mouse or touchpad)
if (window.matchMedia('(pointer: fine)').matches) {
  const dot = document.createElement('div');
  const ring = document.createElement('div');
  dot.className = 'cursor-dot';
  ring.className = 'cursor-ring';
  document.body.append(dot, ring);

  window.addEventListener('mousemove', (e) => {
    dot.style.translate = ring.style.translate = `${e.clientX}px ${e.clientY}px`;
  });

  document.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('big'));
    el.addEventListener('mouseleave', () => ring.classList.remove('big'));
  });
}