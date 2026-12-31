const mobileMenu = document.getElementById('mobileMenu');
const navLinks = document.getElementById('navLinks');
const navItems = document.querySelectorAll('.nav-link');
const themeSwitch = document.getElementById('themeSwitch');
const settingsToggle = document.getElementById('settingsToggle');
const settingsPanel = document.getElementById('settingsPanel');
const settingsClose = document.getElementById('settingsClose');
const rocketButton = document.getElementById('rocketButton');

// Mobile navigation.
mobileMenu.addEventListener('click', function () {
  navLinks.classList.toggle('open');
});

navItems.forEach(function (link) {
  link.addEventListener('click', function () {
    navLinks.classList.remove('open');
  });
});

// Light and dark theme.
function toggleTheme() {
  document.body.classList.toggle('light-theme');
  themeSwitch.textContent = document.body.classList.contains('light-theme') ? '☀' : '☾';
}

themeSwitch.addEventListener('click', toggleTheme);
document.getElementById('panelTheme').addEventListener('click', toggleTheme);

// Open and close the appearance settings panel.
settingsToggle.addEventListener('click', function () {
  settingsPanel.classList.toggle('open');
});

settingsClose.addEventListener('click', function () {
  settingsPanel.classList.remove('open');
});

// Change the main accent color.
const colorButtons = document.querySelectorAll('.color-dot');

colorButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const color = button.dataset.color;
    document.body.dataset.color = color;

    colorButtons.forEach(function (item) {
      item.classList.remove('selected');
    });

    button.classList.add('selected');
  });
});

// Restore the original appearance.
document.getElementById('resetSettings').addEventListener('click', function () {
  document.body.removeAttribute('data-color');
  document.body.classList.remove('light-theme');
  themeSwitch.textContent = '☾';

  colorButtons.forEach(function (button) {
    button.classList.toggle('selected', button.dataset.color === 'red');
  });
});

// Filter portfolio cards with a small fade and lift transition.
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach(function (item) {
      item.classList.remove('active');
    });
    button.classList.add('active');

    portfolioCards.forEach(function (card, index) {
      const shouldShow = selectedFilter === 'all' || card.dataset.category === selectedFilter;

      if (shouldShow) {
        card.classList.remove('hide');
        card.style.animation = 'none';
        card.offsetHeight;
        card.style.animation = 'cardEnter .45s ease both';
        card.style.animationDelay = (index % 3) * 60 + 'ms';
      } else {
        card.classList.add('hide');
      }
    });
  });
});

// Reveal sections when they enter the viewport.
const revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll('.reveal').forEach(function (item) {
  revealObserver.observe(item);
});

// Animate the skill progress bars when the skills section is visible.
const skillsSection = document.getElementById('skills');
const skillObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      document.querySelectorAll('.skill-bar i').forEach(function (bar) {
        bar.style.width = bar.dataset.width;
      });
      skillObserver.disconnect();
    }
  });
}, {
  threshold: 0.25
});

skillObserver.observe(skillsSection);

// Highlight the current navigation item while scrolling.
const sections = document.querySelectorAll('main section[id]');

window.addEventListener('scroll', function () {
  let currentSection = 'home';

  sections.forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 160) {
      currentSection = section.id;
    }
  });

  navItems.forEach(function (link) {
    link.classList.toggle('active', link.getAttribute('href') === '#' + currentSection);
  });

  if (window.scrollY > 500) {
    rocketButton.classList.add('show');
  } else {
    rocketButton.classList.remove('show');
  }
});

rocketButton.addEventListener('click', function () {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Contact form front-end validation and confirmation.
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function (event) {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  formMessage.textContent = 'شكراً لك! تم استلام بيانات الرسالة في النموذج.';
  contactForm.reset();
});

// Start with the hero content visible.
document.querySelectorAll('.hero-content, .hero-photo-area').forEach(function (item) {
  item.classList.add('hero-ready');
});
