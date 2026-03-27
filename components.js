function loadComponents() {
  const header = `
    <header>
      <div class="container navbar">
        <a href="index.html" class="logo-container">
          <div class="logo-icon" style="width: 50px; height: 50px; background: var(--primary-red); border-radius: 5px; display: flex; align-items: center; justify-content: center; color: white; font-weight: 800; font-size: 1.5rem;">C</div>
          <div class="logo-text">CSPS<br><span style="font-size: 1rem; color: var(--body-charcoal); font-weight: 600;">Chatnaya Sethi Public School</span></div>
        </a>
        <nav class="nav-links">
          <a href="index.html" class="nav-link">Home</a>
          <a href="aboutus.html" class="nav-link">About Us</a>
          <a href="why-csps.html" class="nav-link">Why CSPS?</a>
          <a href="admission.html" class="nav-link">Admission</a>
          <a href="events.html" class="nav-link">Events</a>
          <a href="gallery.html" class="nav-link">Gallery</a>
          <a href="downloads.html" class="nav-link">Downloads</a>
          <a href="contactus.html" class="nav-link">Contact Us</a>
        </nav>
        <a href="admission.html" class="btn-enquiry">Admission Enquiry</a>
        <div class="mobile-menu-btn" style="display: none; font-size: 1.5rem; color: var(--nav-blue); cursor: pointer;">
          <i class="fas fa-bars"></i>
        </div>
      </div>
    </header>
  `;

  const footer = `
    <footer>
      <div class="container footer-grid">
        <div class="footer-col">
          <h3>CSPS School</h3>
          <p>Where Every Child's Journey Begins with Joy and Purpose. A nurturing environment for little learners.</p>
          <div style="margin-top: 20px;">
            <p><strong>Address:</strong> Chatnaya Sethi Public School, Sector 15, Rohini, Delhi</p>
          </div>
        </div>
        <div class="footer-col">
          <h3>Quick Links</h3>
          <ul class="footer-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="aboutus.html">About Us</a></li>
            <li><a href="why-csps.html">Why CSPS?</a></li>
            <li><a href="admission.html">Admission</a></li>
            <li><a href="events.html">Events Grid</a></li>
            <li><a href="gallery.html">Photo Gallery</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>Contact Details</h3>
          <ul class="footer-links">
            <li><i class="fas fa-phone"></i> +91-98110 54101</li>
            <li><i class="fas fa-envelope"></i> contact@csps.edu.in</li>
            <li><i class="fas fa-map-marker-alt"></i> <a href="#">Open in Google Maps</a></li>
          </ul>
          <div style="margin-top: 20px; display: flex; gap: 15px;">
            <a href="#" style="background: white; color: var(--primary-red); width: 35px; height: 35px; border-radius: 50%; display: flex; align-items: center; justify-content: center;"><i class="fab fa-facebook-f"></i></a>
            <a href="#" style="background: white; color: var(--primary-red); width: 35px; height: 35px; border-radius: 50%; display: flex; align-items: center; justify-content: center;"><i class="fab fa-instagram"></i></a>
          </div>
        </div>
      </div>
      <div class="container footer-bottom">
        &copy; 2025 CSPS Chatnaya Sethi Public School. All Rights Reserved.
      </div>
    </footer>
  `;

  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer);

  // Set active link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    }
  });

  // Mobile menu toggle
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  
  if (window.innerWidth <= 1024) {
    mobileBtn.style.display = 'block';
  }

  mobileBtn?.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    if (navLinks.style.display === 'flex') {
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '90px';
      navLinks.style.left = '0';
      navLinks.style.width = '100%';
      navLinks.style.background = 'white';
      navLinks.style.padding = '20px';
      navLinks.style.borderBottom = '3px solid var(--primary-red)';
    }
  });
}

document.addEventListener('DOMContentLoaded', loadComponents);
