// ============================================
// TYPEWRITER EFFECT
// ============================================

class TypewriterEffect {
    constructor(elementId, phrases, typingSpeed = 80, deletingSpeed = 50, delay = 2000) {
        this.element = document.getElementById(elementId);
        this.phrases = phrases;
        this.typingSpeed = typingSpeed;
        this.deletingSpeed = deletingSpeed;
        this.delay = delay;
        this.currentPhraseIndex = 0;
        this.currentCharIndex = 0;
        this.isDeleting = false;
        this.init();
    }

    init() {
        this.type();
    }

    type() {
        const currentPhrase = this.phrases[this.currentPhraseIndex];
        const displayText = currentPhrase.substring(0, this.currentCharIndex);
        this.element.textContent = displayText;

        if (!this.isDeleting) {
            // Typing phase
            if (this.currentCharIndex < currentPhrase.length) {
                this.currentCharIndex++;
                setTimeout(() => this.type(), this.typingSpeed);
            } else {
                // Finished typing, wait before deleting
                setTimeout(() => {
                    this.isDeleting = true;
                    this.type();
                }, this.delay);
            }
        } else {
            // Deleting phase
            if (this.currentCharIndex > 0) {
                this.currentCharIndex--;
                setTimeout(() => this.type(), this.deletingSpeed);
            } else {
                // Finished deleting, move to next phrase
                this.isDeleting = false;
                this.currentPhraseIndex = (this.currentPhraseIndex + 1) % this.phrases.length;
                setTimeout(() => this.type(), this.typingSpeed);
            }
        }
    }
}

// Initialize Typewriter
const typewriterPhrases = [
    'Digital Product Designer',
    'UI/UX Designer',
    '3D Artist',
    'Frontend Developer',
    'Creative Developer'
];

new TypewriterEffect('typewriter', typewriterPhrases, 100, 50, 2500);

// ============================================
// DRAGGABLE ELEMENTS
// ============================================

class DraggableElement {
    constructor(element) {
        this.element = element;
        this.offsetX = 0;
        this.offsetY = 0;
        this.isDragging = false;
        this.init();
    }

    init() {
        this.element.addEventListener('mousedown', (e) => this.startDrag(e));
        document.addEventListener('mousemove', (e) => this.drag(e));
        document.addEventListener('mouseup', () => this.stopDrag());
        
        // Touch support
        this.element.addEventListener('touchstart', (e) => this.startDrag(e.touches[0]));
        document.addEventListener('touchmove', (e) => this.drag(e.touches[0]));
        document.addEventListener('touchend', () => this.stopDrag());
    }

    startDrag(e) {
        if (e.target === this.element) {
            this.isDragging = true;
            const rect = this.element.getBoundingClientRect();
            this.offsetX = e.clientX - rect.left;
            this.offsetY = e.clientY - rect.top;
            this.element.style.cursor = 'grabbing';
        }
    }

    drag(e) {
        if (this.isDragging) {
            const x = e.clientX - this.offsetX;
            const y = e.clientY - this.offsetY;
            this.element.style.left = x + 'px';
            this.element.style.top = y + 'px';
            this.element.style.position = 'fixed';
            this.element.style.zIndex = '1000';
        }
    }

    stopDrag() {
        this.isDragging = false;
        this.element.style.cursor = 'grab';
    }
}

// Initialize draggable elements
document.querySelectorAll('.draggable-element').forEach(element => {
    new DraggableElement(element);
});

// ============================================
// PROJECT FILTERING
// ============================================

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const category = button.getAttribute('data-category');
        
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Filter projects
        projectCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            
            if (category === 'all' || cardCategory === category) {
                card.classList.remove('hidden');
                // Trigger reflow to restart animation
                void card.offsetWidth;
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// ============================================
// SKILLS CLOUD
// ============================================

const skillsData = [
    { name: 'React', category: 'frontend' },
    { name: 'TypeScript', category: 'frontend' },
    { name: 'JavaScript', category: 'frontend' },
    { name: 'HTML/CSS', category: 'frontend' },
    { name: 'Node.js', category: 'backend' },
    { name: 'Firebase', category: 'backend' },
    { name: 'MongoDB', category: 'backend' },
    { name: 'C++', category: 'backend' },
    { name: 'C#', category: 'backend' },
    { name: 'Figma', category: 'design' },
    { name: 'Blender', category: 'design' },
    { name: 'Adobe XD', category: 'design' },
    { name: 'Photoshop', category: 'design' },
    { name: 'AWS', category: 'cloud' },
    { name: 'Docker', category: 'devops' },
    { name: 'Git', category: 'tools' },
    { name: 'GraphQL', category: 'backend' },
    { name: 'REST APIs', category: 'backend' },
    { name: 'UI Design', category: 'design' },
    { name: 'UX Design', category: 'design' }
];

function initSkillsCloud() {
    const skillsCloud = document.getElementById('skillsCloud');
    
    skillsData.forEach(skill => {
        const skillItem = document.createElement('div');
        skillItem.className = 'skill-item';
        skillItem.innerHTML = `
            ${skill.name}
            <div class="skill-tooltip">${skill.category}</div>
        `;
        skillsCloud.appendChild(skillItem);
    });
}

initSkillsCloud();

// ============================================
// SMOOTH SCROLLING & NAVIGATION
// ============================================

const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ============================================
// BACK TO TOP BUTTON
// ============================================

const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// DARK MODE TOGGLE
// ============================================

const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to light
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    htmlElement.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    htmlElement.classList.toggle('dark-mode');
    const isDarkMode = htmlElement.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
});

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('.project-card, .scrapbook-card, .timeline-item, .cert-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// ============================================
// TOOLTIP HOVER EFFECTS
// ============================================

const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    const detailsBtn = card.querySelector('.details-btn');
    
    if (detailsBtn) {
        detailsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Create a simple tooltip
            const tooltip = document.createElement('div');
            tooltip.textContent = 'Created by me!';
            tooltip.style.cssText = `
                position: absolute;
                top: -30px;
                left: 50%;
                transform: translateX(-50%);
                background: #5A3C62;
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 12px;
                white-space: nowrap;
                z-index: 100;
            `;
            card.style.position = 'relative';
            card.appendChild(tooltip);
            
            setTimeout(() => {
                tooltip.remove();
            }, 2000);
        });
    }
});

// ============================================
// INITIALIZATION COMPLETE
// ============================================

console.log('🎨 Jasmine\'s Portfolio loaded successfully!');
console.log('✨ Try dragging the floating elements around!');
console.log('🎯 Click on project categories to filter!');