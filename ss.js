// Load and display platforms from XML
document.addEventListener('DOMContentLoaded', function() {
    loadPlatformsFromXML();
});

async function loadPlatformsFromXML() {
    try {
        const response = await fetch('platforms.xml');
        const xmlText = await response.text();
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
        
        const platforms = xmlDoc.getElementsByTagName('platform');
        const platformsContainer = document.querySelector('.platforms-container');
        
        // Clear existing static content
        platformsContainer.innerHTML = '';
        
        for (let platform of platforms) {
            const id = platform.getElementsByTagName('id')[0].textContent;
            const rank = platform.getElementsByTagName('rank')[0].textContent;
            const name = platform.getElementsByTagName('name')[0].textContent;
            const logo = platform.getElementsByTagName('logo')[0].textContent;
            const description = platform.getElementsByTagName('description')[0].textContent;
            const category = platform.getElementsByTagName('category')[0].textContent;
            const url = platform.getElementsByTagName('url')[0].textContent;
            const features = platform.getElementsByTagName('feature');
            
            // Create platform card
            const platformCard = document.createElement('div');
            platformCard.id = id;
            platformCard.className = 'platform-card';
            platformCard.setAttribute('data-category', category);
            
            // Check if featured
            if (category.includes('featured')) {
                platformCard.classList.add('featured');
            }
            
            // Create platform HTML
            platformCard.innerHTML = `
                <div class="rank-badge">${rank}</div>
                <div class="platform-image">
                    <img src="${logo}" alt="${name} Logo">
                </div>
                <div class="platform-content">
                    <h3>${name}</h3>
                    <p>${description}</p>
                    <div class="platform-features">
                        ${Array.from(features).map(feature => 
                            `<span><i class="fas fa-check"></i> ${feature.textContent}</span>`
                        ).join('')}
                    </div>
                    <a href="${url}" target="_blank" class="visit-btn">Visit ${name}</a>
                </div>
            `;
            
            // Add animation delay based on rank
            const delay = (parseInt(rank) * 0.1) + 0.1;
            platformCard.style.animationDelay = `${delay}s`;
            
            platformsContainer.appendChild(platformCard);
        }
        
        // Reinitialize platform card functionality
        initializePlatformCards();
        
        console.log(`Loaded ${platforms.length} platforms from XML`);
        
    } catch (error) {
        console.error('Error loading XML:', error);
        // Fallback to static content if XML fails
        loadStaticPlatforms();
    }
}

function initializePlatformCards() {
    const platformCards = document.querySelectorAll('.platform-card');
    
    // Add hover effects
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
    
    // Add click effects for visit buttons
    const visitButtons = document.querySelectorAll('.visit-btn');
    visitButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create ripple effect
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
    
    // Update search functionality to work with dynamic cards
    updateSearchForDynamicCards();
}

function updateSearchForDynamicCards() {
    // This function ensures search works with dynamically loaded cards
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', performDynamicSearch);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                performDynamicSearch();
            }
        });
        
        searchInput.addEventListener('input', function() {
            if (this.value.trim() === '') {
                // Clear search when input is empty
                const platformCards = document.querySelectorAll('.platform-card');
                platformCards.forEach(card => {
                    card.style.display = 'block';
                    card.style.opacity = '1';
                });
                
                // Remove search results filter button
                const searchFilterBtn = document.querySelector('.filter-btn[data-filter="search"]');
                if (searchFilterBtn) {
                    searchFilterBtn.remove();
                }
                
                // Remove no results message
                const noResultsMsg = document.querySelector('.no-results-message');
                if (noResultsMsg) {
                    noResultsMsg.remove();
                }
            }
        });
    }
}

function performDynamicSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchTerm = searchInput.value.toLowerCase().trim();
    const platformCards = document.querySelectorAll('.platform-card');
    
    if (!searchTerm) {
        platformCards.forEach(card => {
            card.style.display = 'block';
            card.style.opacity = '1';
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
    
    // Show/hide no results message
    showNoResultsMessage(foundResults, searchTerm);
    
    // Update filter buttons for search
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
                const searchInput = document.querySelector('.search-input');
                searchInput.value = '';
                performDynamicSearch();
                noResultsDiv.remove();
            });
        }
    }
}

function updateFilterButtonsForSearch() {
    const searchInput = document.querySelector('.search-input');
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
                performDynamicSearch();
                this.remove();
            });
        }
    }
}

// Fallback function if XML loading fails
function loadStaticPlatforms() {
    console.log('Loading static platforms as fallback');
    // You could load static HTML here if needed
}