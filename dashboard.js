/* ============================================
   PARKLY DZ - DASHBOARD SCRIPT
   ============================================ */

// ============================================
// PARKING DATA (same as main app)
// ============================================

const parkings = [
    {
        id: 1,
        name: "موقف الميناء الذكي",
        location: { lat: 35.7525, lng: -0.6333 },
        price: 500,
        capacity: 50,
        available: 45,
        address: "ميناء وهران",
        rating: 4.8
    },
    {
        id: 2,
        name: "موقف القصبة",
        location: { lat: 35.7457, lng: -0.6372 },
        price: 400,
        capacity: 60,
        available: 38,
        address: "القصبة - وهران",
        rating: 4.5
    },
    {
        id: 3,
        name: "موقف البليدة",
        location: { lat: 35.7333, lng: -0.6417 },
        price: 350,
        capacity: 80,
        available: 62,
        address: "شارع البليدة",
        rating: 4.6
    },
    {
        id: 4,
        name: "موقف المسجد الأعظم",
        location: { lat: 35.7389, lng: -0.6357 },
        price: 450,
        capacity: 40,
        available: 12,
        address: "المسجد الأعظم",
        rating: 4.3
    },
    {
        id: 5,
        name: "موقف الشاطئ الجديد",
        location: { lat: 35.7650, lng: -0.6100 },
        price: 600,
        capacity: 100,
        available: 78,
        address: "الشاطئ الجديد",
        rating: 4.9
    },
    {
        id: 6,
        name: "موقف المركز التجاري",
        location: { lat: 35.7400, lng: -0.6300 },
        price: 550,
        capacity: 150,
        available: 85,
        address: "المركز التجاري الحديث",
        rating: 4.7
    }
];

// ============================================
// GLOBAL STATE
// ============================================

let bookings = JSON.parse(localStorage.getItem('parklyBookings')) || [];
let currentPage = 'dashboard';

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize dashboard when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    updateClock();
    updateDashboard();
    setupFilters();
    
    // Update clock every second
    setInterval(updateClock, 1000);
    
    console.log('📊 Dashboard initialized');
    console.log('📋 Total bookings:', bookings.length);
});

// ============================================
// NAVIGATION
// ============================================

/**
 * Setup sidebar navigation
 */
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all items
            navItems.forEach(i => i.classList.remove('active'));
            
            // Add active class to clicked item
            item.classList.add('active');
            
            // Get page name
            const page = item.getAttribute('data-page');
            
            // Update current page
            currentPage = page;
            
            // Hide all pages
            document.querySelectorAll('.page-section').forEach(section => {
                section.classList.remove('active');
            });
            
            // Show selected page
            const pageElement = document.getElementById(page + 'Page');
            if (pageElement) {
                pageElement.classList.add('active');
                
                // Update content based on page
                if (page === 'bookings') {
                    renderBookingsTable();
                } else if (page === 'parkings') {
                    renderParkingsGrid();
                } else if (page === 'analytics') {
                    renderAnalytics();
                }
            }
        });
    });
}

// ============================================
// DASHBOARD STATS
// ============================================

/**
 * Update dashboard statistics
 */
function updateDashboard() {
    // Calculate totals
    const totalBookings = bookings.length;
    const totalRevenue = bookings.reduce((sum, b) => sum + b.price, 0);
    const activeParkings = parkings.filter(p => p.available > 0).length;
    const avgDuration = bookings.length > 0 
        ? (bookings.reduce((sum, b) => sum + b.duration, 0) / bookings.length).toFixed(1)
        : 0;
    
    // Update stat cards
    document.getElementById('totalBookings').textContent = totalBookings;
    document.getElementById('totalRevenue').textContent = `${totalRevenue.toLocaleString()} د.ج`;
    document.getElementById('activeParkings').textContent = activeParkings;
    document.getElementById('avgBookingTime').textContent = `${avgDuration} ساعة`;
}

/**
 * Update real-time clock display
 */
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    document.getElementById('timeDisplay').textContent = `${hours}:${minutes}`;
}

// ============================================
// BOOKINGS TABLE
// ============================================

/**
 * Render bookings table with all bookings
 */
function renderBookingsTable() {
    const tbody = document.getElementById('bookingsTable');
    const emptyState = document.getElementById('emptyState');
    
    if (bookings.length === 0) {
        tbody.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    
    // Format date helper
    const formatDate = (isoDate) => {
        const date = new Date(isoDate);
        return date.toLocaleDateString('ar-DZ', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };
    
    tbody.innerHTML = bookings.map(booking => {
        const parking = parkings.find(p => p.id === booking.parkingId);
        const statusClass = booking.status === 'active' ? 'active' : 
                          booking.status === 'completed' ? 'completed' : 'cancelled';
        const statusText = booking.status === 'active' ? 'نشط' :
                         booking.status === 'completed' ? 'مكتمل' : 'ملغى';
        
        return `
            <tr>
                <td>#${String(booking.id).padStart(4, '0')}</td>
                <td>${parking?.name || 'موقف محذوف'}</td>
                <td>${formatDate(booking.timestamp)}</td>
                <td>${booking.duration} ساعة</td>
                <td>${booking.price} د.ج</td>
                <td>
                    <span class="status-badge ${statusClass}">
                        ${statusText}
                    </span>
                </td>
                <td>
                    <div class="action-buttons">
                        ${booking.status === 'active' ? 
                            `<button class="btn-small" onclick="completeBooking(${booking.id})">
                                إكمال
                            </button>` : ''
                        }
                        <button class="btn-small" onclick="deleteBooking(${booking.id})">
                            حذف
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

/**
 * Complete a booking
 * @param {number} bookingId - ID of booking to complete
 */
function completeBooking(bookingId) {
    const booking = bookings.find(b => b.id === bookingId);
    if (booking) {
        booking.status = 'completed';
        localStorage.setItem('parklyBookings', JSON.stringify(bookings));
        renderBookingsTable();
        updateDashboard();
    }
}

/**
 * Delete a booking
 * @param {number} bookingId - ID of booking to delete
 */
function deleteBooking(bookingId) {
    if (confirm('هل تريد حذف هذا الحجز؟')) {
        bookings = bookings.filter(b => b.id !== bookingId);
        localStorage.setItem('parklyBookings', JSON.stringify(bookings));
        renderBookingsTable();
        updateDashboard();
    }
}

// ============================================
// FILTERS
// ============================================

/**
 * Setup filter controls
 */
function setupFilters() {
    document.getElementById('searchBookings').addEventListener('input', filterBookings);
    document.getElementById('statusFilter').addEventListener('change', filterBookings);
}

/**
 * Filter bookings based on search and status
 */
function filterBookings() {
    const searchQuery = document.getElementById('searchBookings').value.toLowerCase();
    const statusFilter = document.getElementById('statusFilter').value;
    
    const tbody = document.getElementById('bookingsTable');
    const rows = tbody.querySelectorAll('tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        const status = row.querySelector('.status-badge')?.textContent.trim() || '';
        
        const matchesSearch = text.includes(searchQuery);
        const matchesStatus = !statusFilter || 
                             (statusFilter === 'active' && status === 'نشط') ||
                             (statusFilter === 'completed' && status === 'مكتمل') ||
                             (statusFilter === 'cancelled' && status === 'ملغى');
        
        row.style.display = (matchesSearch && matchesStatus) ? '' : 'none';
    });
}

// ============================================
// PARKINGS GRID
// ============================================

/**
 * Render parkings management grid
 */
function renderParkingsGrid() {
    const grid = document.getElementById('parkingsGrid');
    
    grid.innerHTML = parkings.map(parking => {
        const occupancyPercent = ((parking.capacity - parking.available) / parking.capacity) * 100;
        const occupancyColor = occupancyPercent > 80 ? '#EF4444' : 
                              occupancyPercent > 50 ? '#F59E0B' : '#10B981';
        
        return `
            <div class="parking-card">
                <div class="parking-card-header">
                    <h3 class="parking-card-title">${parking.name}</h3>
                    <div class="parking-status-indicator online"></div>
                </div>
                
                <div class="parking-stat-item">
                    <span class="parking-stat-label">السعة:</span>
                    <span class="parking-stat-value">${parking.capacity} موقف</span>
                </div>
                
                <div class="parking-stat-item">
                    <span class="parking-stat-label">المتاح:</span>
                    <span class="parking-stat-value">${parking.available}</span>
                </div>
                
                <div class="parking-stat-item">
                    <span class="parking-stat-label">السعر:</span>
                    <span class="parking-stat-value">${parking.price} د.ج/ساعة</span>
                </div>
                
                <div class="parking-stat-item">
                    <span class="parking-stat-label">التقييم:</span>
                    <span class="parking-stat-value">★ ${parking.rating}</span>
                </div>
                
                <div class="parking-stat-item">
                    <span class="parking-stat-label">معدل الاستخدام:</span>
                    <span class="parking-stat-value">${occupancyPercent.toFixed(0)}%</span>
                </div>
                
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${occupancyPercent}%; background-color: ${occupancyColor};"></div>
                </div>
            </div>
        `;
    }).join('');
}

// ============================================
// ANALYTICS
// ============================================

/**
 * Render analytics page
 */
function renderAnalytics() {
    renderTopParkings();
}

/**
 * Render top parkings by bookings
 */
function renderTopParkings() {
    const container = document.getElementById('topParkings');
    
    // Count bookings per parking
    const parkingStats = parkings.map(parking => {
        const count = bookings.filter(b => b.parkingId === parking.id).length;
        const revenue = bookings
            .filter(b => b.parkingId === parking.id)
            .reduce((sum, b) => sum + b.price, 0);
        
        return {
            ...parking,
            bookingCount: count,
            revenue: revenue
        };
    }).sort((a, b) => b.bookingCount - a.bookingCount);
    
    container.innerHTML = parkingStats.map((parking, index) => `
        <div class="ranking-item">
            <div class="ranking-index">${index + 1}</div>
            <div class="ranking-info">
                <p class="ranking-name">${parking.name}</p>
                <p class="ranking-value">
                    ${parking.bookingCount} حجز • ${parking.revenue} د.ج إيرادات
                </p>
            </div>
        </div>
    `).join('');
}

// ============================================
// BOOKING DATA SYNC
// ============================================

/**
 * Sync bookings with localStorage periodically
 * Simulates real-time updates
 */
window.addEventListener('storage', () => {
    bookings = JSON.parse(localStorage.getItem('parklyBookings')) || [];
    updateDashboard();
    if (currentPage === 'bookings') {
        renderBookingsTable();
    }
});

// Check for new bookings every 5 seconds
setInterval(() => {
    const updated = JSON.parse(localStorage.getItem('parklyBookings')) || [];
    if (updated.length !== bookings.length) {
        bookings = updated;
        updateDashboard();
        if (currentPage === 'bookings') {
            renderBookingsTable();
        }
    }
}, 5000);

// ============================================
// CONSOLE LOGS
// ============================================

console.log('📊 Dashboard module loaded');
console.log('👥 Total parkings:', parkings.length);
console.log('📋 Current bookings:', bookings.length);
