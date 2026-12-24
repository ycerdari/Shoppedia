document.addEventListener('DOMContentLoaded', function() {
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 50) {
            navbar.style.padding = '5px 0';
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
        } else {
            navbar.style.padding = '10px 0';
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        }
        
        updateActiveNavLink();
    });
    
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id], header[id], div[id]');
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}` || 
                (current === 'home' && link.getAttribute('href') === '#home')) {
                link.classList.add('active');
            }
        });
    }
    
    updateActiveNavLink();
    
    const filterLinks = document.querySelectorAll('.filter-nav');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const filterValue = this.getAttribute('data-filter');
            
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                if (btn.getAttribute('data-filter') === filterValue) {
                    btn.classList.add('active');
                }
            });
            
            const targetFilterBtn = document.querySelector(`.filter-btn[data-filter="${filterValue}"]`);
            if (targetFilterBtn) {
                targetFilterBtn.click();
            }
            
            const platformsSection = document.getElementById('platforms-section');
            if (platformsSection) {
                window.scrollTo({
                    top: platformsSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
            
            const navbarCollapse = document.getElementById('navbarCollapse');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });
    
    document.querySelectorAll('.navbar-nav .nav-link, .dropdown-item').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href && href.startsWith('#')) {
                e.preventDefault();
                
                if (this.classList.contains('filter-nav')) return;
                
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    if (targetId === 'about') {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                        
                        document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
                            link.classList.remove('active');
                        });
                        this.classList.add('active');
                        
                        const navbarCollapse = document.getElementById('navbarCollapse');
                        if (navbarCollapse.classList.contains('show')) {
                            const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                            bsCollapse.hide();
                        }
                        return;
                    }
                    
                    const resourceSections = [
                        'shopping-tips', 
                        'shipping-guide', 
                        'safety-tips', 
                        'discount-codes', 
                        'sale-calendar', 
                        'cart'
                    ];
                    
                    resourceSections.forEach(sectionId => {
                        const section = document.getElementById(sectionId);
                        if (section) section.style.display = 'none';
                    });
                    
                    targetElement.style.display = 'block';
                    
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
                        link.classList.remove('active');
                    });
                    
                    const navLink = document.querySelector(`.navbar-nav .nav-link[href="#${targetId}"]`);
                    if (navLink) {
                        navLink.classList.add('active');
                    } else {
                        const parentDropdown = this.closest('.dropdown-menu');
                        if (parentDropdown) {
                            const dropdownToggle = parentDropdown.previousElementSibling;
                            if (dropdownToggle && dropdownToggle.classList.contains('nav-link')) {
                                dropdownToggle.classList.add('active');
                            }
                        }
                    }
                    
                    const navbarCollapse = document.getElementById('navbarCollapse');
                    if (navbarCollapse.classList.contains('show')) {
                        const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                        bsCollapse.hide();
                    }
                }
            }
        });
    });
    
    const resourceSections = ['shipping-guide', 'safety-tips', 'discount-codes', 'sale-calendar', 'cart'];
    resourceSections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (section) section.style.display = 'none';
    });
    
    const shoppingTips = document.getElementById('shopping-tips');
    if (shoppingTips) shoppingTips.style.display = 'block';
    
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.addEventListener('click', function(e) {
            e.preventDefault();
            
            const resourceSections = [
                'shopping-tips', 
                'shipping-guide', 
                'safety-tips', 
                'discount-codes', 
                'sale-calendar', 
                'cart'
            ];
            
            resourceSections.forEach(sectionId => {
                const section = document.getElementById(sectionId);
                if (section) section.style.display = 'none';
            });
            
            const cartSection = document.getElementById('cart');
            if (cartSection) {
                cartSection.style.display = 'block';
                window.scrollTo({
                    top: cartSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
            
            document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
                link.classList.remove('active');
            });
        });
    }
});