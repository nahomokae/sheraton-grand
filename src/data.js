export const TAX_RATE = 0.12
export const PROMOS = ['LONGER', 'SUITE15', 'FAMILY', 'POINTS2X']

export const ROOMS = [
  { id: 'deluxe-king', name: 'Deluxe Room · King', size: 38, bed: 'King bed', occupancy: 2, rate: 289, seed: 'sheraton-deluxe-king', tag: 'Most booked', perks: ['Marble rain-shower bath', '55" smart TV', 'Marina glimpses', 'Pillow menu'] },
  { id: 'deluxe-twin', name: 'Deluxe Room · Twin', size: 38, bed: 'Two queens', occupancy: 3, rate: 289, seed: 'sheraton-deluxe-twin', tag: null, perks: ['Connecting rooms available', 'Work desk', 'Blackout drapes', 'Evening turndown'] },
  { id: 'executive-corner', name: 'Executive Corner Room', size: 46, bed: 'King bed', occupancy: 2, rate: 349, seed: 'sheraton-executive-corner', tag: 'Best value', perks: ['Wraparound windows', 'Nespresso & tea atelier', 'Deep soaking tub', 'Late check-out priority'] },
  { id: 'premium-suite', name: 'Premium Suite', size: 62, bed: 'King + lounge', occupancy: 3, rate: 459, seed: 'sheraton-premium-suite', tag: null, perks: ['Separate living room', 'Dining for four', 'Walk-in wardrobe', 'Champagne on arrival'] },
  { id: 'club-suite', name: 'Club Suite · Lounge Access', size: 68, bed: 'King bed', occupancy: 3, rate: 549, seed: 'sheraton-club-suite', tag: 'Lounge access', perks: ['Club Lounge, Level 32', 'Five daily food presentations', 'Private check-in', 'Pressing on arrival'] },
  { id: 'presidential', name: 'Presidential Suite', size: 210, bed: 'King + 2 bedrooms', occupancy: 6, rate: 2400, seed: 'sheraton-presidential-suite', tag: 'Signature', perks: ['Butler service', 'Private terrace & plunge pool', 'Grand piano', 'Chauffeured house car'] },
]

export const ADDONS = [
  { id: 'breakfast', name: 'Veranda Breakfast', desc: 'Daily buffet, all guests, all mornings', price: 96 },
  { id: 'spa', name: 'Shine Spa Credit', desc: 'AED-value credit toward any ritual', price: 120 },
  { id: 'transfer', name: 'Airport Chauffeur', desc: 'Meet & greet, luxury sedan, one way', price: 58 },
  { id: 'late', name: 'Late Check-out · 18:00', desc: 'Keep the room until evening', price: 45 },
]

export const OFFERS = [
  { id: 'longer', code: 'LONGER', save: 'SAVE 33%', title: 'Stay 3, Pay 2', seed: 'offer-longer-stay', blurb: 'Long mornings, late evenings, one night on us. The marina is patient — you should be too.', bullets: ['Third night complimentary', 'Daily breakfast for two', 'Flexible dates through the season'] },
  { id: 'suite', code: 'SUITE15', save: 'SUITE PERKS', title: 'The Suite Escape', seed: 'offer-suite-escape', blurb: 'A suite, a bottle of something cold, and nowhere you need to be.', bullets: ['15% off all suites', 'Champagne & strawberries on arrival', 'Guaranteed 15:00 late check-out'] },
  // FIX APPLIED HERE: Changed "Children's" to "Children’s" (typographic apostrophe)
  { id: 'family', code: 'FAMILY', save: 'KIDS STAY FREE', title: 'Family Weekends', seed: 'offer-family-weekend', blurb: 'Two under twelve stay and eat free, while the Kids Club handles the important business of fun.', bullets: ['Kids Club access included', 'Children’s amenity on arrival', 'Family pool hour, 16:00 daily'] },
  { id: 'points', code: 'POINTS2X', save: '2× POINTS', title: 'Points Accelerator', seed: 'offer-bonvoy-points', blurb: 'Every dollar doubles on your Marriott Bonvoy® ledger. Redeem sooner, travel further.', bullets: ['Double points on room & spend', 'Elite night credit as usual', 'Book direct, always best rate'] },
]

export const AMENITIES = [
  { icon: 'pool', name: 'Infinity Pool', hours: '06:00 – 22:00', desc: '25 metres of still water hanging over the marina, with heated lap lane, sun deck and poolside dining.' },
  { icon: 'spa', name: 'Shine Spa', hours: '10:00 – 22:00', desc: 'Seven treatment rooms, hammam, cold plunge and a relaxation terrace facing the open sea.' },
  { icon: 'gym', name: 'Sheraton Fitness', hours: 'Open 24 / 7', desc: 'Technogym floor with personal trainers on request, yoga deck at sunrise, towels always warm.' },
  { icon: 'lounge', name: 'Sheraton Club Lounge', hours: '06:30 – 23:00', desc: 'Level 32. Five food presentations a day, a quiet library corner and the best sunset seat in the house.' },
  { icon: 'kids', name: 'Kids Club', hours: '09:00 – 18:00', desc: 'Ages 4–12. Craft afternoons, treasure hunts across the promenade, and a very serious Lego department.' },
  { icon: 'business', name: 'Business Centre', hours: 'Open 24 / 7', desc: 'Private work suites, same-hour printing and a boardroom for eight with video conferencing.' },
  { icon: 'car', name: 'Valet & EV Charging', hours: 'Open 24 / 7', desc: 'Complimentary valet for guests, with eight fast-charging bays tucked into the basement.' },
  { icon: 'bell', name: 'Concierge Desk', hours: 'Open 24 / 7', desc: 'Cléfs d’Or-trained team. Dinner reservations, dhow charters, last-minute miracles.' },
]

export const DINING = [
  { name: 'Veranda', cuisine: 'All-day dining', hours: '06:30 – 23:00', dress: 'SMART CASUAL', seed: 'sheraton-veranda-restaurant', desc: 'Live-fire stations, a patisserie counter the length of the room, and breakfast that runs long into the morning.' },
  { name: 'Kaiseki', cuisine: 'Japanese omakase', hours: '18:00 – 23:30', dress: 'EVENING', seed: 'sheraton-kaiseki-omakase', desc: 'Twelve seats at the hinoki counter. Fish flown in before sunset, sake poured by a very patient master.' },
  { name: 'Cloud Nine', cuisine: 'Rooftop grill & bar', hours: '16:00 – 01:00', dress: 'SMART CASUAL', seed: 'sheraton-cloudnine-rooftop', desc: 'Level 42. Dry-aged cuts, oysters on ice, and the whole city lighting up beneath your table.' },
  { name: 'The Atrium', cuisine: 'Lobby lounge & patisserie', hours: '08:00 – 22:00', dress: 'RELAXED', seed: 'sheraton-atrium-lounge', desc: 'Coffee under the 20-metre ceiling, afternoon tea at four, and live piano from Thursday on.' },
]

export const EVENT_SPACES = [
  { name: 'The Grand Ballroom', size: '980 m²', capacity: 'Up to 720 guests' },
  { name: 'Skyline Terrace', size: '420 m²', capacity: 'Up to 260 guests' },
  { name: 'Boardrooms × 6', size: '35 – 140 m²', capacity: '12 – 40 delegates' },
]

export const GALLERY = [
  { seed: 'sheraton-atrium-day', w: 800, h: 1000, caption: 'The Atrium at first light' },
  { seed: 'sheraton-pool-dusk', w: 900, h: 640, caption: 'Infinity pool, 7:42 pm' },
  { seed: 'sheraton-suite-bedroom', w: 800, h: 620, caption: 'Premium Suite bedroom' },
  { seed: 'sheraton-cloud-nine', w: 800, h: 1050, caption: 'Cloud Nine, Level 42' },
  { seed: 'sheraton-shine-spa', w: 800, h: 600, caption: 'Shine Spa hammam' },
  { seed: 'sheraton-ballroom-gala', w: 900, h: 620, caption: 'Grand Ballroom, gala setup' },
  { seed: 'sheraton-facade-night', w: 800, h: 1100, caption: 'The tower after dark' },
  { seed: 'sheraton-breakfast-spread', w: 800, h: 640, caption: 'Veranda breakfast' },
  { seed: 'sheraton-marina-view', w: 900, h: 600, caption: 'Marina from Level 32' },
  { seed: 'sheraton-club-lounge', w: 800, h: 640, caption: 'Club Lounge at dusk' },
]

export const TESTIMONIALS = [
  { name: 'Amira K.', from: 'Riyadh', rating: 5, text: 'Check-in took ninety seconds and the Club Lounge team knew our coffee order by the second morning. This is what grand is supposed to feel like.' },
  { name: 'Daniel & June', from: 'Singapore', rating: 5, text: 'We married on the Skyline Terrace. Rain was forecast; the team rebuilt the entire evening indoors in forty minutes and never once looked worried.' },
  { name: 'Marco T.', from: 'Milan', rating: 5, text: 'Twelve seats at Kaiseki are worth the flight alone. I extended my stay twice. My office was not thrilled; I was.' },
  { name: 'Priya S.', from: 'Mumbai', rating: 4, text: 'The kids club quietly became the highlight of our holiday — for the children and, honestly, for us. Pool hour at four is sacred.' },
  { name: 'Hélène R.', from: 'Paris', rating: 5, text: 'A suite on 38, sunrise over the marina, breakfast that arrived exactly as ordered. Bonvoy platinum has never felt so earned.' },
]

export const FAQS = [
  { q: 'What are check-in and check-out times?', a: 'Check-in from 15:00, check-out by 12:00. Early arrival and late departure are arranged subject to availability — Club guests and Bonvoy elites enjoy priority.' },
  { q: 'When is breakfast served?', a: 'Veranda serves breakfast 06:30–11:00 on weekdays and until 11:30 on weekends. In-room dining is available around the clock.' },
  { q: 'Do you arrange airport transfers?', a: 'Yes — chauffeur service is AED 220 per way in a luxury sedan. Share your flight number and we will track your landing and meet you at arrivals.' },
  { q: 'Can I earn Marriott Bonvoy® points?', a: 'Absolutely. Every qualifying stay earns points and elite-night credit. Add your membership number during booking or at check-in.' },
  { q: 'What is the cancellation policy?', a: 'Direct bookings cancel free of charge until 48 hours before arrival. Within 48 hours, the first night is charged.' },
  { q: 'Is parking complimentary?', a: 'Valet parking is complimentary for registered guests, and the basement offers eight EV fast-charging bays.' },
  { q: 'Are pets welcome?', a: 'We are not a pet-friendly property, but our concierge happily arranges trusted nearby boarding for longer stays.' },
]

export const STATS = [
  { to: 486, suffix: '', label: 'Rooms & suites' },
  { to: 42, suffix: '', label: 'Floors above the marina' },
  { to: 38, suffix: '', label: 'Years of grand hospitality' },
  { to: 98, suffix: '%', label: 'Guests who would return' },
]

export const DISTANCES = [
  { place: 'International Airport', time: '24 min by car' },
  { place: 'Marina Bay Metro', time: '3 min walk' },
  { place: 'Convention Centre', time: '1.1 km' },
  { place: 'Old Town Souk', time: '2.4 km' },
  { place: 'Championship Golf Links', time: '18 min by car' },
]