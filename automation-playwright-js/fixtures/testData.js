// Central place for all test accounts and route data. global-setup.js creates these in the test DB.
const users = {
  admin:         { name: 'Admin',            email: 'admin@test.lk',      password: 'Admin123' },
  passenger:     { name: 'Test Passenger',   email: 'passenger@test.lk',  password: 'Pass1234', phone: '0712345678' },
  driver:        { name: 'Test Driver',      email: 'driver@test.lk',     password: 'Pass1234', phone: '0711111111' },
  newDriver:     { name: 'New Driver',       email: 'newdriver@test.lk',  password: 'Pass1234', phone: '0722222222' },
  activeDriver:  { name: 'Active Driver',    email: 'active@test.lk',     password: 'Pass1234', phone: '0733333333' },
  pendingDriver: { name: 'Pending Driver',   email: 'pending@test.lk',    password: 'Pass1234', phone: '0744444444' },
  rejectedDriver:{ name: 'Rejected Driver',  email: 'rejected@test.lk',   password: 'Pass1234', phone: '0755555555' },
  toApprove:     { name: 'Approve Me',       email: 'toapprove@test.lk',  password: 'Pass1234', phone: '0766666666' },
  toReject:      { name: 'Reject Me',        email: 'toreject@test.lk',   password: 'Pass1234', phone: '0777777777' },
};

const stops = {
  kandy:      { stop_name: 'Kandy',      latitude: 7.2906, longitude: 80.6337 },
  kegalle:    { stop_name: 'Kegalle',    latitude: 7.2513, longitude: 80.3464 },
  colombo:    { stop_name: 'Colombo',    latitude: 6.9271, longitude: 79.8612 },
  kalutara:   { stop_name: 'Kalutara',   latitude: 6.5854, longitude: 79.9607 },
  galle:      { stop_name: 'Galle',      latitude: 6.0535, longitude: 80.2210 },
  kurunegala: { stop_name: 'Kurunegala', latitude: 7.4863, longitude: 80.3623 },
};

const routes = {
  kandyColombo: {
    origin: 'Kandy', destination: 'Colombo', route_name: 'Kandy - Colombo Express',
    stops: [{ ...stops.kandy, offset_minutes: 0 }, { ...stops.kegalle, offset_minutes: 45 }, { ...stops.colombo, offset_minutes: 150 }],
  },
  colomboGalle: {
    origin: 'Colombo', destination: 'Galle', route_name: 'Colombo - Galle Coastal',
    stops: [{ ...stops.colombo, offset_minutes: 0 }, { ...stops.kalutara, offset_minutes: 45 }, { ...stops.galle, offset_minutes: 120 }],
  },
  pendingOne: {
    origin: 'Colombo', destination: 'Kurunegala', route_name: 'Pending Test Route',
    stops: [{ ...stops.colombo, offset_minutes: 0 }, { ...stops.kurunegala, offset_minutes: 90 }],
  },
  pendingTwo: {
    origin: 'Colombo', destination: 'Kurunegala', route_name: 'Reject Test Route',
    stops: [{ ...stops.colombo, offset_minutes: 0 }, { ...stops.kurunegala, offset_minutes: 95 }],
  },
};

const buses = {
  driver:       { bus_number: 'TEST-DRV-1', type: 'Ordinary',     capacity: 54, average_speed: 40 },
  activeDriver: { bus_number: 'TEST-ACT-1', type: 'AC Express',   capacity: 45, average_speed: 60 },
  newDriver:    { bus_number: 'NEW-1234',   type: 'Semi-Luxury',  capacity: 50 },
};

module.exports = { users, stops, routes, buses };
