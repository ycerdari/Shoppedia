document.addEventListener('DOMContentLoaded', function() {
    
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    const platformCards = document.querySelectorAll('.platform-card');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    function performSearch(searchTerm) {
        searchTerm = searchTerm.toLowerCase().trim();
        
        if (!searchTerm) {
            platformCards.forEach(card => {
                card.style.display = 'block';
                card.style.opacity = '1';
            });
            
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                if (btn.getAttribute('data-filter') === 'all') {
                    btn.classList.add('active');
                }
            });
            return;
        }
        
        let foundResults = false;
        
        platformCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const description = card.querySelector('p').textContent.toLowerCase();
            const features = card.querySelector('.platform-features').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || 
                description.includes(searchTerm) || 
                features.includes(searchTerm)) {
                card.style.display = 'block';
                card.style.opacity = '1';
                card.style.animation = 'pulse 0.5s ease';
                foundResults = true;
                
                setTimeout(() => {
                    card.style.animation = '';
                }, 500);
            } else {
                card.style.display = 'none';
                card.style.opacity = '0';
            }
        });
        
        showNoResultsMessage(foundResults, searchTerm);
        
        updateFilterButtonsForSearch();
    }
    
    function showNoResultsMessage(foundResults, searchTerm) {
        const existingMessage = document.querySelector('.no-results-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        if (!foundResults) {
            const noResultsDiv = document.createElement('div');
            noResultsDiv.className = 'no-results-message';
            noResultsDiv.innerHTML = `
                <div class="no-results-content">
                    <i class="fas fa-search"></i>
                    <h3>No platforms found for "${searchTerm}"</h3>
                    <p>Try searching with different keywords or browse all platforms.</p>
                    <button class="clear-search-btn">Show All Platforms</button>
                </div>
            `;
            
            const platformsSection = document.getElementById('platforms-section');
            if (platformsSection) {
                const platformsContainer = platformsSection.querySelector('.platforms-container');
                if (platformsContainer) {
                    platformsSection.insertBefore(noResultsDiv, platformsContainer.nextSibling);
                }
            }
            
            const clearBtn = noResultsDiv.querySelector('.clear-search-btn');
            if (clearBtn) {
                clearBtn.addEventListener('click', function() {
                    searchInput.value = '';
                    performSearch('');
                    noResultsDiv.remove();
                });
            }
        }
    }
    
    function updateFilterButtonsForSearch() {
        const existingSearchFilter = document.querySelector('.filter-btn[data-filter="search"]');
        if (existingSearchFilter) {
            existingSearchFilter.remove();
        }
        
        if (searchInput.value.trim()) {
            const filtersDiv = document.querySelector('.filters');
            if (filtersDiv) {
                const searchFilterBtn = document.createElement('button');
                searchFilterBtn.className = 'filter-btn active';
                searchFilterBtn.setAttribute('data-filter', 'search');
                searchFilterBtn.innerHTML = '<i class="fas fa-search"></i> Search Results';
                
                filtersDiv.appendChild(searchFilterBtn);
                
                searchFilterBtn.addEventListener('click', function() {
                    searchInput.value = '';
                    performSearch('');
                    this.remove();
                });
            }
        }
    }
    
    if (searchInput) {
        if (searchBtn) {
            searchBtn.addEventListener('click', function() {
                performSearch(searchInput.value);
            });
        }
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                performSearch(this.value);
            }
        });
        
        searchInput.addEventListener('input', function() {
            if (this.value.trim() === '') {
                performSearch('');
            }
        });
    }
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filterValue = this.getAttribute('data-filter');
                
                if (filterValue === 'search') return;
                
                if (searchInput) {
                    searchInput.value = '';
                }
                
                const searchFilterBtn = document.querySelector('.filter-btn[data-filter="search"]');
                if (searchFilterBtn) {
                    searchFilterBtn.remove();
                }
                
                const noResultsMsg = document.querySelector('.no-results-message');
                if (noResultsMsg) {
                    noResultsMsg.remove();
                }
                
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                this.classList.add('active');
                
                platformCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    
                    if (filterValue === 'all') {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                        }, 50);
                    } else if (filterValue === 'featured') {
                        if (card.classList.contains('featured')) {
                            card.style.display = 'block';
                            setTimeout(() => {
                                card.style.opacity = '1';
                            }, 50);
                        } else {
                            card.style.opacity = '0';
                            setTimeout(() => {
                                card.style.display = 'none';
                            }, 300);
                        }
                    } else {
                        if (category && category.includes(filterValue)) {
                            card.style.display = 'block';
                            setTimeout(() => {
                                card.style.opacity = '1';
                            }, 50);
                        } else {
                            card.style.opacity = '0';
                            setTimeout(() => {
                                card.style.display = 'none';
                            }, 300);
                        }
                    }
                });
            });
        });
    }
    
    platformCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.2)';
        });
    });
    
    const visitButtons = document.querySelectorAll('.visit-btn');
    visitButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            setTimeout(() => {
                window.open(this.href, '_blank');
            }, 300);
        });
    });
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    platformCards.forEach(card => {
        observer.observe(card);
    });
    
    const tips = document.querySelectorAll('.tip');
    tips.forEach(tip => {
        tip.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.2)';
        });
        
        tip.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        });
    });
});