// menu-sync.js - Menu Synchronization with Main Website (FIXED)

// ========== MENU SYNC CONFIGURATION ==========
const MenuSync = {
    // Initialize sync
    init: function() {
        console.log('MenuSync initialized');
        this.loadFromLocalStorage();
        this.applyPlanVisibility();
        this.startAutoSync();
        this.listenForChanges();
    },
    
    // Load menu from localStorage
    loadFromLocalStorage: function() {
        console.log('Loading menu from localStorage');
        
        const today = new Date();
        const dayName = today.toLocaleDateString('en-US', { weekday: 'long' });
        
        // Get menu elements
        const breakfastEl = document.getElementById('todays-breakfast');
        const lunchEl = document.getElementById('todays-lunch');
        const dinnerEl = document.getElementById('todays-dinner');
        
        // Set today's menu based on localStorage
        if (breakfastEl) {
            // Try to get from admin saved data
            const savedBreakfast = localStorage.getItem(`breakfast${dayName}`) || 
                                   localStorage.getItem('todayBreakfast');
            
            breakfastEl.textContent = savedBreakfast || 'Poha, Fresh Fruits, Masala Tea';
            console.log('Breakfast set to:', breakfastEl.textContent);
        }
            
        if (lunchEl) {
            const savedLunch = localStorage.getItem(`lunch${dayName}`) || 
                              localStorage.getItem('todayLunch');
            
            lunchEl.textContent = savedLunch || 'Dal Tadka, Jeera Rice, Mix Veg';
            console.log('Lunch set to:', lunchEl.textContent);
        }
            
        if (dinnerEl) {
            const savedDinner = localStorage.getItem(`dinner${dayName}`) || 
                               localStorage.getItem('todayDinner');
            
            dinnerEl.textContent = savedDinner || 'Paneer Butter Masala, Naan, Salad';
            console.log('Dinner set to:', dinnerEl.textContent);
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
        console.log('Starting auto-sync...');
        
        // Check for sync trigger from admin panel
        window.addEventListener('storage', (e) => {
            console.log('Storage event detected:', e.key);
            
            if (e.key === 'menuSyncTrigger' || 
                e.key.startsWith('breakfast') || 
                e.key.startsWith('lunch') || 
                e.key.startsWith('dinner') ||
                e.key === 'todayBreakfast' ||
                e.key === 'todayLunch' ||
                e.key === 'todayDinner') {
                
                console.log('Menu changed, reloading...');
                this.loadFromLocalStorage();
                this.applyPlanVisibility();
                this.showNotification('Menu updated from admin panel!');
            }
        });
        
        // Auto-refresh menu every 30 seconds
        setInterval(() => {
            this.loadFromLocalStorage();
        }, 30000);
    },
    
    // Listen for changes in localStorage
    listenForChanges: function() {
        // Save original setItem
        const originalSetItem = localStorage.setItem;
        
        // Override setItem to dispatch custom event
        localStorage.setItem = function(key, value) {
            console.log('localStorage.setItem called:', key, value);
            
            // Call original
            originalSetItem.apply(this, arguments);
            
            // Dispatch custom event
            const event = new Event('localStorageChange');
            event.key = key;
            event.newValue = value;
            window.dispatchEvent(event);
        };
        
        // Listen for custom event
        window.addEventListener('localStorageChange', (e) => {
            console.log('localStorageChange event:', e.key);
            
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
    
    // Apply plan visibility
    applyPlanVisibility: function() {
        console.log('Applying plan visibility...');
        
        // Small delay to ensure plan cards are loaded
        setTimeout(() => {
            const showClassic = localStorage.getItem('showClassic') !== 'false';
            const showPremium = localStorage.getItem('showPremium') !== 'false';
            const showElite = localStorage.getItem('showElite') !== 'false';
            
            console.log('Visibility settings:', { showClassic, showPremium, showElite });
            
            // Find all plan cards
            const planCards = document.querySelectorAll('.plan-card');
            console.log('Found plan cards:', planCards.length);
            
            planCards.forEach((card, index) => {
                const cardText = card.textContent || '';
                console.log(`Card ${index} text:`, cardText.substring(0, 50));
                
                if (cardText.includes('Classic') || cardText.includes('classic')) {
                    console.log('Classic card found');
                    card.style.display = showClassic ? 'block' : 'none';
                } else if (cardText.includes('Premium') || cardText.includes('premium')) {
                    console.log('Premium card found');
                    card.style.display = showPremium ? 'block' : 'none';
                } else if (cardText.includes('ELITE') || cardText.includes('Elite') || cardText.includes('Crown')) {
                    console.log('Elite card found');
                    card.style.display = showElite ? 'block' : 'none';
                }
            });
        }, 1000);
    }
};

// Initialize menu sync when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing MenuSync...');
    MenuSync.init();
});

// Also initialize immediately if DOM is already loaded
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    console.log('Document already ready, initializing MenuSync...');
    setTimeout(() => MenuSync.init(), 100);
}

// Export for use in other files
window.MenuSync = MenuSync;