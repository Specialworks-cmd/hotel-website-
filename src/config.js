const address = 'Plot 1, Ediene Ikot Obio Imo, Opposite Police Station, Uyo, Akwa Ibom State, Nigeria.';
const message = 'Hello, I would like to make an enquiry about Primenest Suites Services and your available accommodation.';

export const hotel = {
  name: 'PRIMENEST SUITES SERVICES',
  tagline: 'Your Comfort, Our Priority',
  address,
  phone: '+2349034150588',
  emails: ['Pauleyo007@gmail.com', 'donzimex@gmail.com'],
  whatsapp: `https://wa.me/2349034150588?text=${encodeURIComponent(message)}`,
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
};
