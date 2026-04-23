# Salon Booking System

A modern, multi-tenant hair salon appointment booking platform built with vanilla JavaScript and Tailwind CSS.

## Features

### Customer Features
- **Salon Selection**: Browse multiple salons with ratings and locations
- **Service Selection**: Choose from various services (haircuts, coloring, treatments, etc.)
- **Date & Time Booking**: Visual calendar with real-time availability
- **Booking Confirmation**: Instant confirmation with unique booking code
- **Manage Appointments**: Reschedule or cancel bookings using confirmation code
- **Anonymous Booking**: No account required, just email and phone

### Admin Features
- **Dashboard Overview**: View total, confirmed, and cancelled appointments
- **Appointment Management**: See all bookings in a sortable table
- **Real-time Updates**: Track booking status and customer information

## Tech Stack

- **Frontend**: Vanilla JavaScript (ES6 modules)
- **Styling**: Tailwind CSS (via CDN)
- **Data**: Mock data with in-memory storage
- **No Build Tools Required**: Runs directly in the browser

## Getting Started

### Prerequisites
- Any modern web browser
- A local web server (to support ES6 modules)

### Installation & Running

1. Navigate to the project directory:
```bash
cd salon-booking
```

2. Start a local web server. Choose one:

**Option A - Python 3:**
```bash
python3 -m http.server 8000
```

**Option B - Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

**Option C - PHP:**
```bash
php -S localhost:8000
```

**Option D - Node.js (if installed):**
```bash
npx serve
```

3. Open your browser and visit:
```
http://localhost:8000
```

## Usage

### Customer Booking Flow
1. Click "Book Appointment" in the navigation
2. Select a salon from the available options
3. Choose your desired service
4. Pick an available date and time slot
5. Enter your contact information
6. Confirm your booking and save the confirmation code

### Managing Bookings
1. Click "Book Appointment" → "Manage Booking" (or enter after confirmation)
2. Enter your confirmation code
3. Choose to reschedule or cancel your appointment

### Admin Dashboard
1. Click "Admin Dashboard" in the navigation
2. View booking statistics and all appointments
3. Monitor confirmed and cancelled bookings

## Project Structure

```
salon-booking/
├── index.html              # Main HTML entry point
├── js/
│   └── app.js             # Main application logic
├── data/
│   └── mock-data.js       # Mock data and data management
└── README.md              # This file
```

## Customization

### Adding More Salons
Edit `data/mock-data.js` and add to the `salons` array:
```javascript
{
  id: 4,
  name: "Your Salon Name",
  address: "Your Address",
  rating: 4.7,
  image: "image-url",
}
```

### Adding More Services
Edit `data/mock-data.js` and add to the `services` array:
```javascript
{
  id: 7,
  name: "Service Name",
  duration: 60, // minutes
  price: 100,
  description: "Service description",
}
```

### Modifying Time Slots
Edit the `timeSlots` array in `data/mock-data.js` to adjust available booking times.

## Best Practices Implemented

Based on industry leaders (Booksy, Fresha, Square Appointments):

- ✅ Visual progress indicator showing booking steps
- ✅ Clear pricing and duration information
- ✅ Real-time availability checking
- ✅ Mobile-responsive design
- ✅ Confirmation codes for easy booking management
- ✅ One-click reschedule and cancellation
- ✅ Admin dashboard for business owners
- ✅ Clean, modern UI with visual feedback
- ✅ Anonymous booking (no account required)

## Future Enhancements

To make this production-ready, consider:

- Backend API with database (PostgreSQL/MongoDB)
- User authentication for customers and staff
- Email/SMS notifications
- Payment processing integration
- Multi-stylist scheduling
- Calendar integration (Google Calendar, iCal)
- Reviews and ratings system
- Photo gallery for salons
- Mobile app version

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## License

MIT License - Feel free to use for personal or commercial projects
