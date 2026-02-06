// Hot Beans Web - Recruitment Website JavaScript

// =============================================
// Dark Mode Toggle
// =============================================

const darkModeToggle = document.getElementById('darkModeToggle');
const htmlElement = document.documentElement;

// Check for saved dark mode preference or use system preference
function initializeDarkMode() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme !== 'light' ? savedTheme : (prefersDark ? 'dark' : 'light');
    
    if (theme === 'dark') {
        htmlElement.setAttribute('data-theme', 'dark');
        updateDarkModeButton(true);
    }
}

// Update the dark mode button icon
function updateDarkModeButton(isDark) {
    if (darkModeToggle) {
        // Clear existing content
        darkModeToggle.innerHTML = '';
        // Add the appropriate sun or moon icon image
        const img = document.createElement('img');
        img.src = isDark ? 'Assets/Icons/icons8-sun-48.png' : 'Assets/Icons/icons8-moon-50.png';
        img.alt = isDark ? 'Light Mode' : 'Dark Mode';
        darkModeToggle.appendChild(img);
    }
}

// Toggle dark mode
if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateDarkModeButton(newTheme === 'dark');
    });
}

// Initialize dark mode on page load
document.addEventListener('DOMContentLoaded', initializeDarkMode);

// Multi-page website support
// Navigation now uses page links instead of anchor links

// Form validation and submission
const applicationForm = document.getElementById('applicationForm');

if (applicationForm) {
    applicationForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const fullName = document.getElementById('fullName').value.trim();
        const address = document.getElementById('address').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();
        const dob = document.getElementById('dob').value;
        const ni = document.getElementById('ni').value.trim();
        const position = document.getElementById('position').value;
        const referenceNumber = document.getElementById('referenceNumber').value.trim();
        const availability = document.getElementById('availability').value;
        const employmentType = document.getElementById('employmentType').value;
        const education = document.getElementById('education').value.trim();
        const certifications = document.getElementById('certifications').value.trim();
        const employmentHistory = document.getElementById('employmentHistory').value.trim();
        const technicalSkills = document.getElementById('technicalSkills').value.trim();
        const softSkills = document.getElementById('softSkills').value.trim();
        const computerSkills = document.getElementById('computerSkills').value.trim();
        const references = document.getElementById('references').value.trim();
        const supportingStatement = document.getElementById('supportingStatement').value.trim();
        const cvFile = document.getElementById('cv').files[0];
        const terms = document.getElementById('terms').checked;

        // Validate required fields
        let errors = [];

        if (!fullName) {
            errors.push('Full name is required');
        }

        if (!address) {
            errors.push('Address is required');
        }

        if (!phone) {
            errors.push('Phone number is required');
        } else if (!isValidPhone(phone)) {
            errors.push('Please enter a valid phone number');
        }

        if (!email) {
            errors.push('Email address is required');
        } else if (!isValidEmail(email)) {
            errors.push('Please enter a valid email address');
        }

        if (!position) {
            errors.push('Please select a position');
        }

        if (!availability) {
            errors.push('Availability/Start date is required');
        }

        if (!employmentType) {
            errors.push('Please select an employment type');
        }

        if (!education) {
            errors.push('Education information is required');
        }

        if (!employmentHistory) {
            errors.push('Employment history is required');
        }

        if (!technicalSkills) {
            errors.push('Technical skills are required');
        }

        if (!softSkills) {
            errors.push('Soft skills are required');
        }

        if (!references) {
            errors.push('References are required');
        }

        if (!supportingStatement) {
            errors.push('Supporting statement is required');
        }

        if (!cvFile) {
            errors.push('Please upload your CV');
        } else if (!isValidCVFile(cvFile)) {
            errors.push('CV must be a PDF, DOC, or DOCX file (max 5MB)');
        }

        if (!terms) {
            errors.push('You must agree to the terms and conditions');
        }

        // Display errors or submit form
        const errorContainer = document.getElementById('formErrors');
        
        if (errors.length > 0) {
            displayErrors(errors);
        } else {
            // Clear errors
            errorContainer.innerHTML = '';
            errorContainer.style.display = 'none';
            
            // Submit the form to Formspree using AJAX (no redirect)
            submitFormToFormspree(applicationForm);
        }
    });
}

// Submit form to Formspree via AJAX without redirect
function submitFormToFormspree(formElement) {
    const formDataObj = new FormData(formElement);
    
    fetch('https://formspree.io/f/mreqoopk', {
        method: 'POST',
        body: formDataObj,
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => response.json())
    .then(data => {
        if (data.ok) {
            // Show success message
            displaySuccessMessage();
            
            // Reset form
            applicationForm.reset();
        } else {
            // Show error message
            displayErrors(['There was an error submitting your application. Please try again.']);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        displayErrors(['There was an error submitting your application. Please try again.']);
    });
}

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation function
function isValidPhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

// CV file validation function
function isValidCVFile(file) {
    const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const maxSize = 5 * 1024 * 1024; // 5MB in bytes
    
    return validTypes.includes(file.type) && file.size <= maxSize;
}

// Display error messages
function displayErrors(errors) {
    const errorContainer = document.getElementById('formErrors');
    errorContainer.innerHTML = '<h3>Please fix the following errors:</h3><ul role="list">';
    
    errors.forEach(error => {
        errorContainer.innerHTML += `<li role="listitem">${error}</li>`;
    });
    
    errorContainer.innerHTML += '</ul>';
    errorContainer.style.display = 'block';
    errorContainer.setAttribute('role', 'alert');
    errorContainer.setAttribute('aria-live', 'assertive');
    
    // Scroll to errors
    errorContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    errorContainer.focus();
}

// Display success message
function displaySuccessMessage() {
    const errorContainer = document.getElementById('formErrors');
    errorContainer.innerHTML = '<div class="success-message"><h3>✓ Thank you for applying!</h3><p>We have received your application and will review it shortly. You will hear from us within 5-7 business days.</p></div>';
    errorContainer.style.display = 'block';
    errorContainer.setAttribute('role', 'status');
    errorContainer.setAttribute('aria-live', 'polite');
    errorContainer.className = 'success';
    
    // Scroll to success message
    errorContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    errorContainer.focus();
}

// Highlight active navigation item based on scroll position
window.addEventListener('scroll', function() {
    let current = '';
    
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('nav a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Toggle mobile menu (if needed for responsive design)
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// Close mobile menu when a link is clicked
if (navMenu) {
    document.querySelectorAll('#navMenu a').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            if (mobileMenuToggle) {
                mobileMenuToggle.classList.remove('active');
            }
        });
    });
}

// Add animation to elements on scroll
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.trainee-card, .job-card, .course-link').forEach(el => {
        observer.observe(el);
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    observeElements();
});

// Filter trainee profiles by role (optional enhancement)
function filterTrainees(role) {
    const trainees = document.querySelectorAll('.trainee-card');
    trainees.forEach(trainee => {
        if (role === 'all' || trainee.getAttribute('data-role') === role) {
            trainee.style.display = 'block';
        } else {
            trainee.style.display = 'none';
        }
    });
}
