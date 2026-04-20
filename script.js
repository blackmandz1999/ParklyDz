/* ============================================
   PARKLY DZ - MAIN APPLICATION
   ============================================ */

// ============================================
// PARKING DATA
// ============================================

/**
 * Parking locations in Oran, Algeria
 * Each parking has name, location, price, and capacity
 */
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

let map;
let markers = {};
let selectedParking = null;
let bookings = JSON.parse(localStorage.getItem('parklyBookings')) || [];

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize the application when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    // Check if Leaflet is loaded
    if (typeof L === 'undefined') {
        console.error('❌ Leaflet لم يتم تحميله. تحقق من الإنترنت');
        document.getElementById('map').innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;background:#f0f0f0;color:#666;font-size:18px;">خطأ: لم تحمل الخريطة. تحقق من الإنترنت</div>';
        return;
    }
    
    try {
        initMap();
        setupEventListeners();
        updateBottomSheet();
    } catch (error) {
        console.error('❌ خطأ في تهيئة التطبيق:', error);
    }
});

// ============================================
// LEAFLET MAP SETUP (بدون Google Maps API)
// ============================================

/**
 * Initialize Leaflet map with markers for all parking locations
 * Centers on Oran, Algeria
 */
function initMap() {
    try {
        // Oran city center coordinates
        const oranCenter = [35.7333, -0.6417];

        // Create map instance using Leaflet
        map = L.map('map').setView(oranCenter, 15);

        // Add OpenStreetMap tiles (مجاني، بدون API key)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(map);

        // Add markers for all parking locations
        parkings.forEach(parking => {
            addMarker(parking);
        });

        // Add custom legend
        addMapLegend();
        
        console.log('✅ تم تحميل الخريطة بنجاح (Leaflet + OpenStreetMap)');
    } catch (error) {
        console.error('❌ خطأ في تحميل الخريطة:', error);
        throw error;
    }
}

/**
 * Create custom HTML icon for parking marker
 * @param {Object} parking - The parking object
 * @returns {L.DivIcon} - Leaflet custom icon
 */
function createParkingIcon(parking) {
    const color = getParkingColor(parking);
    const percent = (parking.available / parking.capacity) * 100;
    
    return L.divIcon({
        html: `
            <div style="
                background: ${color};
                width: 40px;
                height: 40px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-weight: bold;
                font-size: 16px;
                border: 3px solid white;
                box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                cursor: pointer;
            ">
                🅿️
            </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40],
        className: 'parking-marker'
    });
}

/**
 * Add a marker to the map for a parking location
 * @param {Object} parking - The parking object
 */
function addMarker(parking) {
    const marker = L.marker(
        [parking.location.lat, parking.location.lng],
        { icon: createParkingIcon(parking) }
    ).addTo(map);

    // Create popup content
    const availPercent = (parking.available / parking.capacity) * 100;
    const availStatus = availPercent > 60 ? '🟢 متاح' : 
                       availPercent > 30 ? '🟡 محدود' : '🔴 ممتلئ';
    
    const popupContent = `
        <div class="parking-popup" style="min-width: 200px;">
            <h3>${parking.name}</h3>
            <p><strong>السعر:</strong> ${parking.price} د.ج/ساعة</p>
            <p><strong>التقييم:</strong> ⭐ ${parking.rating}</p>
            <p><strong>المتاح:</strong> ${parking.available}/${parking.capacity}</p>
            <p><strong>الحالة:</strong> ${availStatus}</p>
        </div>
    `;

    marker.bindPopup(popupContent);

    // Add click event to select parking
    marker.on('click', () => {
        selectParking(parking, marker);
        marker.openPopup();
    });

    markers[parking.id] = marker;
}

/**
 * Get color for parking marker based on availability
 * @param {Object} parking - The parking object
 * @returns {string} - HEX color code
 */
function getParkingColor(parking) {
    const availabilityPercent = (parking.available / parking.capacity) * 100;
    
    if (availabilityPercent > 60) return '#10B981'; // Green - Available
    if (availabilityPercent > 30) return '#F59E0B'; // Yellow - Limited
    return '#EF4444'; // Red - Full
}

/**
 * Add custom legend to the map
 */
function addMapLegend() {
    const legend = L.control({ position: 'bottomright' });

    legend.onAdd = function(map) {
        const div = L.DomUtil.create('div', 'leaflet-legend');
        div.style.background = 'white';
        div.style.padding = '12px 16px';
        div.style.borderRadius = '8px';
        div.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
        div.style.fontSize = '12px';
        div.style.fontFamily = 'sans-serif';
        
        div.innerHTML = `
            <div style="margin-bottom: 8px; font-weight: 600; color: #333;">مفتاح الألوان</div>
            <div style="display: flex; gap: 8px; margin-bottom: 6px;">
                <span style="width: 12px; height: 12px; border-radius: 50%; background: #10B981;"></span>
                <span style="font-size: 11px; color: #666;">متاح (60%+)</span>
            </div>
            <div style="display: flex; gap: 8px; margin-bottom: 6px;">
                <span style="width: 12px; height: 12px; border-radius: 50%; background: #F59E0B;"></span>
                <span style="font-size: 11px; color: #666;">محدود (30-60%)</span>
            </div>
            <div style="display: flex; gap: 8px;">
                <span style="width: 12px; height: 12px; border-radius: 50%; background: #EF4444;"></span>
                <span style="font-size: 11px; color: #666;">ممتلئ (0-30%)</span>
            </div>
        `;

        return div;
    };

    legend.addTo(map);
}

/**
 * Apply custom styling to the map
 * @returns {Array} - Map styles array
 */
// ============================================
// PARKING SELECTION
// ============================================

/**
 * Select a parking location and display its details
 * @param {Object} parking - The parking object
 * @param {Object} marker - The map marker object
 */
function selectParking(parking, marker) {
    selectedParking = parking;

    // Center map on selected parking (Leaflet)
    map.setView([parking.location.lat, parking.location.lng], 16);

    // Update bottom sheet
    updateBottomSheet();

    // Show bottom sheet
    const bottomSheet = document.getElementById('bottomSheet');
    bottomSheet.classList.add('active');
}

// ============================================
// BOTTOM SHEET UPDATE
// ============================================

/**
 * Update bottom sheet content with current parking data
 */
function updateBottomSheet() {
    if (!selectedParking) {
        // Reset to default state
        document.getElementById('parkingName').textContent = 'اختر موقف للمزيد من التفاصيل';
        document.getElementById('parkingPrice').textContent = '500 د.ج/ساعة';
        document.getElementById('parkingDistance').textContent = '2.3 كم';
        return;
    }

    const parking = selectedParking;

    // Update parking details
    document.getElementById('parkingName').textContent = parking.name;
    document.getElementById('parkingRating').textContent = `★ ${parking.rating}`;
    document.getElementById('parkingPrice').textContent = `${parking.price} د.ج/ساعة`;
    document.getElementById('parkingDistance').textContent = `${calculateDistance(parking.location).toFixed(1)} كم`;
    
    // Update availability status and badge
    const availabilityPercent = (parking.available / parking.capacity) * 100;
    let badgeColor = 'availability-badge';
    let badgeText = '🟢 متاح';
    
    if (availabilityPercent <= 30) {
        badgeColor += ' full';
        badgeText = '🔴 ممتلئ';
    } else if (availabilityPercent <= 60) {
        badgeColor += ' limited';
        badgeText = '🟡 محدود';
    }
    
    document.getElementById('parkingAvailability').innerHTML = 
        `<span class="${badgeColor}">${badgeText}</span>`;
    
    // Update availability chart
    document.getElementById('availableSpots').textContent = 
        `${parking.available}/${parking.capacity}`;
    
    const spotsBar = document.getElementById('spotsBar');
    spotsBar.style.width = availabilityPercent + '%';
    spotsBar.style.background = getParkingColor(parking) === '#10B981' 
        ? 'linear-gradient(90deg, #10B981, #06B6D4)'
        : getParkingColor(parking) === '#F59E0B'
        ? 'linear-gradient(90deg, #F59E0B, #FBBF24)'
        : 'linear-gradient(90deg, #EF4444, #FCA5A5)';
    
    // Update availability text
    if (availabilityPercent > 60) {
        document.getElementById('availabilityText').textContent = 
            'التوفر: ممتاز - هناك الكثير من المواقف المتاحة';
    } else if (availabilityPercent > 30) {
        document.getElementById('availabilityText').textContent = 
            'التوفر: محدود جداً في هذا الوقت';
    } else {
        document.getElementById('availabilityText').textContent = 
            'التوفر: ممتلئ تقريباً - جرب مواقف أخرى';
    }
    
    // Update predictions
    updatePredictions(parking);
    
    // Update modal
    document.getElementById('modalParkingName').textContent = parking.name;
    document.getElementById('modalPrice').textContent = `${parking.price} د.ج`;
}

// ============================================
// AI PREDICTION SYSTEM
// ============================================

/**
 * AI-driven parking availability prediction
 * Predicts availability based on time of day patterns
 * @param {Object} parking - The parking object
 */
function updatePredictions(parking) {
    const now = new Date();
    const currentHour = now.getHours();
    
    /**
     * Prediction algorithm:
     * - Morning (8-12): Low availability (peak commute)
     * - Afternoon (13-17): Medium availability
     * - Evening (18-22): Low availability (after work)
     * - Night (23-7): High availability
     */
    
    function getPredictionForHour(hour) {
        const baseAvailability = (parking.available / parking.capacity) * 100;
        let multiplier = 1;
        
        // Apply time-based multiplier
        if (hour >= 8 && hour <= 12) {
            multiplier = 0.4; // Morning: -60% availability
        } else if (hour >= 13 && hour <= 17) {
            multiplier = 0.6; // Afternoon: -40% availability
        } else if (hour >= 18 && hour <= 22) {
            multiplier = 0.5; // Evening: -50% availability
        } else {
            multiplier = 1.2; // Night: +20% availability
        }
        
        const predicted = Math.min(100, baseAvailability * multiplier);
        return predicted;
    }
    
    function getStatusEmoji(percent) {
        if (percent > 60) return '🟢';
        if (percent > 30) return '🟡';
        return '🔴';
    }
    
    // Calculate predictions for different times
    const predictions = [
        { hour: currentHour, offset: 0 },
        { hour: (currentHour + 2) % 24, offset: 2 },
        { hour: (currentHour + 4) % 24, offset: 4 },
        { hour: 22, offset: 8 }
    ];
    
    predictions.forEach(pred => {
        const availability = getPredictionForHour(pred.hour);
        const emoji = getStatusEmoji(availability);
        const element = document.getElementById(`pred${pred.offset}`);
        if (element) {
            element.textContent = emoji;
        }
    });
}

// ============================================
// BOOKING SYSTEM
// ============================================

/**
 * Handle booking confirmation
 * Simulates a booking by reducing available spots
 */
function handleBooking(duration) {
    if (!selectedParking) return;
    
    showLoading(true);
    
    // Simulate API call with delay
    setTimeout(() => {
        const parking = selectedParking;
        
        // Reduce available spots
        if (parking.available > 0) {
            parking.available--;
            
            // Save booking to localStorage
            const booking = {
                id: bookings.length + 1,
                parkingId: parking.id,
                parkingName: parking.name,
                duration: duration,
                price: parking.price * duration,
                timestamp: new Date().toISOString(),
                status: 'active'
            };
            
            bookings.push(booking);
            localStorage.setItem('parklyBookings', JSON.stringify(bookings));
            
            // Update UI
            updateBottomSheet();
            showLoading(false);
            
            // Show success toast
            showSuccessToast(parking.name, parking.price * duration);
            
            // Dismiss modal
            closeBookingModal();
        }
    }, 1500);
}

/**
 * Show success toast notification
 * @param {string} parkingName - Name of booked parking
 * @param {number} price - Total price
 */
function showSuccessToast(parkingName, price) {
    const toast = document.getElementById('successToast');
    document.getElementById('toastMessage').textContent = 
        `تم حجز ${parkingName} بنجاح - السعر الإجمالي: ${price} د.ج`;
    
    toast.classList.add('show');
    
    // Auto-hide after 4 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

/**
 * Toggle loading indicator
 * @param {boolean} show - Show or hide
 */
function showLoading(show) {
    const loader = document.getElementById('loadingIndicator');
    if (show) {
        loader.classList.add('show');
    } else {
        loader.classList.remove('show');
    }
}

// ============================================
// MODAL MANAGEMENT
// ============================================

/**
 * Open booking confirmation modal
 */
function openBookingModal() {
    const modal = document.getElementById('bookingModal');
    modal.classList.add('active');
}

/**
 * Close booking modal
 */
function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    modal.classList.remove('active');
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Calculate distance from user to parking (simulated)
 * In real app, would use Geolocation API
 * @param {Object} location - Parking location {lat, lng}
 * @returns {number} - Distance in kilometers
 */
function calculateDistance(location) {
    // Simulated random distance between 1-5 km
    return (Math.random() * 4 + 1);
}

/**
 * Search for parking by name
 * Filters parkings based on search input
 */
function searchParkings() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    
    if (query.length === 0) return;
    
    // Find matching parking
    const matching = parkings.find(p => p.name.includes(query));
    
    if (matching) {
        selectParking(matching, markers[matching.id]);
    }
}

// ============================================
// EVENT LISTENERS
// ============================================

/**
 * Setup all event listeners for the application
 */
function setupEventListeners() {
    // Search functionality
    document.getElementById('searchInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchParkings();
        }
    });
    
    document.querySelector('.search-btn').addEventListener('click', searchParkings);
    
    // Booking button
    document.getElementById('bookBtn').addEventListener('click', openBookingModal);
    
    // Modal controls
    document.getElementById('cancelBtn').addEventListener('click', closeBookingModal);
    document.querySelector('.modal-close').addEventListener('click', closeBookingModal);
    
    // Confirm booking
    document.getElementById('confirmBtn').addEventListener('click', () => {
        const duration = parseInt(document.getElementById('durationSelect').value);
        handleBooking(duration);
    });
    
    // Close modal when clicking outside
    document.getElementById('bookingModal').addEventListener('click', (e) => {
        if (e.target.id === 'bookingModal') {
            closeBookingModal();
        }
    });
    
    // Close bottom sheet when clicking outside (optional)
    document.getElementById('map').addEventListener('click', () => {
        // Uncomment to close bottom sheet on map click
        // document.getElementById('bottomSheet').classList.remove('active');
    });

    // Update duration price display
    document.getElementById('durationSelect').addEventListener('change', (e) => {
        if (selectedParking) {
            const duration = parseInt(e.target.value);
            const totalPrice = selectedParking.price * duration;
            document.getElementById('modalPrice').textContent = `${totalPrice} د.ج`;
        }
    });
}

// ============================================
// PAGE VISIBILITY UPDATES
// ============================================

/**
 * Update dashboard when page becomes visible
 * Refreshes real-time data like availability
 */
document.addEventListener('visibilitychange', () => {
    if (!document.hidden && selectedParking) {
        // Simulate real-time availability updates
        const change = (Math.random() - 0.5) * 5;
        selectedParking.available = Math.max(0, 
            Math.min(selectedParking.capacity, 
                selectedParking.available + change));
        updateBottomSheet();
    }
});

// ============================================
// CONSOLE LOGS FOR DEBUGGING
// ============================================

// ============================================
// CONSOLE LOGS FOR DEBUGGING
// ============================================

console.log('🅿️  Parkly DZ - Smart Parking Platform');
console.log('📍 Loaded', parkings.length, 'parking locations in Oran');
console.log('�️  Using Leaflet + OpenStreetMap (بدون Google Maps API)');
console.log('�📱 App initialized and ready to use');

// Global error handler
window.addEventListener('error', (event) => {
    console.error('❌ خطأ عام:', event.error);
});
