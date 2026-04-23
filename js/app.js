import {
  salons,
  services,
  timeSlots,
  createAppointment,
  getAppointments,
  getAppointmentByCode,
  cancelAppointment,
  rescheduleAppointment,
  generateConfirmationCode,
  isTimeSlotAvailable
} from '../data/mock-data.js';

class BookingApp {
  constructor() {
    this.currentStep = 1;
    this.bookingData = {
      salon: null,
      service: null,
      date: null,
      time: null,
      customerName: "",
      customerEmail: "",
      customerPhone: "",
    };
    this.currentView = 'customer'; // 'customer' or 'admin'
    this.init();
  }

  init() {
    this.renderNavigation();
    this.showCustomerView();
  }

  renderNavigation() {
    const nav = document.getElementById('navigation');
    nav.innerHTML = `
      <div class="bg-white shadow-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center py-4">
            <h1 class="text-2xl font-bold text-gray-900">Salon Booking</h1>
            <div class="flex gap-4">
              <button onclick="app.showCustomerView()"
                class="px-4 py-2 rounded-lg ${this.currentView === 'customer' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'}">
                Book Appointment
              </button>
              <button onclick="app.showAdminView()"
                class="px-4 py-2 rounded-lg ${this.currentView === 'admin' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'}">
                Admin Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  showCustomerView() {
    this.currentView = 'customer';
    this.renderNavigation();
    this.renderProgressBar();
    this.renderStep();
  }

  showAdminView() {
    this.currentView = 'admin';
    this.renderNavigation();
    this.renderAdminDashboard();
  }

  renderProgressBar() {
    const progressBar = document.getElementById('progress-bar');
    const steps = [
      { num: 1, label: 'Select Salon' },
      { num: 2, label: 'Choose Service' },
      { num: 3, label: 'Pick Date & Time' },
      { num: 4, label: 'Your Details' },
      { num: 5, label: 'Confirmation' }
    ];

    progressBar.innerHTML = `
      <div class="max-w-4xl mx-auto px-4 py-8">
        <div class="flex items-center justify-between">
          ${steps.map((step, idx) => `
            <div class="flex items-center ${idx < steps.length - 1 ? 'flex-1' : ''}">
              <div class="flex flex-col items-center">
                <div class="w-10 h-10 rounded-full flex items-center justify-center font-semibold
                  ${this.currentStep > step.num ? 'bg-green-500 text-white' :
                    this.currentStep === step.num ? 'bg-indigo-600 text-white' :
                    'bg-gray-300 text-gray-600'}">
                  ${this.currentStep > step.num ? '✓' : step.num}
                </div>
                <span class="text-xs mt-2 text-gray-600 whitespace-nowrap">${step.label}</span>
              </div>
              ${idx < steps.length - 1 ? `
                <div class="flex-1 h-1 mx-4 ${this.currentStep > step.num ? 'bg-green-500' : 'bg-gray-300'}"></div>
              ` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  renderStep() {
    const container = document.getElementById('app-container');

    switch(this.currentStep) {
      case 1:
        this.renderSalonSelection(container);
        break;
      case 2:
        this.renderServiceSelection(container);
        break;
      case 3:
        this.renderDateTimeSelection(container);
        break;
      case 4:
        this.renderCustomerDetails(container);
        break;
      case 5:
        this.renderConfirmation(container);
        break;
    }
  }

  renderSalonSelection(container) {
    container.innerHTML = `
      <div class="max-w-6xl mx-auto px-4 py-8">
        <h2 class="text-3xl font-bold text-gray-900 mb-8">Select a Salon</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${salons.map(salon => `
            <div class="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
              onclick="app.selectSalon(${salon.id})">
              <img src="${salon.image}" alt="${salon.name}" class="w-full h-48 object-cover">
              <div class="p-6">
                <h3 class="text-xl font-bold text-gray-900 mb-2">${salon.name}</h3>
                <p class="text-gray-600 mb-3">${salon.address}</p>
                <div class="flex items-center">
                  <span class="text-yellow-500">★</span>
                  <span class="ml-1 text-gray-700 font-semibold">${salon.rating}</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  selectSalon(salonId) {
    this.bookingData.salon = salons.find(s => s.id === salonId);
    this.currentStep = 2;
    this.renderProgressBar();
    this.renderStep();
  }

  renderServiceSelection(container) {
    container.innerHTML = `
      <div class="max-w-4xl mx-auto px-4 py-8">
        <button onclick="app.goBack()" class="mb-6 text-indigo-600 hover:text-indigo-800 flex items-center">
          ← Back to Salons
        </button>
        <h2 class="text-3xl font-bold text-gray-900 mb-2">Choose a Service</h2>
        <p class="text-gray-600 mb-8">at ${this.bookingData.salon.name}</p>
        <div class="space-y-4">
          ${services.map(service => `
            <div class="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow border-2 border-transparent hover:border-indigo-500"
              onclick="app.selectService(${service.id})">
              <div class="flex justify-between items-center">
                <div>
                  <h3 class="text-xl font-bold text-gray-900">${service.name}</h3>
                  <p class="text-gray-600 mt-1">${service.description}</p>
                  <p class="text-sm text-gray-500 mt-2">${service.duration} minutes</p>
                </div>
                <div class="text-right">
                  <p class="text-2xl font-bold text-indigo-600">$${service.price}</p>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  selectService(serviceId) {
    this.bookingData.service = services.find(s => s.id === serviceId);
    this.currentStep = 3;
    this.renderProgressBar();
    this.renderStep();
  }

  renderDateTimeSelection(container) {
    const today = new Date();
    const dates = [];
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date);
    }

    container.innerHTML = `
      <div class="max-w-4xl mx-auto px-4 py-8">
        <button onclick="app.goBack()" class="mb-6 text-indigo-600 hover:text-indigo-800 flex items-center">
          ← Back to Services
        </button>
        <h2 class="text-3xl font-bold text-gray-900 mb-2">Pick Date & Time</h2>
        <p class="text-gray-600 mb-8">${this.bookingData.service.name} at ${this.bookingData.salon.name}</p>

        <div class="mb-8">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Select Date</h3>
          <div class="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-3" id="date-selector">
            ${dates.map(date => {
              const dateStr = date.toISOString().split('T')[0];
              const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
              const dayNum = date.getDate();
              const monthName = date.toLocaleDateString('en-US', { month: 'short' });

              return `
                <button onclick="app.selectDate('${dateStr}')"
                  class="date-btn p-4 rounded-lg border-2 hover:border-indigo-500 transition-colors
                    ${this.bookingData.date === dateStr ? 'border-indigo-600 bg-indigo-50' : 'border-gray-300'}">
                  <div class="text-sm text-gray-600">${dayName}</div>
                  <div class="text-2xl font-bold text-gray-900">${dayNum}</div>
                  <div class="text-sm text-gray-600">${monthName}</div>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div id="time-selector-container"></div>
      </div>
    `;

    if (this.bookingData.date) {
      this.renderTimeSlots();
    }
  }

  selectDate(dateStr) {
    this.bookingData.date = dateStr;
    this.bookingData.time = null;
    this.renderDateTimeSelection(document.getElementById('app-container'));
  }

  renderTimeSlots() {
    const container = document.getElementById('time-selector-container');

    container.innerHTML = `
      <div>
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Select Time</h3>
        <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          ${timeSlots.map(time => {
            const available = isTimeSlotAvailable(this.bookingData.salon.id, this.bookingData.date, time);
            return `
              <button
                onclick="${available ? `app.selectTime('${time}')` : ''}"
                class="p-3 rounded-lg border-2 transition-colors font-semibold
                  ${!available ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed' :
                    this.bookingData.time === time ? 'border-indigo-600 bg-indigo-50 text-indigo-700' :
                    'border-gray-300 hover:border-indigo-500 text-gray-900'}"
                ${!available ? 'disabled' : ''}>
                ${time}
              </button>
            `;
          }).join('')}
        </div>
        ${this.bookingData.time ? `
          <button onclick="app.nextStep()"
            class="mt-8 w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
            Continue
          </button>
        ` : ''}
      </div>
    `;
  }

  selectTime(time) {
    this.bookingData.time = time;
    this.renderTimeSlots();
  }

  renderCustomerDetails(container) {
    container.innerHTML = `
      <div class="max-w-2xl mx-auto px-4 py-8">
        <button onclick="app.goBack()" class="mb-6 text-indigo-600 hover:text-indigo-800 flex items-center">
          ← Back to Date & Time
        </button>
        <h2 class="text-3xl font-bold text-gray-900 mb-8">Your Details</h2>

        <div class="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 class="font-semibold text-gray-900 mb-4">Booking Summary</h3>
          <div class="space-y-2 text-sm">
            <p><span class="text-gray-600">Salon:</span> <span class="font-medium">${this.bookingData.salon.name}</span></p>
            <p><span class="text-gray-600">Service:</span> <span class="font-medium">${this.bookingData.service.name}</span></p>
            <p><span class="text-gray-600">Date:</span> <span class="font-medium">${new Date(this.bookingData.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span></p>
            <p><span class="text-gray-600">Time:</span> <span class="font-medium">${this.bookingData.time}</span></p>
            <p class="text-lg font-bold text-indigo-600 pt-2">Total: $${this.bookingData.service.price}</p>
          </div>
        </div>

        <form onsubmit="app.submitBooking(event)" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
            <input type="text" required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              value="${this.bookingData.customerName}"
              onchange="app.bookingData.customerName = this.value">
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email *</label>
            <input type="email" required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              value="${this.bookingData.customerEmail}"
              onchange="app.bookingData.customerEmail = this.value">
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
            <input type="tel" required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              value="${this.bookingData.customerPhone}"
              onchange="app.bookingData.customerPhone = this.value">
          </div>

          <button type="submit"
            class="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors mt-6">
            Confirm Booking
          </button>
        </form>
      </div>
    `;
  }

  submitBooking(event) {
    event.preventDefault();

    const confirmationCode = generateConfirmationCode();
    const appointment = createAppointment({
      salonId: this.bookingData.salon.id,
      salonName: this.bookingData.salon.name,
      serviceId: this.bookingData.service.id,
      serviceName: this.bookingData.service.name,
      servicePrice: this.bookingData.service.price,
      serviceDuration: this.bookingData.service.duration,
      date: this.bookingData.date,
      time: this.bookingData.time,
      customerName: this.bookingData.customerName,
      customerEmail: this.bookingData.customerEmail,
      customerPhone: this.bookingData.customerPhone,
      confirmationCode: confirmationCode,
    });

    this.currentAppointment = appointment;
    this.currentStep = 5;
    this.renderProgressBar();
    this.renderStep();
  }

  renderConfirmation(container) {
    const apt = this.currentAppointment;

    container.innerHTML = `
      <div class="max-w-2xl mx-auto px-4 py-8">
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
            <svg class="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h2>
          <p class="text-gray-600">Your appointment has been successfully booked</p>
        </div>

        <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div class="bg-indigo-50 border-2 border-indigo-200 rounded-lg p-4 mb-6">
            <p class="text-sm text-gray-600 mb-1">Confirmation Code</p>
            <p class="text-2xl font-bold text-indigo-600">${apt.confirmationCode}</p>
            <p class="text-xs text-gray-500 mt-1">Save this code to manage your appointment</p>
          </div>

          <div class="space-y-3">
            <div class="flex justify-between py-2 border-b">
              <span class="text-gray-600">Salon</span>
              <span class="font-medium text-gray-900">${apt.salonName}</span>
            </div>
            <div class="flex justify-between py-2 border-b">
              <span class="text-gray-600">Service</span>
              <span class="font-medium text-gray-900">${apt.serviceName}</span>
            </div>
            <div class="flex justify-between py-2 border-b">
              <span class="text-gray-600">Date</span>
              <span class="font-medium text-gray-900">${new Date(apt.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div class="flex justify-between py-2 border-b">
              <span class="text-gray-600">Time</span>
              <span class="font-medium text-gray-900">${apt.time}</span>
            </div>
            <div class="flex justify-between py-2 border-b">
              <span class="text-gray-600">Duration</span>
              <span class="font-medium text-gray-900">${apt.serviceDuration} minutes</span>
            </div>
            <div class="flex justify-between py-2">
              <span class="text-gray-600">Total</span>
              <span class="font-bold text-indigo-600 text-xl">$${apt.servicePrice}</span>
            </div>
          </div>
        </div>

        <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <p class="text-sm text-yellow-800">
            <strong>Important:</strong> A confirmation email has been sent to ${apt.customerEmail}
          </p>
        </div>

        <div class="flex gap-4">
          <button onclick="app.showManageBooking()"
            class="flex-1 bg-white border-2 border-indigo-600 text-indigo-600 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors">
            Manage Booking
          </button>
          <button onclick="app.startNewBooking()"
            class="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
            Book Another
          </button>
        </div>
      </div>
    `;
  }

  showManageBooking() {
    const container = document.getElementById('app-container');
    document.getElementById('progress-bar').innerHTML = '';

    container.innerHTML = `
      <div class="max-w-2xl mx-auto px-4 py-8">
        <h2 class="text-3xl font-bold text-gray-900 mb-8">Manage Your Booking</h2>

        <form onsubmit="app.lookupBooking(event)" class="mb-8">
          <label class="block text-sm font-medium text-gray-700 mb-2">Enter Confirmation Code</label>
          <div class="flex gap-3">
            <input type="text" id="lookup-code" required
              placeholder="e.g., ABC12345"
              class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent uppercase">
            <button type="submit"
              class="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
              Look Up
            </button>
          </div>
        </form>

        <div id="booking-details"></div>
      </div>
    `;
  }

  lookupBooking(event) {
    event.preventDefault();
    const code = document.getElementById('lookup-code').value.toUpperCase();
    const appointment = getAppointmentByCode(code);

    const detailsContainer = document.getElementById('booking-details');

    if (!appointment) {
      detailsContainer.innerHTML = `
        <div class="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
          No booking found with code: <strong>${code}</strong>
        </div>
      `;
      return;
    }

    if (appointment.status === 'cancelled') {
      detailsContainer.innerHTML = `
        <div class="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h3 class="text-xl font-bold text-gray-900 mb-4">Booking Cancelled</h3>
          <p class="text-gray-600">This appointment was cancelled on ${new Date(appointment.updatedAt || appointment.createdAt).toLocaleString()}</p>
        </div>
      `;
      return;
    }

    detailsContainer.innerHTML = `
      <div class="bg-white rounded-lg shadow-lg p-6">
        <h3 class="text-xl font-bold text-gray-900 mb-4">Booking Details</h3>

        <div class="space-y-3 mb-6">
          <div class="flex justify-between py-2 border-b">
            <span class="text-gray-600">Confirmation Code</span>
            <span class="font-medium text-indigo-600">${appointment.confirmationCode}</span>
          </div>
          <div class="flex justify-between py-2 border-b">
            <span class="text-gray-600">Salon</span>
            <span class="font-medium text-gray-900">${appointment.salonName}</span>
          </div>
          <div class="flex justify-between py-2 border-b">
            <span class="text-gray-600">Service</span>
            <span class="font-medium text-gray-900">${appointment.serviceName}</span>
          </div>
          <div class="flex justify-between py-2 border-b">
            <span class="text-gray-600">Date</span>
            <span class="font-medium text-gray-900">${new Date(appointment.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <div class="flex justify-between py-2 border-b">
            <span class="text-gray-600">Time</span>
            <span class="font-medium text-gray-900">${appointment.time}</span>
          </div>
          <div class="flex justify-between py-2">
            <span class="text-gray-600">Customer</span>
            <span class="font-medium text-gray-900">${appointment.customerName}</span>
          </div>
        </div>

        <div class="flex gap-4">
          <button onclick="app.showRescheduleForm('${appointment.confirmationCode}')"
            class="flex-1 bg-white border-2 border-indigo-600 text-indigo-600 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors">
            Reschedule
          </button>
          <button onclick="app.confirmCancellation('${appointment.confirmationCode}')"
            class="flex-1 bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors">
            Cancel Booking
          </button>
        </div>
      </div>
    `;
  }

  confirmCancellation(confirmationCode) {
    if (confirm('Are you sure you want to cancel this appointment? This action cannot be undone.')) {
      cancelAppointment(confirmationCode);
      alert('Your appointment has been cancelled successfully.');
      this.showManageBooking();
    }
  }

  showRescheduleForm(confirmationCode) {
    const appointment = getAppointmentByCode(confirmationCode);
    const today = new Date();
    const dates = [];
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date);
    }

    const detailsContainer = document.getElementById('booking-details');
    detailsContainer.innerHTML = `
      <div class="bg-white rounded-lg shadow-lg p-6">
        <h3 class="text-xl font-bold text-gray-900 mb-4">Reschedule Appointment</h3>

        <div class="mb-6">
          <h4 class="text-sm font-medium text-gray-700 mb-3">Select New Date</h4>
          <div class="grid grid-cols-4 gap-2">
            ${dates.map(date => {
              const dateStr = date.toISOString().split('T')[0];
              const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
              const dayNum = date.getDate();

              return `
                <button onclick="app.selectRescheduleDate('${confirmationCode}', '${dateStr}')"
                  class="reschedule-date-btn p-3 rounded-lg border-2 border-gray-300 hover:border-indigo-500 transition-colors">
                  <div class="text-xs text-gray-600">${dayName}</div>
                  <div class="text-lg font-bold text-gray-900">${dayNum}</div>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div id="reschedule-time-container"></div>

        <button onclick="app.lookupBooking(event)"
          class="mt-4 text-indigo-600 hover:text-indigo-800">
          ← Back to Details
        </button>
      </div>
    `;
  }

  selectRescheduleDate(confirmationCode, dateStr) {
    const appointment = getAppointmentByCode(confirmationCode);

    document.querySelectorAll('.reschedule-date-btn').forEach(btn => {
      btn.classList.remove('border-indigo-600', 'bg-indigo-50');
      btn.classList.add('border-gray-300');
    });
    event.target.closest('.reschedule-date-btn').classList.add('border-indigo-600', 'bg-indigo-50');
    event.target.closest('.reschedule-date-btn').classList.remove('border-gray-300');

    const timeContainer = document.getElementById('reschedule-time-container');
    timeContainer.innerHTML = `
      <div>
        <h4 class="text-sm font-medium text-gray-700 mb-3">Select New Time</h4>
        <div class="grid grid-cols-4 gap-2">
          ${timeSlots.map(time => {
            const available = isTimeSlotAvailable(appointment.salonId, dateStr, time);
            return `
              <button
                onclick="${available ? `app.submitReschedule('${confirmationCode}', '${dateStr}', '${time}')` : ''}"
                class="p-3 rounded-lg border-2 transition-colors font-semibold
                  ${!available ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed' :
                    'border-gray-300 hover:border-indigo-500 text-gray-900'}"
                ${!available ? 'disabled' : ''}>
                ${time}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  submitReschedule(confirmationCode, newDate, newTime) {
    rescheduleAppointment(confirmationCode, newDate, newTime);
    alert('Your appointment has been rescheduled successfully!');
    this.showManageBooking();

    setTimeout(() => {
      document.getElementById('lookup-code').value = confirmationCode;
      const form = document.querySelector('form');
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    }, 100);
  }

  renderAdminDashboard() {
    const container = document.getElementById('app-container');
    document.getElementById('progress-bar').innerHTML = '';

    const appointments = getAppointments();
    const confirmed = appointments.filter(a => a.status === 'confirmed');
    const cancelled = appointments.filter(a => a.status === 'cancelled');

    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 py-8">
        <h2 class="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div class="bg-white rounded-lg shadow-md p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-600 text-sm">Total Bookings</p>
                <p class="text-3xl font-bold text-gray-900">${appointments.length}</p>
              </div>
              <div class="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-md p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-600 text-sm">Confirmed</p>
                <p class="text-3xl font-bold text-green-600">${confirmed.length}</p>
              </div>
              <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-md p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-600 text-sm">Cancelled</p>
                <p class="text-3xl font-bold text-red-600">${cancelled.length}</p>
              </div>
              <div class="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-md overflow-hidden">
          <div class="px-6 py-4 border-b border-gray-200">
            <h3 class="text-xl font-bold text-gray-900">All Appointments</h3>
          </div>

          ${appointments.length === 0 ? `
            <div class="p-12 text-center text-gray-500">
              <svg class="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
              <p class="text-lg">No appointments yet</p>
            </div>
          ` : `
            <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Code</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Salon</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  ${appointments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map(apt => `
                    <tr class="hover:bg-gray-50">
                      <td class="px-6 py-4 whitespace-nowrap">
                        <span class="text-sm font-mono font-medium text-indigo-600">${apt.confirmationCode}</span>
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-sm font-medium text-gray-900">${apt.customerName}</div>
                        <div class="text-sm text-gray-500">${apt.customerEmail}</div>
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${apt.salonName}</td>
                      <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${apt.serviceName}</td>
                      <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-sm text-gray-900">${new Date(apt.date).toLocaleDateString()}</div>
                        <div class="text-sm text-gray-500">${apt.time}</div>
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap">
                        <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full
                          ${apt.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                          ${apt.status}
                        </span>
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">$${apt.servicePrice}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `}
        </div>
      </div>
    `;
  }

  goBack() {
    this.currentStep--;
    this.renderProgressBar();
    this.renderStep();
  }

  nextStep() {
    this.currentStep++;
    this.renderProgressBar();
    this.renderStep();
  }

  startNewBooking() {
    this.currentStep = 1;
    this.bookingData = {
      salon: null,
      service: null,
      date: null,
      time: null,
      customerName: "",
      customerEmail: "",
      customerPhone: "",
    };
    this.showCustomerView();
  }
}

window.app = new BookingApp();
