// menu-sync.js - Menu Synchronization with Main Website

// ========== MENU SYNC CONFIGURATION ==========
const MenuSync = {
    // Initialize sync
    init: function() {
        this.loadFromLocalStorage();
        this.applyPlanVisibility();
        this.startAutoSync();
        this.listenForChanges();
    },
    
    // Load menu from localStorage
    loadFromLocalStorage: function() {
        const today = new Date();
        const dayName = today.toLocaleDateString('en-US', { weekday: 'long' });
        
        // Set today's menu based on day
        const breakfastEl = document.getElementById('todays-breakfast');
        const lunchEl = document.getElementById('todays-lunch');
        const dinnerEl = document.getElementById('todays-dinner');
        
        if (breakfastEl) {
            breakfastEl.textContent = localStorage.getItem(`breakfast${dayName}`) || 
                                      localStorage.getItem('todayBreakfast') || 
                                      'Poha, Fresh Fruits, Masala Tea';
        }
            
        if (lunchEl) {
            lunchEl.textContent = localStorage.getItem(`lunch${dayName}`) || 
                                 localStorage.getItem('todayLunch') || 
                                 'Dal Tadka, Jeera Rice, Mix Veg';
        }
            
        if (dinnerEl) {
            dinnerEl.textContent = localStorage.getItem(`dinner${dayName}`) || 
                                  localStorage.getItem('todayDinner') || 
                                  'Paneer Butter Masala, Naan, Salad';
        }
            
        // Apply colors
        this.applyMenuColors();
    },
    
    // Apply colors to menu items
    applyMenuColors: function() {
        const breakfastEl = document.getElementById('todays-breakfast');
        const lunchEl = document.getElementById('todays-lunch');
        const dinnerEl = document.getElementById('todays-dinner');
        
        if (breakfastEl) {
            breakfastEl.style.color = '#c2410c';
            breakfastEl.style.fontWeight = '600';
            breakfastEl.style.fontSize = '1.15rem';
        }
        
        if (lunchEl) {
            lunchEl.style.color = '#166534';
            lunchEl.style.fontWeight = '600';
            lunchEl.style.fontSize = '1.15rem';
        }
        
        if (dinnerEl) {
            dinnerEl.style.color = '#1e3a8a';
            dinnerEl.style.fontWeight = '600';
            dinnerEl.style.fontSize = '1.15rem';
        }
    },
    
    // Start auto-sync listener
    startAutoSync: function() {
        // Check for sync trigger from admin panel
        window.addEventListener('storage', (e) => {
            if (e.key === 'menuSyncTrigger') {
                this.loadFromLocalStorage();
                this.applyPlanVisibility();
                this.showNotification('Menu updated from admin panel!');
            }
        });
        
        // Auto-refresh menu every hour
        setInterval(() => {
            this.loadFromLocalStorage();
        }, 3600000);
    },
    
    // Listen for changes in localStorage
    listenForChanges: function() {
        // Override localStorage.setItem to detect changes
        const originalSetItem = localStorage.setItem;
        
        localStorage.setItem = function(key, value) {
            const event = new Event('localStorageChange');
            event.key = key;
            event.newValue = value;
            document.dispatchEvent(event);
            
            originalSetItem.apply(this, arguments);
        };
        
        // Update menu when localStorage changes
        document.addEventListener('localStorageChange', (e) => {
            if (e.key.startsWith('breakfast') || 
                e.key.startsWith('lunch') || 
                e.key.startsWith('dinner') ||
                e.key === 'todayBreakfast' ||
                e.key === 'todayLunch' ||
                e.key === 'todayDinner' ||
                e.key.startsWith('show')) {
                
                this.loadFromLocalStorage();
                this.applyPlanVisibility();
            }
        });
    },
    
    // Show notification
    showNotification: function(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'fixed top-20 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in-right';
        notification.innerHTML = `
            <i class="fas fa-check-circle mr-2"></i>
            ${message}
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.remove();
        }, 3000);
    },
    
    // Apply plan visibility (FIXED)
    applyPlanVisibility: function() {
        // Small delay to ensure plan cards are loaded
        setTimeout(() => {
            const showClassic = localStorage.getItem('showClassic') !== 'false';
            const showPremium = localStorage.getItem('showPremium') !== 'false';
            const showElite = localStorage.getItem('showElite') !== 'false';
            
            console.log('Visibility settings:', { showClassic, showPremium, showElite });
            
            // Find plan cards
            const planCards = document.querySelectorAll('.plan-card');
            
            if (planCards.length >= 3) {
                // Classic plan (usually first card)
                if (planCards[0]) {
                    planCards[0].style.display = showClassic ? 'block' : 'none';
                }
                
                // Premium plan (usually second card)
                if (planCards[1]) {
                    planCards[1].style.display = showPremium ? 'block' : 'none';
                }
                
                // Elite plan (usually third card)
                if (planCards[2]) {
                    planCards[2].style.display = showElite ? 'block' : 'none';
                }
            }
            
            // Also try to find by color/icon if above fails
            if (planCards.length < 3) {
                this.findPlansByClass();
            }
        }, 500);
    },
    
    // Fallback method to find plans by their classes
    findPlansByClass: function() {
        const showClassic = localStorage.getItem('showClassic') !== 'false';
        const showPremium = localStorage.getItem('showPremium') !== 'false';
        const showElite = localStorage.getItem('showElite') !== 'false';
        
        // Find all plan cards
        document.querySelectorAll('.plan-card').forEach(card => {
            const cardText = card.textContent || '';
            
            if (cardText.includes('Classic') || cardText.includes('classic')) {
                card.style.display = showClassic ? 'block' : 'none';
            } else if (cardText.includes('Premium') || cardText.includes('premium')) {
                card.style.display = showPremium ? 'block' : 'none';
            } else if (cardText.includes('ELITE') || cardText.includes('Elite')) {
                card.style.display = showElite ? 'block' : 'none';
            }
        });
    }
};

// Initialize menu sync when page loads
document.addEventListener('DOMContentLoaded', function() {
    MenuSync.init();
    
    // Check visibility every 5 seconds (to ensure it applies)
    setInterval(() => {
        MenuSync.applyPlanVisibility();
    }, 5000);
});

// Export for use in other files
window.MenuSync = MenuSync;