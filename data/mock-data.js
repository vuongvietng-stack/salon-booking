export const salons = [
  {
    id: 1,
    name: "Luxe Hair Studio",
    address: "123 Main St, Downtown",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop",
  },
  {
    id: 2,
    name: "Urban Cuts",
    address: "456 Park Ave, Midtown",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&h=300&fit=crop",
  },
  {
    id: 3,
    name: "Glamour Lounge",
    address: "789 Oak Rd, Uptown",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=400&h=300&fit=crop",
  },
];

export const services = [
  {
    id: 1,
    name: "Women's Haircut",
    duration: 45,
    price: 65,
    description: "Cut, wash & style",
  },
  {
    id: 2,
    name: "Men's Haircut",
    duration: 30,
    price: 45,
    description: "Cut, wash & style",
  },
  {
    id: 3,
    name: "Hair Coloring",
    duration: 120,
    price: 150,
    description: "Full color treatment",
  },
  {
    id: 4,
    name: "Highlights",
    duration: 90,
    price: 120,
    description: "Partial or full highlights",
  },
  {
    id: 5,
    name: "Blowout",
    duration: 30,
    price: 40,
    description: "Professional blow dry & style",
  },
  {
    id: 6,
    name: "Hair Treatment",
    duration: 60,
    price: 80,
    description: "Deep conditioning treatment",
  },
];

export const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
];

let appointments = [];
let nextAppointmentId = 1;

export function getAppointments() {
  return appointments;
}

export function createAppointment(appointmentData) {
  const appointment = {
    id: nextAppointmentId++,
    ...appointmentData,
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };
  appointments.push(appointment);
  return appointment;
}

export function getAppointmentByCode(confirmationCode) {
  return appointments.find(apt => apt.confirmationCode === confirmationCode);
}

export function cancelAppointment(confirmationCode) {
  const appointment = getAppointmentByCode(confirmationCode);
  if (appointment) {
    appointment.status = "cancelled";
    return true;
  }
  return false;
}

export function rescheduleAppointment(confirmationCode, newDate, newTime) {
  const appointment = getAppointmentByCode(confirmationCode);
  if (appointment) {
    appointment.date = newDate;
    appointment.time = newTime;
    appointment.updatedAt = new Date().toISOString();
    return true;
  }
  return false;
}

export function generateConfirmationCode() {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
}

export function isTimeSlotAvailable(salonId, date, time) {
  const conflictingAppointments = appointments.filter(
    apt => apt.salonId === salonId &&
           apt.date === date &&
           apt.time === time &&
           apt.status === "confirmed"
  );
  return conflictingAppointments.length === 0;
}
