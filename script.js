// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing upload functions...');
  
  // Initialize upload functions
  initializeUploadFunctions();
});

function initializeUploadFunctions() {
  // Check if elements exist
  const photoBtn = document.getElementById("uploadPhotoBtn");
  const certBtn = document.getElementById("uploadCertBtn");
  
  console.log('Photo button:', photoBtn);
  console.log('Cert button:', certBtn);
  
  if (photoBtn) {
    setupPhotoUpload();
  }
  if (certBtn) {
    setupCertificateUpload();
  }
}

// Smooth scroll effect for navigation links
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    window.scrollTo({
      top: targetSection.offsetTop - 60,
      behavior: 'smooth'
    });
  });
});

// Add fade-in animation when sections enter viewport
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
});

document.querySelectorAll('section').forEach(section => {
  observer.observe(section);
});

// Highlight current section in navbar
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// Update footer year automatically
const yearSpan = document.createElement('span');
yearSpan.textContent = new Date().getFullYear();
document.querySelector('footer p').innerHTML = `&copy; ${yearSpan.textContent} Naren Loganathan. All Rights Reserved.`;

// GitHub profile link functionality
document.querySelector('.github-link-btn').addEventListener('click', function(e) {
  e.preventDefault();
  window.open('https://github.com/narenmaster23', '_blank');
});

// ---------- PERSONAL PHOTO UPLOAD ----------
function setupPhotoUpload() {
  document.getElementById("uploadPhotoBtn").addEventListener("click", function () {
    const photoInput = document.getElementById("photoInput");
    const photoPreview = document.getElementById("photoPreview");
    const profilePhoto = document.getElementById("profilePhoto");
    const photoPlaceholder = document.getElementById("photoPlaceholder");
    
    photoPreview.innerHTML = "";

    if (photoInput.files.length === 0) {
      alert("Please select a photo to upload!");
      return;
    }

    const file = photoInput.files[0];
    
    // Check if file is an image
    if (!file.type.startsWith('image/')) {
      alert("Please select a valid image file!");
      return;
    }
    
    const reader = new FileReader();
    
    reader.onload = function (e) {
      // Update hero section photo
      profilePhoto.src = e.target.result;
      profilePhoto.style.display = "block";
      photoPlaceholder.style.display = "none";
      
      // Show preview in upload section
      const img = document.createElement("img");
      img.src = e.target.result;
      img.alt = "Profile Photo Preview";
      img.style.cssText = "max-width: 200px; max-height: 200px; border-radius: 50%; border: 4px solid #00bcd4; box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);";
      photoPreview.appendChild(img);
      
      // Save to localStorage for persistence
      localStorage.setItem('profilePhoto', e.target.result);
      
      alert("Photo uploaded successfully! Your profile photo has been updated.");
    };
    
    reader.onerror = function() {
      alert("Error reading the file. Please try again.");
    };
    
    reader.readAsDataURL(file);
  });
}

// Load saved photo on page load
window.addEventListener('load', function() {
  const savedPhoto = localStorage.getItem('profilePhoto');
  if (savedPhoto) {
    const profilePhoto = document.getElementById("profilePhoto");
    const photoPlaceholder = document.getElementById("photoPlaceholder");
    
    profilePhoto.src = savedPhoto;
    profilePhoto.style.display = "block";
    photoPlaceholder.style.display = "none";
  }
});

// ---------- CERTIFICATE UPLOAD ----------
function setupCertificateUpload() {
  document.getElementById("uploadCertBtn").addEventListener("click", function () {
  const certInput = document.getElementById("certInput");
  const certPreview = document.getElementById("certPreview");
  certPreview.innerHTML = "";

  if (certInput.files.length === 0) {
    alert("Please select at least one certificate image to upload!");
    return;
  }

  for (const file of certInput.files) {
    const reader = new FileReader();
    reader.onload = function (e) {
      const img = document.createElement("img");
      img.src = e.target.result;
      img.style.cssText = "width: 100%; height: 220px; object-fit: cover; border-radius: 12px; box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1); transition: transform 0.3s ease, box-shadow 0.3s ease;";
      img.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.boxShadow = '0 6px 15px rgba(0, 0, 0, 0.15)';
      });
      img.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.1)';
      });
      certPreview.appendChild(img);
    };
    reader.readAsDataURL(file);
  }
  });
}
