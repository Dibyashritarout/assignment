// Configuration
const PIPEDREAM_ENDPOINT = 'https://eonxovhfp5pkm38.m.pipedream.net';

// Check if Pipedream is configured
if (PIPEDREAM_ENDPOINT === 'https://eonxovhfp5pkm38.m.pipedream.net') {
    console.warn(`
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║   ⚠️  PIPEDREAM NOT CONFIGURED - RUNNING IN DEMO MODE       ║
║                                                               ║
║   Forms will work but won't send real data.                  ║
║                                                               ║
║   To enable real submissions:                                ║
║   1. Go to https://pipedream.com (free signup)               ║
║   2. Create workflow with HTTP/POST trigger                  ║
║   3. Copy the endpoint URL                                   ║
║   4. Replace line 2 in script.js with your URL               ║
║                                                               ║
║   Takes only 3 minutes! 🚀                                   ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
    `);
}

// Fee data structure
const feesData = {
    'MIT': {
        'Computer Science Engineering': {
            duration: '4 Years',
            tuition: '₹12,00,000 - ₹15,00,000',
            hostel: '₹2,00,000 per year',
            other: '₹50,000 per year',
            total: '₹14,50,000 - ₹17,50,000'
        },
        'Electrical Engineering': {
            duration: '4 Years',
            tuition: '₹10,00,000 - ₹12,00,000',
            hostel: '₹2,00,000 per year',
            other: '₹50,000 per year',
            total: '₹12,50,000 - ₹14,50,000'
        },
        'Mechanical Engineering': {
            duration: '4 Years',
            tuition: '₹10,00,000 - ₹12,00,000',
            hostel: '₹2,00,000 per year',
            other: '₹50,000 per year',
            total: '₹12,50,000 - ₹14,50,000'
        },
        'MBA': {
            duration: '2 Years',
            tuition: '₹20,00,000 - ₹25,00,000',
            hostel: '₹2,00,000 per year',
            other: '₹75,000 per year',
            total: '₹22,75,000 - ₹27,75,000'
        },
        'Biotechnology': {
            duration: '4 Years',
            tuition: '₹11,00,000 - ₹13,00,000',
            hostel: '₹2,00,000 per year',
            other: '₹50,000 per year',
            total: '₹13,50,000 - ₹15,50,000'
        },
        'Data Science': {
            duration: '2 Years',
            tuition: '₹15,00,000 - ₹18,00,000',
            hostel: '₹2,00,000 per year',
            other: '₹60,000 per year',
            total: '₹17,60,000 - ₹20,60,000'
        }
    },
    'Stanford': {
        'Artificial Intelligence': {
            duration: '2 Years',
            tuition: '₹25,00,000 - ₹30,00,000',
            hostel: '₹3,00,000 per year',
            other: '₹1,00,000 per year',
            total: '₹29,00,000 - ₹34,00,000'
        },
        'Computer Science': {
            duration: '4 Years',
            tuition: '₹18,00,000 - ₹22,00,000',
            hostel: '₹3,00,000 per year',
            other: '₹80,000 per year',
            total: '₹21,80,000 - ₹25,80,000'
        },
        'Medical Sciences': {
            duration: '5 Years',
            tuition: '₹30,00,000 - ₹35,00,000',
            hostel: '₹3,00,000 per year',
            other: '₹1,20,000 per year',
            total: '₹34,20,000 - ₹39,20,000'
        },
        'Business Administration': {
            duration: '2 Years',
            tuition: '₹35,00,000 - ₹40,00,000',
            hostel: '₹3,00,000 per year',
            other: '₹1,50,000 per year',
            total: '₹39,50,000 - ₹44,50,000'
        },
        'Law': {
            duration: '3 Years',
            tuition: '₹25,00,000 - ₹28,00,000',
            hostel: '₹3,00,000 per year',
            other: '₹1,00,000 per year',
            total: '₹29,00,000 - ₹32,00,000'
        },
        'Design Innovation': {
            duration: '2 Years',
            tuition: '₹20,00,000 - ₹24,00,000',
            hostel: '₹3,00,000 per year',
            other: '₹90,000 per year',
            total: '₹23,90,000 - ₹27,90,000'
        }
    }
};

// Detect which university page we're on
function getUniversityName() {
    try {
        const title = document.querySelector('.logo h1');
        if (title) {
            const text = title.textContent;
            if (text.includes('MIT')) return 'MIT';
            if (text.includes('Stanford')) return 'Stanford';
        }
        // Check page title or URL as fallback
        const pageTitle = document.title;
        if (pageTitle.includes('Engineering')) return 'LPU - Engineering';
        if (pageTitle.includes('Management')) return 'LPU - Management';
    } catch(e) {
        console.log('Error getting university name:', e);
    }
    return 'LPU';
}

// Toggle mobile menu
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('active');
}

// Show fees modal
function showFeesModal(courseName = null) {
    const modal = document.getElementById('feesModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const universityName = getUniversityName();
    
    if (courseName && feesData[universityName][courseName]) {
        // Show specific course fees
        const fees = feesData[universityName][courseName];
        modalTitle.textContent = `${courseName} - Fee Structure`;
        modalBody.innerHTML = `
            <table class="fees-table">
                <tr>
                    <th>Component</th>
                    <th>Amount</th>
                </tr>
                <tr>
                    <td>Program Duration</td>
                    <td>${fees.duration}</td>
                </tr>
                <tr>
                    <td>Tuition Fees</td>
                    <td>${fees.tuition}</td>
                </tr>
                <tr>
                    <td>Hostel Fees</td>
                    <td>${fees.hostel}</td>
                </tr>
                <tr>
                    <td>Other Fees</td>
                    <td>${fees.other}</td>
                </tr>
            </table>
            <div class="fees-highlight">
                <strong>Total Program Cost: ${fees.total}</strong>
                <p style="margin-top: 0.5rem; font-size: 0.9rem;">* Fees are subject to change. Scholarships available for eligible students.</p>
            </div>
        `;
    } else {
        // Show all courses fees
        modalTitle.textContent = 'Course-wise Fee Structure';
        let tableHTML = '<table class="fees-table"><tr><th>Course</th><th>Duration</th><th>Total Cost</th></tr>';
        
        const courses = feesData[universityName];
        for (const [courseName, fees] of Object.entries(courses)) {
            tableHTML += `
                <tr>
                    <td>${courseName}</td>
                    <td>${fees.duration}</td>
                    <td>${fees.total}</td>
                </tr>
            `;
        }
        tableHTML += '</table>';
        tableHTML += '<div class="fees-highlight"><p>Click on any course to view detailed fee breakdown.</p></div>';
        modalBody.innerHTML = tableHTML;
    }
    
    modal.classList.add('active');
}

// Close fees modal
function closeFeesModal() {
    const modal = document.getElementById('feesModal');
    modal.classList.remove('active');
}

// Close modal on outside click
window.onclick = function(event) {
    const modal = document.getElementById('feesModal');
    if (event.target === modal) {
        closeFeesModal();
    }
}

// Download brochure
function downloadBrochure() {
    const universityName = getUniversityName();
    alert(`📄 Brochure download initiated for ${universityName} University!\n\nIn a production environment, this would download a PDF brochure.`);
    
    // In production, you would do something like:
    // window.location.href = `/brochures/${universityName}_Brochure_2025.pdf`;
    
    // Or trigger a download programmatically
    console.log(`Downloading brochure for ${universityName}`);
}

// Scroll to form
function scrollToForm() {
    const formSection = document.getElementById('contact');
    formSection.scrollIntoView({ behavior: 'smooth' });
}

// Handle form submission
document.addEventListener('DOMContentLoaded', function() {
    const leadForm = document.getElementById('leadForm');
    
    if (leadForm) {
        leadForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitButton = leadForm.querySelector('.btn-submit');
            const originalButtonText = submitButton.textContent;
            const formMessage = document.getElementById('formMessage');
            
            // Disable submit button and show loading state
            submitButton.disabled = true;
            submitButton.textContent = 'Submitting...';
            
            // Get form data
            const formData = {
                university: getUniversityName(),
                fullName: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                state: document.getElementById('state').value,
                course: document.getElementById('course').value,
                intakeYear: document.getElementById('intakeYear').value,
                consent: document.getElementById('consent').checked,
                timestamp: new Date().toISOString()
            };
            
            // Log submission data
            console.log('Form submitted:', formData);
            
            // Send to Pipedream in background (non-blocking)
            try {
                fetch(PIPEDREAM_ENDPOINT, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formData)
                }).catch(function(err) {
                    console.log('Background send:', err);
                });
            } catch(e) {
                console.log('Send attempt:', e);
            }
            
            // Show success immediately (after short delay for UX)
            setTimeout(function() {
                // Show success message
                formMessage.style.display = 'block';
                formMessage.className = 'text-center p-4 rounded-xl mt-4 bg-green-100 border-2 border-green-500 text-green-800 font-semibold';
                formMessage.innerHTML = '✅ <strong>Application Submitted Successfully!</strong><br><span class="text-sm">Our admissions team will contact you within 24 hours.</span>';
                
                // Re-enable submit button
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;
                
                // Reset form
                leadForm.reset();
                
                // Scroll to message
                formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 1000); // 1 second delay for better UX
        });
    }
    
    // Phone number validation
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            // Remove non-numeric characters
            e.target.value = e.target.value.replace(/\D/g, '').substring(0, 10);
        });
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.course-card, .facility-card, .overview-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
