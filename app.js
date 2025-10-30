// Navigation functionality
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const quickLinkCards = document.querySelectorAll('.quick-link');

// Function to show section
function showSection(sectionId) {
  // Hide all sections
  sections.forEach(section => {
    section.classList.remove('active-section');
  });

  // Remove active class from all nav links
  navLinks.forEach(link => {
    link.classList.remove('active');
  });

  // Show selected section
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.add('active-section');
  }

  // Add active class to corresponding nav link
  const activeLink = document.querySelector(`[data-section="${sectionId}"]`);
  if (activeLink) {
    activeLink.classList.add('active');
  }

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Add click event listeners to navigation links
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const sectionId = link.getAttribute('data-section');
    showSection(sectionId);
    
    // Update URL hash without scrolling
    history.pushState(null, null, `#${sectionId}`);
  });
});

// Add click event listeners to quick links
quickLinkCards.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const sectionId = link.getAttribute('data-section');
    showSection(sectionId);
    
    // Update URL hash without scrolling
    history.pushState(null, null, `#${sectionId}`);
  });
});

// Add click event listeners to footer links
const footerLinks = document.querySelectorAll('.footer-link');
footerLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const sectionId = link.getAttribute('data-section');
    showSection(sectionId);
    
    // Update URL hash without scrolling
    history.pushState(null, null, `#${sectionId}`);
  });
});

// Handle browser back/forward buttons
window.addEventListener('popstate', () => {
  const hash = window.location.hash.substring(1);
  if (hash) {
    showSection(hash);
  } else {
    showSection('startseite');
  }
});

// Check URL hash on page load
window.addEventListener('DOMContentLoaded', () => {
  const hash = window.location.hash.substring(1);
  if (hash) {
    showSection(hash);
  }
});

// Gallery tab functionality
const tabButtons = document.querySelectorAll('.tab-button');
const galleryContents = document.querySelectorAll('.gallery-content');

tabButtons.forEach(button => {
  button.addEventListener('click', () => {
    const tabId = button.getAttribute('data-tab');

    // Remove active class from all tab buttons
    tabButtons.forEach(btn => {
      btn.classList.remove('active');
    });

    // Hide all gallery contents
    galleryContents.forEach(content => {
      content.classList.remove('active-gallery');
    });

    // Add active class to clicked button
    button.classList.add('active');

    // Show corresponding gallery content
    const targetGallery = document.getElementById(tabId);
    if (targetGallery) {
      targetGallery.classList.add('active-gallery');
    }
  });
});

// Contact form functionality
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Get form values
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  // Validate form (basic validation, browser does most of it)
  if (name && email && message) {
    // Hide form
    contactForm.style.display = 'none';

    // Show success message
    formSuccess.classList.remove('hidden');

    // Reset form after a delay
    setTimeout(() => {
      contactForm.reset();
      contactForm.style.display = 'block';
      formSuccess.classList.add('hidden');
    }, 5000);
  }
});