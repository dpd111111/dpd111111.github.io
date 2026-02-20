// admin.js - Admin Panel Functionality

// ========== LOGIN SYSTEM ==========
function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Password check
    if (username === 'Devi1947' && password === 'Devi@1947') {
        document.getElementById('loginSection').classList.add('hidden');
        document.getElementById('adminDashboard').classList.remove('hidden');
        
        // Set current date
        document.getElementById('currentDate').innerHTML = new Date().toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        // Load saved menus
        loadAllMenus();
        
        // Load plan visibility settings
        loadPlanVisibility();
        
        // Clear password field
        document.getElementById('password').value = '';
    } else {
        alert('Invalid username or password!');
    }
}

function logout() {
    document.getElementById('loginSection').classList.remove('hidden');
    document.getElementById('adminDashboard').classList.add('hidden');
    
    // Clear password field on logout
    document.getElementById('password').value = '';
}

// ========== TAB SWITCHING ==========
function switchTab(tab) {
    // Reset all tabs
    document.getElementById('tabBreakfast').className = 'flex-1 py-4 px-6 text-center font-semibold text-gray-600 hover:text-green-600 transition';
    document.getElementById('tabLunch').className = 'flex-1 py-4 px-6 text-center font-semibold text-gray-600 hover:text-green-600 transition';
    document.getElementById('tabDinner').className = 'flex-1 py-4 px-6 text-center font-semibold text-gray-600 hover:text-green-600 transition';
    
    // Hide all panels
    document.getElementById('panelBreakfast').classList.add('hidden');
    document.getElementById('panelLunch').classList.add('hidden');
    document.getElementById('panelDinner').classList.add('hidden');
    
    // Show selected tab
    if (tab === 'breakfast') {
        document.getElementById('tabBreakfast').className = 'menu-tab-active flex-1 py-4 px-6 text-center font-semibold transition';
        document.getElementById('panelBreakfast').classList.remove('hidden');
    } else if (tab === 'lunch') {
        document.getElementById('tabLunch').className = 'menu-tab-active flex-1 py-4 px-6 text-center font-semibold transition';
        document.getElementById('panelLunch').classList.remove('hidden');
    } else if (tab === 'dinner') {
        document.getElementById('tabDinner').className = 'menu-tab-active flex-1 py-4 px-6 text-center font-semibold transition';
        document.getElementById('panelDinner').classList.remove('hidden');
    }
}

// ========== LOAD ALL MENUS ==========
function loadAllMenus() {
    // Load today's menus
    document.getElementById('breakfastToday').value = localStorage.getItem('todayBreakfast') || 'Poha, Fresh Fruits, Masala Tea';
    document.getElementById('lunchToday').value = localStorage.getItem('todayLunch') || 'Dal Tadka, Jeera Rice, Mix Veg, Salad, Raita';
    document.getElementById('dinnerToday').value = localStorage.getItem('todayDinner') || 'Paneer Butter Masala, Naan, Rice, Salad, Gulab Jamun';
    
    // Update preview
    updatePreview();
    
    // Load weekly menus
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    
    days.forEach(day => {
        // Breakfast
        const breakfastInput = document.getElementById(`breakfast${day}`);
        if (breakfastInput) {
            breakfastInput.value = localStorage.getItem(`breakfast${day}`) || getDefaultBreakfast(day);
        }
        
        // Lunch
        const lunchInput = document.getElementById(`lunch${day}`);
        if (lunchInput) {
            lunchInput.value = localStorage.getItem(`lunch${day}`) || getDefaultLunch(day);
        }
        
        // Dinner
        const dinnerInput = document.getElementById(`dinner${day}`);
        if (dinnerInput) {
            dinnerInput.value = localStorage.getItem(`dinner${day}`) || getDefaultDinner(day);
        }
    });
}

function getDefaultBreakfast(day) {
    const defaults = {
        'Sunday': 'Poha, Jalebi, Tea',
        'Monday': 'Aloo Paratha, Dahi, Tea',
        'Tuesday': 'Chole Bhature, Tea',
        'Wednesday': 'Idli, Sambhar, Coconut Chutney',
        'Thursday': 'Masala Dosa, Sambhar, Chutney',
        'Friday': 'Poori, Aloo Sabzi, Halwa',
        'Saturday': 'Sandwich, Juice, Tea'
    };
    return defaults[day] || 'Poha, Tea';
}

function getDefaultLunch(day) {
    const defaults = {
        'Sunday': 'Chole, Puri, Rice, Salad, Raita',
        'Monday': 'Rajma, Rice, Salad, Raita, Papad',
        'Tuesday': 'Kadhi, Rice, Papad, Salad, Pickle',
        'Wednesday': 'Aloo Matar, Rice, Roti, Salad, Raita',
        'Thursday': 'Mix Veg, Dal, Rice, Roti, Salad',
        'Friday': 'Kadhai Paneer, Butter Naan, Rice, Salad',
        'Saturday': 'Biryani, Raita, Salad, Boondi'
    };
    return defaults[day] || 'Dal, Rice, Roti, Salad';
}

function getDefaultDinner(day) {
    const defaults = {
        'Sunday': 'Paneer Butter Masala, Naan, Rice, Salad, Gulab Jamun',
        'Monday': 'Dal Makhani, Tandoori Roti, Salad, Rice',
        'Tuesday': 'Shahi Paneer, Rice, Roti, Salad, Papad',
        'Wednesday': 'Malai Kofta, Naan, Rice, Salad, Raita',
        'Thursday': 'Kadhai Chicken, Rumali Roti, Onion, Mint Chutney',
        'Friday': 'Fish Curry, Rice, Salad, Papad',
        'Saturday': 'Veg Biryani, Raita, Salad, Boondi'
    };
    return defaults[day] || 'Dal, Roti, Rice, Salad';
}

// ========== UPDATE PREVIEW ==========
function updatePreview() {
    document.getElementById('previewBreakfast').textContent = document.getElementById('breakfastToday').value || '-';
    document.getElementById('previewLunch').textContent = document.getElementById('lunchToday').value || '-';
    document.getElementById('previewDinner').textContent = document.getElementById('dinnerToday').value || '-';
}

// Add event listeners for real-time preview
document.addEventListener('DOMContentLoaded', function() {
    const breakfastInput = document.getElementById('breakfastToday');
    const lunchInput = document.getElementById('lunchToday');
    const dinnerInput = document.getElementById('dinnerToday');
    
    if (breakfastInput) breakfastInput.addEventListener('input', updatePreview);
    if (lunchInput) lunchInput.addEventListener('input', updatePreview);
    if (dinnerInput) dinnerInput.addEventListener('input', updatePreview);
});

// ========== SAVE ALL MENUS ==========
function saveAllMenus() {
    // Save today's menus
    localStorage.setItem('todayBreakfast', document.getElementById('breakfastToday').value);
    localStorage.setItem('todayLunch', document.getElementById('lunchToday').value);
    localStorage.setItem('todayDinner', document.getElementById('dinnerToday').value);
    
    // Save weekly menus
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    
    days.forEach(day => {
        // Breakfast
        const breakfastVal = document.getElementById(`breakfast${day}`)?.value;
        if (breakfastVal) localStorage.setItem(`breakfast${day}`, breakfastVal);
        
        // Lunch
        const lunchVal = document.getElementById(`lunch${day}`)?.value;
        if (lunchVal) localStorage.setItem(`lunch${day}`, lunchVal);
        
        // Dinner
        const dinnerVal = document.getElementById(`dinner${day}`)?.value;
        if (dinnerVal) localStorage.setItem(`dinner${day}`, dinnerVal);
    });
    
    alert('All menus saved successfully!');
    updatePreview();
}

// ========== PLAN VISIBILITY TOGGLE (FIXED) ==========
function togglePlan(plan) {
    const statusSpan = document.getElementById(`${plan}Status`);
    const card = document.getElementById(`${plan}PlanCard`);
    
    // Check current visibility
    const isVisible = !statusSpan.textContent.includes('Hidden');
    
    if (isVisible) {
        // Hide plan
        statusSpan.innerHTML = '<i class="fas fa-eye-slash mr-1"></i> Hidden';
        statusSpan.className = 'inline-block px-4 py-2 bg-gray-600 text-white rounded-full text-sm';
        card.style.opacity = '0.6';
        card.style.borderColor = '#9ca3af';
        
        // Save to localStorage
        localStorage.setItem(`show${plan.charAt(0).toUpperCase() + plan.slice(1)}`, 'false');
    } else {
        // Show plan
        statusSpan.innerHTML = '<i class="fas fa-eye mr-1"></i> Visible';
        statusSpan.className = 'inline-block px-4 py-2 bg-green-600 text-white rounded-full text-sm';
        card.style.opacity = '1';
        
        if (plan === 'classic') card.style.borderColor = '#10b981';
        else if (plan === 'premium') card.style.borderColor = '#f59e0b';
        else card.style.borderColor = '#fbbf24';
        
        // Save to localStorage
        localStorage.setItem(`show${plan.charAt(0).toUpperCase() + plan.slice(1)}`, 'true');
    }
    
    // Trigger sync
    syncToWebsite();
}

// ========== LOAD PLAN VISIBILITY ==========
function loadPlanVisibility() {
    const plans = ['classic', 'premium', 'elite'];
    
    plans.forEach(plan => {
        const showPlan = localStorage.getItem(`show${plan.charAt(0).toUpperCase() + plan.slice(1)}`);
        
        // If no setting exists, default to visible
        if (showPlan === null) {
            localStorage.setItem(`show${plan.charAt(0).toUpperCase() + plan.slice(1)}`, 'true');
        } else if (showPlan === 'false') {
            // Apply hidden state
            const statusSpan = document.getElementById(`${plan}Status`);
            const card = document.getElementById(`${plan}PlanCard`);
            
            if (statusSpan && card) {
                statusSpan.innerHTML = '<i class="fas fa-eye-slash mr-1"></i> Hidden';
                statusSpan.className = 'inline-block px-4 py-2 bg-gray-600 text-white rounded-full text-sm';
                card.style.opacity = '0.6';
                card.style.borderColor = '#9ca3af';
            }
        }
    });
}

// ========== SYNC TO WEBSITE ==========
function syncToWebsite() {
    // Save first
    saveAllMenus();
    
    // Trigger menu sync in main website
    if (typeof(Storage) !== "undefined") {
        localStorage.setItem('menuSyncTrigger', Date.now().toString());
    }
    
    // Show success message
    const btn = event?.target;
    if (btn) {
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check mr-2"></i>Synced!';
        btn.classList.add('bg-green-600');
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.classList.remove('bg-green-600');
            btn.classList.add('bg-blue-600');
        }, 2000);
    } else {
        alert('Changes synced to website!');
    }
}

// ========== LOAD MENU FOR SELECTED DATE ==========
function loadMenuForDate() {
    const selectedDate = document.getElementById('menuDate').value;
    if (!selectedDate) return;
    
    const date = new Date(selectedDate);
    const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
    
    // Load menus for that day
    const breakfastKey = `breakfast${dayName}`;
    const lunchKey = `lunch${dayName}`;
    const dinnerKey = `dinner${dayName}`;
    
    if (localStorage.getItem(breakfastKey)) {
        document.getElementById('breakfastToday').value = localStorage.getItem(breakfastKey);
    }
    
    if (localStorage.getItem(lunchKey)) {
        document.getElementById('lunchToday').value = localStorage.getItem(lunchKey);
    }
    
    if (localStorage.getItem(dinnerKey)) {
        document.getElementById('dinnerToday').value = localStorage.getItem(dinnerKey);
    }
    
    updatePreview();
    alert(`Loaded menu for ${dayName}, ${selectedDate}`);
}

// ========== EXPORT/IMPORT MENUS ==========
function exportMenus() {
    const menuData = {};
    
    // Get all localStorage items
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        menuData[key] = localStorage.getItem(key);
    }
    
    const dataStr = JSON.stringify(menuData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `menu-backup-${new Date().toISOString().slice(0,10)}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
}

function importMenus() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = e => {
        const file = e.target.files[0];
        const reader = new FileReader();
        
        reader.onload = function(e) {
            try {
                const menuData = JSON.parse(e.target.result);
                
                // Clear existing and import
                for (const [key, value] of Object.entries(menuData)) {
                    localStorage.setItem(key, value);
                }
                
                loadAllMenus();
                loadPlanVisibility();
                alert('Menus imported successfully!');
            } catch (error) {
                alert('Error importing file!');
            }
        };
        
        reader.readAsText(file);
    };
    
    input.click();
}

// Add export/import buttons
window.addEventListener('load', function() {
    const saveDiv = document.querySelector('.bg-white.rounded-xl.shadow-lg.p-6 .space-y-4');
    if (saveDiv) {
        const exportBtn = document.createElement('button');
        exportBtn.onclick = exportMenus;
        exportBtn.className = 'w-full bg-purple-600 text-white py-3 rounded-lg font-bold hover:bg-purple-700 transition transform hover:scale-105';
        exportBtn.innerHTML = '<i class="fas fa-download mr-2"></i>Export Menu Backup';
        
        const importBtn = document.createElement('button');
        importBtn.onclick = importMenus;
        importBtn.className = 'w-full bg-gray-600 text-white py-3 rounded-lg font-bold hover:bg-gray-700 transition transform hover:scale-105';
        importBtn.innerHTML = '<i class="fas fa-upload mr-2"></i>Import Menu Backup';
        
        saveDiv.appendChild(exportBtn);
        saveDiv.appendChild(importBtn);
    }
});