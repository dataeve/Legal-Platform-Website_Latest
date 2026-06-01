// Search functionality for templates
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchTemplates');
    
    if (searchInput) {
        searchInput.addEventListener('keyup', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const templateCategories = document.querySelectorAll('.template-detail');
            
            templateCategories.forEach(category => {
                const categoryText = category.textContent.toLowerCase();
                
                if (categoryText.includes(searchTerm)) {
                    category.style.display = 'block';
                    
                    // Highlight matching rows in tables
                    const rows = category.querySelectorAll('tbody tr');
                    rows.forEach(row => {
                        const rowText = row.textContent.toLowerCase();
                        if (searchTerm === '' || rowText.includes(searchTerm)) {
                            row.style.display = '';
                            row.style.background = rowText.includes(searchTerm) && searchTerm !== '' ? '#fef3c7' : '';
                        } else {
                            row.style.display = 'none';
                        }
                    });
                } else {
                    category.style.display = 'none';
                }
            });
        });
    }

    // Smooth scroll for anchor links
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

    // Mobile menu toggle (if needed in future)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            document.querySelector('.nav-menu').classList.toggle('active');
        });
    }

    // Print-friendly tracker
    const printBtn = document.querySelector('.print-tracker');
    if (printBtn) {
        printBtn.addEventListener('click', function() {
            window.print();
        });
    }

    // Progress tracking (localStorage for future enhancement)
    const saveProgress = (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.log('Could not save progress:', e);
        }
    };

    const loadProgress = (key) => {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.log('Could not load progress:', e);
            return null;
        }
    };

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

    // Observe cards for animation
    document.querySelectorAll('.card, .phase-section, .template-detail').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });

    // Copy template reference to clipboard
    const copyBtns = document.querySelectorAll('.copy-template-ref');
    copyBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const templateName = this.dataset.template;
            const path = `legal-reentry-india/07-reusable-drafts/${templateName}`;
            
            navigator.clipboard.writeText(path).then(() => {
                const originalText = this.textContent;
                this.textContent = 'Copied!';
                setTimeout(() => {
                    this.textContent = originalText;
                }, 2000);
            }).catch(err => {
                console.error('Could not copy text:', err);
            });
        });
    });

    // Forum picker helper (for future interactive form)
    const forumData = {
        civil: ['District Court, Ernakulam', 'Kerala High Court'],
        banking: ['DRT Ernakulam', 'JMFC / Metropolitan Magistrate', 'Kerala HC'],
        writs: ['Kerala High Court'],
        service: ['KAT Ernakulam', 'CAT'],
        mact: ['MACT Ernakulam'],
        land: ['District Court', 'Rent Control Court', 'Kerala HC'],
        corporate: ['NCLT Kochi', 'Commercial Court', 'Kerala HC'],
        labour: ['Labour Court'],
        consumer: ['Consumer Commission', 'Insurance Ombudsman']
    };

    // Log initialization
    console.log('Legal Re-entry Hub initialized');
    console.log('Templates loaded: 47+');
    console.log('Kerala data sources integrated');
});

// Utility functions
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function calculateWeeksSince(startDate) {
    const now = new Date();
    const start = new Date(startDate);
    const diffTime = Math.abs(now - start);
    const diffWeeks = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 7));
    return diffWeeks;
}

// Export for potential future modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        saveProgress,
        loadProgress,
        formatDate,
        calculateWeeksSince,
        forumData
    };
}
