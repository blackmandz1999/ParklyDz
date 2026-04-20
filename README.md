# 🅿️ Parkly DZ - Smart Parking Platform

**Parkly DZ** is a modern, professional web application for managing smart parking in Oran, Algeria. It features an interactive Google Maps integration, AI-driven availability predictions, and a comprehensive admin dashboard.

---

## 🚀 Features

### Main Application (`index.html`)
- **Interactive Google Maps** - Fullscreen map centered on Oran with parking markers
- **Smart Parking Markers** - Color-coded by availability (Green/Yellow/Red)
- **Search Bar** - Search and filter parking locations
- **Bottom Sheet UI** - Uber-style sliding panel with parking details
- **AI Prediction System** - Predicts parking availability based on time of day
- **Real-time Availability** - Shows current spots and occupancy rates
- **Booking System** - Full booking flow with confirmation modal
- **Success Notifications** - Toast notifications for completed bookings
- **Responsive Design** - Works perfectly on mobile and desktop

### Admin Dashboard (`dashboard.html`)
- **Statistics Cards** - Total bookings, revenue, active parkings, avg duration
- **Interactive Charts** - Weekly booking trends and parking distribution
- **Bookings Management** - Table with filtering and status updates
- **Parking Management** - Monitor all parking locations and utilization rates
- **Analytics** - Top performers and peak hours analysis
- **Dark Theme** - Professional dark UI design
- **Sidebar Navigation** - Easy page switching

---

## 📁 File Structure

```
parkly-dz/
├── index.html           # Main application
├── style.css            # Main app styles
├── script.js            # Main app logic & Google Maps integration
├── dashboard.html       # Admin dashboard
├── dashboard-style.css  # Dashboard styles
├── dashboard.js         # Dashboard logic
└── README.md            # This file
```

---

## 🛠️ Setup & Installation

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for Google Maps API)
- Text editor or IDE
- Live Server extension (VS Code) or simple HTTP server

### Quick Start

1. **Open in Live Server**
   - Install "Live Server" extension in VS Code
   - Right-click `index.html` → "Open with Live Server"
   - Browser opens to `http://localhost:5500`

2. **Or use Python HTTP Server**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```
   Then visit `http://localhost:8000`

3. **Navigate the App**
   - Main app: `http://localhost:5500/index.html`
   - Dashboard: `http://localhost:5500/dashboard.html`

---

## 🗺️ Google Maps Setup

The app uses a **public Google Maps API key**. 

To use your own API key:
1. Get a free API key from [Google Cloud Console](https://console.cloud.google.com)
2. Enable "Maps JavaScript API"
3. Replace in `script.js`:
   ```html
   <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY"></script>
   ```

---

## 🅿️ Parking Locations (Sample Data)

The app includes 6 parking locations in Oran:

1. **موقف الميناء الذكي** (Smart Port Parking)
   - 500 د.ج/ساعة | 50 spots | ⭐ 4.8

2. **موقف القصبة** (Casbah Parking)
   - 400 د.ج/ساعة | 60 spots | ⭐ 4.5

3. **موقف البليدة** (Blida Parking)
   - 350 د.ج/ساعة | 80 spots | ⭐ 4.6

4. **موقف المسجد الأعظم** (Grand Mosque Parking)
   - 450 د.ج/ساعة | 40 spots | ⭐ 4.3

5. **موقف الشاطئ الجديد** (New Beach Parking)
   - 600 د.ج/ساعة | 100 spots | ⭐ 4.9

6. **موقف المركز التجاري** (Shopping Mall Parking)
   - 550 د.ج/ساعة | 150 spots | ⭐ 4.7

All data is in `script.js` and `dashboard.js`.

---

## 🤖 AI Prediction System

The app includes an intelligent availability prediction algorithm:

```
Time-based Availability Patterns:
- 8 AM - 12 PM  : 40% availability (peak morning commute)
- 1 PM - 5 PM   : 60% availability (moderate afternoon)
- 6 PM - 10 PM  : 50% availability (evening peak)
- 11 PM - 7 AM  : 120% availability (high night availability)
```

The system shows predictions as colored circles:
- 🟢 Green: Highly available (60%+)
- 🟡 Yellow: Limited (30-60%)
- 🔴 Red: Full (0-30%)

---

## 💾 Data Persistence

### Local Storage
- Bookings are saved to browser's localStorage
- Data persists across sessions
- Access via: `localStorage.getItem('parklyBookings')`

### Booking Object Structure
```json
{
  "id": 1,
  "parkingId": 1,
  "parkingName": "موقف الميناء الذكي",
  "duration": 2,
  "price": 1000,
  "timestamp": "2026-04-19T14:30:00.000Z",
  "status": "active"
}
```

---

## 🎨 Design System

### Colors
- **Primary**: `#3B82F6` (Blue)
- **Dark**: `#0F172A` (Dark Navy)
- **Success**: `#10B981` (Green)
- **Warning**: `#F59E0B` (Amber)
- **Danger**: `#EF4444` (Red)

### Typography
- **Font**: System sans-serif (-apple-system, BlinkMacSystemFont, Segoe UI, Roboto)
- **Size**: 12px - 28px
- **Weight**: 400, 500, 600, 700

### Components
- Rounded corners: 8px - 24px
- Shadows: Multiple levels for depth
- Spacing: 8px grid system
- Animations: Smooth transitions and bounces

---

## ⌨️ Usage Guide

### Main Application

1. **Search for Parking**
   - Type in search bar (Arabic or letter)
   - Press Enter or click search button
   - Map centers on selected parking

2. **View Parking Details**
   - Click any parking marker on map
   - Bottom sheet slides up with full details
   - View price, availability, and predictions

3. **Make a Booking**
   - Click "احجز الآن" (Book Now) button
   - Select duration in modal
   - Confirm booking
   - See success notification
   - Available spots decrease dynamically

4. **Check Predictions**
   - View emoji indicators for time-based availability
   - Plan visits during high-availability periods
   - See percentage in availability bar

### Dashboard

1. **View Statistics**
   - See key metrics on main dashboard
   - Track bookings, revenue, utilization
   - Monitor weekly trends

2. **Manage Bookings**
   - Go to "الحجوزات" (Bookings) tab
   - Search and filter bookings
   - Mark bookings as complete
   - Delete bookings

3. **Monitor Parkings**
   - Check "المواقف" (Parkings) tab
   - View occupancy rates
   - Track availability
   - See utilization percentages

4. **Analyze Performance**
   - Go to "التحليلات" (Analytics) tab
   - See top-performing parkings
   - View peak hours analysis
   - Track revenue by location

---

## 🔧 Customization

### Add More Parkings
Edit `parkings` array in both `script.js` and `dashboard.js`:

```javascript
{
    id: 7,
    name: "اسم جديد",
    location: { lat: 35.7333, lng: -0.6417 },
    price: 500,
    capacity: 50,
    available: 45,
    address: "العنوان",
    rating: 4.5
}
```

### Change Colors
Modify CSS variables in `style.css` and `dashboard-style.css`:

```css
:root {
    --primary: #3B82F6;
    --primary-dark: #1E40AF;
    /* ... */
}
```

### Adjust Predictions
Edit the `getPredictionForHour()` function in `script.js`:

```javascript
if (hour >= 8 && hour <= 12) {
    multiplier = 0.4; // Adjust this value
}
```

---

## 📱 Responsive Breakpoints

- **Desktop**: 1024px+
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

The design adapts perfectly to all screen sizes.

---

## 🐛 Debugging

### Console Logs
Open browser DevTools (F12) and check Console tab:
- App initialization messages
- Parking data
- Booking confirmations
- Errors and warnings

### LocalStorage Inspection
In DevTools → Application → Local Storage:
- View `parklyBookings` JSON data
- Clear for testing fresh state

### Network Requests
Monitor Maps API calls in Network tab for loading issues.

---

## 🚀 Performance Tips

1. **Images**: Use WebP format where possible
2. **Caching**: Browser caches Maps API and styles
3. **Lazy Loading**: Consider for production with many parkings
4. **Compression**: Minify CSS/JS for production

---

## 🔐 Security Notes

⚠️ **For Production:**
- Secure API keys with backend proxy
- Validate bookings server-side
- Implement user authentication
- Use HTTPS only
- Implement CORS properly
- Add rate limiting

---

## 📝 License

This is a demo/portfolio project. Feel free to use and modify for learning or personal projects.

---

## 👨‍💻 Development Notes

### Key Technologies
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with variables
- **Vanilla JavaScript** - No frameworks/libraries
- **Google Maps API** - Interactive mapping
- **LocalStorage API** - Data persistence

### Best Practices Used
- Mobile-first responsive design
- Accessibility considerations
- Clean, commented code
- Modular JavaScript functions
- Consistent naming conventions

---

## 🎯 Future Enhancements

- User authentication & profiles
- Payment integration
- Real-time availability updates via WebSocket
- Push notifications
- Mobile app (React Native)
- Advanced analytics & reporting
- Multi-language support
- Calendar/scheduling system
- Reviews & ratings system

---

## 📞 Support

For issues or questions:
1. Check browser console for errors
2. Verify Google Maps API key
3. Clear localStorage and reload
4. Test in incognito mode

---

**Happy Parking! 🅿️**

*Made with ❤️ for Algeria*
