// ========== MOBILE MENU TOGGLE ==========
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

// ========== LOAD MENU FROM LOCAL STORAGE ==========
function loadTodaysMenu() {
    // Default menu
    let breakfast = "Poha, Fresh Fruits, Masala Tea";
    let lunch = "Dal Tadka, Jeera Rice, Mix Veg";
    let dinner = "Paneer Butter Masala, Naan, Salad";
    
    // Load from localStorage if available
    if (localStorage.getItem('todayBreakfast')) {
        breakfast = localStorage.getItem('todayBreakfast');
    }
    if (localStorage.getItem('todayLunch')) {
        lunch = localStorage.getItem('todayLunch');
    }
    if (localStorage.getItem('todayDinner')) {
        dinner = localStorage.getItem('todayDinner');
    }
    
    document.getElementById('todays-breakfast').textContent = breakfast;
    document.getElementById('todays-lunch').textContent = lunch;
    document.getElementById('todays-dinner').textContent = dinner;
}

// ========== SHOW WEEKLY MENU ==========
function showWeeklyMenu(type) {
    const modal = document.getElementById('weeklyMenuModal');
    const title = document.getElementById('weekly-menu-title');
    const content = document.getElementById('weekly-menu-content');
    
    // Set title
    if (type === 'breakfast') title.innerHTML = '<i class="fas fa-sun mr-2"></i>Weekly Breakfast Menu';
    else if (type === 'lunch') title.innerHTML = '<i class="fas fa-laptop-house mr-2"></i>Weekly Lunch Menu';
    else title.innerHTML = '<i class="fas fa-moon mr-2"></i>Weekly Dinner Menu';
    
    // Get days
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    let html = '';
    
    days.forEach(day => {
        let menu = '';
        if (type === 'breakfast') {
            menu = localStorage.getItem(`breakfast${day}`) || 
                   (day === 'Sunday' ? 'Poha, Jalebi, Tea' :
                    day === 'Monday' ? 'Aloo Paratha, Dahi, Tea' :
                    day === 'Tuesday' ? 'Chole Bhature, Tea' :
                    day === 'Wednesday' ? 'Idli, Sambhar, Coconut Chutney' :
                    day === 'Thursday' ? 'Masala Dosa, Sambhar, Chutney' :
                    day === 'Friday' ? 'Poori, Aloo Sabzi, Halwa' :
                    'Sandwich, Juice, Tea');
        } else if (type === 'lunch') {
            menu = localStorage.getItem(`lunch${day}`) ||
                   (day === 'Sunday' ? 'Chole, Puri, Rice, Salad' :
                    day === 'Monday' ? 'Rajma, Rice, Salad, Raita' :
                    day === 'Tuesday' ? 'Kadhi, Rice, Papad, Salad' :
                    day === 'Wednesday' ? 'Aloo Matar, Rice, Roti, Salad' :
                    day === 'Thursday' ? 'Mix Veg, Dal, Rice, Roti' :
                    day === 'Friday' ? 'Kadhai Paneer, Butter Naan, Rice' :
                    'Biryani, Raita, Salad');
        } else {
            menu = localStorage.getItem(`dinner${day}`) ||
                   (day === 'Sunday' ? 'Paneer Butter Masala, Naan, Salad' :
                    day === 'Monday' ? 'Dal Makhani, Tandoori Roti, Salad' :
                    day === 'Tuesday' ? 'Shahi Paneer, Rice, Roti, Salad' :
                    day === 'Wednesday' ? 'Malai Kofta, Naan, Rice, Salad' :
                    day === 'Thursday' ? 'Kadhai Chicken, Rumali Roti, Onion' :
                    day === 'Friday' ? 'Fish Curry, Rice, Salad' :
                    'Veg Biryani, Raita, Salad');
        }
        
        html += `
            <div class="bg-white rounded-lg shadow-md p-4 border-l-4 ${type === 'breakfast' ? 'border-orange-400' : type === 'lunch' ? 'border-green-400' : 'border-blue-400'}">
                <h3 class="font-bold text-lg mb-2 ${type === 'breakfast' ? 'text-orange-600' : type === 'lunch' ? 'text-green-600' : 'text-blue-600'}">${day}</h3>
                <p class="text-gray-700">${menu}</p>
            </div>
        `;
    });
    
    content.innerHTML = html;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function hideWeeklyMenu() {
    document.getElementById('weeklyMenuModal').classList.add('hidden');
    document.body.style.overflow = '';
}

// ========== PLAN DATA ==========
const planData = {
    classic: {
        name: "Classic",
        color: "green",
        icon: "fa-leaf",
        securityAmount: 0,
        features: {
            timeSlot: "2 hour slots",
            floorDelivery: "Up to 2 floors free",
            societyEntry: "Chargeable",
            menuType: "Fixed (15 days)",
            itemsPerMeal: "5 items",
            special: "Fresh Food"
        },
        weekly: {
            dinner: { price: 600, meals: 7, description: "7 Dinner" },
            breakfast: { price: 560, meals: 7, description: "7 Breakfast" },
            lunch: { price: 600, meals: 7, description: "7 Lunch" },
            breakfastDinner: { price: 1120, meals: 14, description: "7 Breakfast + 7 Dinner", calculation: "560×2" }
        },
        monthly: {
            dinner: { price: 2400, meals: 30, description: "30 Dinner", perMeal: "80×30" },
            breakfast: { price: 1800, meals: 30, description: "30 Breakfast", perMeal: "60×30" },
            lunch: { price: 2400, meals: 30, description: "30 Lunch", perMeal: "80×30" },
            breakfastDinner: { price: 4050, meals: 60, description: "30 Breakfast + 30 Dinner", perMeal: "80×30 + 55×30" }
        }
    },
    premium: {
        name: "Premium",
        color: "yellow",
        icon: "fa-gem",
        securityAmount: 999,
        features: {
            timeSlot: "1.5 hour slots",
            floorDelivery: "Up to 3 floors free",
            societyEntry: "OTP/Pass free (5 min max)",
            menuType: "Fixed (15 days)",
            itemsPerMeal: "6+ items",
            special: "Weekly/Monthly options, Simple UI"
        },
        weekly: {
            dinner: { price: 999, meals: 7, description: "7 Dinner" },
            breakfast: { price: 770, meals: 7, description: "7 Breakfast" },
            lunch: { price: 999, meals: 7, description: "7 Lunch" },
            breakfastDinner: { price: 1649, meals: 14, description: "7 Breakfast + 7 Dinner", calculation: "999+650" }
        },
        monthly: {
            dinner: { price: 4200, meals: 30, description: "30 Dinner", perMeal: "140×30" },
            breakfast: { price: 3300, meals: 30, description: "30 Breakfast", perMeal: "110×30" },
            lunch: { price: 4200, meals: 30, description: "30 Lunch", perMeal: "140×30" },
            breakfastDinner: { price: 7500, meals: 60, description: "30 Breakfast + 30 Dinner", perMeal: "140×30 + 110×30" }
        }
    },
    elite: {
        name: "Elite",
        color: "amber",
        icon: "fa-crown",
        securityAmount: 0,
        features: {
            timeSlot: "30 min slots",
            floorDelivery: "Up to 7 floors free",
            societyEntry: "Free",
            menuType: "Selectable Meal Plan",
            itemsPerMeal: "Premium items",
            special: "Animated UI, Live Tracking, 10 min delivery"
        },
        description: "Just Call & Book • Feel like Elite"
    }
};

// ========== LOAD PLANS ==========
function loadPlans() {
    const container = document.getElementById('plans-container');
    if (!container) return;
    container.innerHTML = '';
    
    container.appendChild(createPlanCard('classic'));
    container.appendChild(createPlanCard('premium'));
    container.appendChild(createGoldenEliteCard());
}

// ========== CREATE PLAN CARD ==========
function createPlanCard(planType) {
    const plan = planData[planType];
    const card = document.createElement('div');
    card.className = `plan-card bg-white rounded-2xl shadow-xl overflow-hidden transform transition hover:scale-105 hover:rotate-1 border-2 border-${plan.color}-200 animate-slide-in-up`;
    
    const header = document.createElement('div');
    header.className = `p-6 text-center bg-gradient-to-r from-${plan.color}-500 to-${plan.color}-600 text-white`;
    header.innerHTML = `
        <i class="fas ${plan.icon} text-5xl mb-2 animate-bounce-slow"></i>
        <h3 class="text-2xl font-bold">${plan.name} Plan</h3>
        ${plan.securityAmount ? `<p class="text-sm opacity-90">Security: ₹${plan.securityAmount}</p>` : ''}
    `;
    
    const body = document.createElement('div');
    body.className = 'p-6';
    
    let weeklyHTML = '<div class="mb-4"><h4 class="font-bold text-gray-700 mb-2">📅 Weekly Options</h4>';
    Object.values(plan.weekly).forEach(item => {
        weeklyHTML += `
            <div class="flex justify-between items-center py-1 border-b border-gray-100 hover:bg-gray-50 transition">
                <span class="text-sm">${item.description}</span>
                <span class="font-bold text-${plan.color}-600">₹${item.price}</span>
            </div>
        `;
    });
    weeklyHTML += '</div>';
    
    let monthlyHTML = '<div><h4 class="font-bold text-gray-700 mb-2">📆 Monthly Options</h4>';
    Object.values(plan.monthly).forEach(item => {
        monthlyHTML += `
            <div class="flex justify-between items-center py-1 border-b border-gray-100 hover:bg-gray-50 transition">
                <span class="text-sm">${item.description}</span>
                <span class="font-bold text-${plan.color}-600">₹${item.price}</span>
            </div>
        `;
    });
    monthlyHTML += '</div>';
    
    body.innerHTML = weeklyHTML + monthlyHTML;
    
    const btnDiv = document.createElement('div');
    btnDiv.className = 'p-6 pt-0';
    btnDiv.innerHTML = `
        <button onclick="showPlanDetails('${planType}')" class="w-full bg-${plan.color}-600 text-white py-3 rounded-xl font-bold hover:bg-${plan.color}-700 transition transform hover:scale-105 flex items-center justify-center">
            <i class="fas ${plan.icon} mr-2 animate-pulse"></i>
            View ${plan.name} Details
        </button>
    `;
    
    card.appendChild(header);
    card.appendChild(body);
    card.appendChild(btnDiv);
    
    return card;
}

// ========== CREATE GOLDEN ELITE CARD ==========
function createGoldenEliteCard() {
    const plan = planData.elite;
    const card = document.createElement('div');
    card.className = 'plan-card bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-500 rounded-2xl shadow-2xl overflow-hidden transform transition hover:scale-105 hover:rotate-1 border-4 border-yellow-300 relative animate-slide-in-right';
    
    const glow = document.createElement('div');
    glow.className = 'absolute inset-0 bg-yellow-300 opacity-30 blur-xl animate-pulse-gold';
    
    card.innerHTML = `
        ${glow.outerHTML}
        <div class="relative z-10 p-6 text-center">
            <div class="relative inline-block mb-2">
                <div class="absolute inset-0 bg-yellow-300 rounded-full blur-md animate-ping"></div>
                <i class="fas fa-crown text-7xl text-yellow-100 relative z-10 animate-bounce-slow" style="filter: drop-shadow(0 0 20px gold);"></i>
            </div>
            
            <h3 class="text-4xl font-black text-white mb-2 animate-text-glow" style="text-shadow: 0 0 20px rgba(255,215,0,0.8);">ELITE</h3>
            <p class="text-lg text-yellow-100 mb-4 bg-black bg-opacity-20 rounded-full px-4 py-1 inline-block">${plan.description}</p>
            
            <div class="grid grid-cols-2 gap-2 mb-4">
                <div class="bg-white bg-opacity-20 p-2 rounded-lg backdrop-blur-sm border border-yellow-300 hover:bg-opacity-30 transition">
                    <i class="fas fa-clock text-yellow-300"></i>
                    <span class="text-white text-sm block">30 Min Slots</span>
                </div>
                <div class="bg-white bg-opacity-20 p-2 rounded-lg backdrop-blur-sm border border-yellow-300 hover:bg-opacity-30 transition">
                    <i class="fas fa-utensils text-yellow-300"></i>
                    <span class="text-white text-sm block">Selectable Meal</span>
                </div>
                <div class="bg-white bg-opacity-20 p-2 rounded-lg backdrop-blur-sm border border-yellow-300 hover:bg-opacity-30 transition">
                    <i class="fas fa-map-marker-alt text-yellow-300"></i>
                    <span class="text-white text-sm block">7 Floor Free</span>
                </div>
                <div class="bg-white bg-opacity-20 p-2 rounded-lg backdrop-blur-sm border border-yellow-300 hover:bg-opacity-30 transition">
                    <i class="fas fa-truck text-yellow-300"></i>
                    <span class="text-white text-sm block">Live Tracking</span>
                </div>
            </div>
            
            <button onclick="showEliteModal()" class="w-full bg-gradient-to-r from-yellow-500 to-amber-500 text-white py-4 rounded-xl font-black text-xl hover:from-yellow-600 hover:to-amber-600 transition transform hover:scale-105 hover:rotate-1 shadow-2xl border-2 border-white">
                <i class="fas fa-crown mr-2 animate-pulse-gold"></i>
                EXPERIENCE ELITE
            </button>
            
            <p class="text-xs text-yellow-200 mt-3">
                <i class="fas fa-star mr-1 animate-spin-slow"></i> Free Delivery • Free Entry • Premium Support
            </p>
        </div>
    `;
    
    return card;
}

// ========== SHOW PLAN DETAILS ==========
function showPlanDetails(planType) {
    const plan = planData[planType];
    const detailsDiv = document.getElementById('selected-plan-details');
    
    let featuresHTML = '<div class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">';
    for (const [key, value] of Object.entries(plan.features)) {
        featuresHTML += `
            <div class="bg-gray-50 p-3 rounded-lg transform transition hover:scale-105">
                <span class="font-semibold text-sm">${key.replace(/([A-Z])/g, ' $1')}:</span>
                <p class="text-${plan.color}-600 text-sm">${value}</p>
            </div>
        `;
    }
    featuresHTML += '</div>';
    
    detailsDiv.innerHTML = `
        <div class="bg-white rounded-2xl shadow-2xl p-8 border-4 border-${plan.color}-200 animate-fade-in-up">
            <div class="flex items-center mb-6">
                <i class="fas ${plan.icon} text-5xl text-${plan.color}-600 mr-4 animate-bounce-slow"></i>
                <div>
                    <h3 class="text-3xl font-bold">${plan.name} Plan - Complete Details</h3>
                    ${plan.securityAmount ? `<p class="text-gray-600">Security Deposit: ₹${plan.securityAmount}</p>` : ''}
                </div>
            </div>
            
            ${featuresHTML}
            
            <div class="grid md:grid-cols-2 gap-8 mt-6">
                <div class="bg-green-50 p-4 rounded-xl transform transition hover:scale-105">
                    <h4 class="font-bold text-xl mb-3">📅 Weekly Pricing</h4>
                    ${Object.values(plan.weekly).map(item => `
                        <div class="flex justify-between py-2 border-b border-green-100 hover:bg-green-100 transition">
                            <span>${item.description}</span>
                            <span class="font-bold text-${plan.color}-600">₹${item.price}</span>
                        </div>
                    `).join('')}
                </div>
                
                <div class="bg-blue-50 p-4 rounded-xl transform transition hover:scale-105">
                    <h4 class="font-bold text-xl mb-3">📆 Monthly Pricing</h4>
                    ${Object.values(plan.monthly).map(item => `
                        <div class="flex justify-between py-2 border-b border-blue-100 hover:bg-blue-100 transition">
                            <span>${item.description}</span>
                            <span class="font-bold text-${plan.color}-600">₹${item.price}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="flex flex-row gap-4 mt-6">
                <a href="https://wa.me/c/919643217032" target="_blank" class="flex-1 bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 text-center transform transition hover:scale-105">
                    <i class="fab fa-whatsapp mr-2 animate-pulse"></i>View Catalog
                </a>
                <a href="https://wa.me/message/VDQZDLE2MKBMH1" target="_blank" class="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 text-center transform transition hover:scale-105">
                    <i class="fab fa-whatsapp mr-2 animate-pulse"></i>Chat to Subscribe
                </a>
            </div>
        </div>
    `;
    
    detailsDiv.classList.remove('hidden');
    detailsDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ========== ELITE MODAL ==========
function showEliteModal() {
    document.getElementById('eliteModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    createGoldenConfetti();
}

function hideEliteModal() {
    document.getElementById('eliteModal').classList.add('hidden');
    document.body.style.overflow = '';
}

// ========== GOLDEN CONFETTI ==========
function createGoldenConfetti() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'golden-confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.backgroundColor = ['#FFD700', '#FFA500', '#FFE55C', '#F0E68C'][Math.floor(Math.random() * 4)];
            confetti.style.animation = `golden-fall ${Math.random() * 3 + 2}s linear forwards`;
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 5000);
        }, i * 30);
    }
}

// ========== INITIALIZE ==========
document.addEventListener('DOMContentLoaded', function() {
    loadPlans();
    loadTodaysMenu();
});

// ========== ADD CONFETTI STYLES ==========
const style = document.createElement('style');
style.textContent = `
    .golden-confetti {
        position: fixed;
        top: -10px;
        width: 12px;
        height: 12px;
        z-index: 99999;
        clip-path: polygon(20% 0%, 80% 0%, 100% 20%, 80% 40%, 50% 70%, 20% 40%, 0% 20%);
        pointer-events: none;
        box-shadow: 0 0 10px gold;
    }
    
    @keyframes golden-fall {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
    }
`;
document.head.appendChild(style);