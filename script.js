// Navbar scroll effect
window.addEventListener('scroll', function () {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 40) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// Mobile menu toggle
document.getElementById('mobileToggle').addEventListener('click', function () {
  document.getElementById('navMenu').classList.toggle('open');
  this.classList.toggle('active');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-menu a').forEach(function (link) {
  link.addEventListener('click', function () {
    document.getElementById('navMenu').classList.remove('open');
    document.getElementById('mobileToggle').classList.remove('active');
  });
});
