// Render Featured Projects
//HolaPrueba
document.addEventListener('DOMContentLoaded', () => {
    if (typeof projectsData === 'undefined') {
        console.error('projectsData is not defined. Check projects.js loading.');
        return;
    }
    const grid = document.getElementById('featuredProjectsGrid');
    if (grid) {
        const featured = projectsData.slice(0, 3); // Show first 3 projects

        grid.innerHTML = featured.map((p, index) => `
            <div class="col-lg-4 col-md-6 fade-in-up" data-delay="${(index + 1) * 100}">
                <div class="project-card">
                    <div class="project-image">
                        <img src="${p.images[0]}" alt="${p.title}" loading="lazy">
                    </div>
                    <div class="project-content">
                        <h3 class="project-title">${p.title}</h3>
                        <p class="project-description">
                            ${p.description.substring(0, 100)}...
                        </p>
                        <div class="project-tags">
                            ${p.technologies.slice(0, 3).map(t => `<span class="tag">${t}</span>`).join('')}
                        </div>
                        <button type="button" class="btn btn-link project-link" data-bs-toggle="modal" data-bs-target="#projectModal" data-project-id="${p.id}">
                            Ver detalles
                            <i class="bi bi-chevron-right ms-1"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        // Re-trigger animations for dynamically added elements
        setTimeout(animateOnScroll, 100);
    }
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarCollapse = document.getElementById('navbarNav');
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                new bootstrap.Collapse(navbarCollapse, { toggle: false }).hide();
            }
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Animation on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right');
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < window.innerHeight - 100) {
            const delay = element.getAttribute('data-delay') || 0;
            setTimeout(() => element.classList.add('animate'), delay);
        }
    });
}

// Skill bars animation
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const barTop = bar.getBoundingClientRect().top;
        if (barTop < window.innerHeight - 100 && !bar.classList.contains('animated')) {
            bar.style.width = bar.getAttribute('data-width') + '%';
            bar.classList.add('animated');
        }
    });
}

// Navbar scroll effect
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar-custom');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(20, 30, 48, 0.7)';
    } else {
        navbar.style.background = 'var(--glass-bg)';
    }
}

// Contact form handling (mailto fallback)
// Contact form handling (Fake API Quota)
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // 1. Loading State
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Enviando...';

    const formFeedback = document.getElementById('formFeedback');
    formFeedback.style.display = 'none';

    // 2. Simulate API Call (2 seconds)
    setTimeout(() => {
        // 3. Show Error Modal
        const errorModal = new bootstrap.Modal(document.getElementById('errorModal'));
        errorModal.show();

        // 4. Reset Button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;

        // Optional: Reset form
        // this.reset(); 
    }, 2000);
});

// Modal population
const projectModal = document.getElementById('projectModal');
projectModal.addEventListener('show.bs.modal', event => {
    const button = event.relatedTarget;
    const projectId = button.getAttribute('data-project-id');
    const project = projectsData.find(p => p.id == projectId);

    if (project) {
        document.getElementById('modalProjectImage').src = project.images[0];
        document.getElementById('modalProjectTitle').textContent = project.title;
        document.getElementById('modalProjectFullDescription').textContent = project.description;
        document.getElementById('modalProjectTechs').textContent = project.technologies.join(', ');
        document.getElementById('modalProjectImpact').textContent = project.impact;
        const demoLink = document.getElementById('modalProjectDemoLink');
        const repoLink = document.getElementById('modalProjectRepoLink');

        if (project.liveUrl) {
            demoLink.style.display = 'inline-block';
            demoLink.href = project.liveUrl;
        } else {
            demoLink.style.display = 'none';
        }

        if (project.githubUrl) {
            repoLink.style.display = 'inline-block';
            repoLink.href = project.githubUrl;
        } else {
            repoLink.style.display = 'none';
        }
    }
});

// Event listeners
window.addEventListener('load', () => {
    animateOnScroll();
    animateSkillBars();
});
window.addEventListener('scroll', () => {
    animateOnScroll();
    animateSkillBars();
    handleNavbarScroll();
});
