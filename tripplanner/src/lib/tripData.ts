// Shared mock data for TripPlanner. Backend integration point: replace with API/database reads.

export type Destination = {
  id: string;
  name: string;
  country: string;
  image: string;
  alt: string;
  priceFrom: number;
  bestSeason: string;
  rating: number;
  reviews: number;
  category: 'Beach' | 'City' | 'Mountain' | 'Culture';
  tags: string[];
  blurb: string;
};

export const destinations: Destination[] = [
{
  id: 'dest-lisbon',
  name: 'Lisbon',
  country: 'Portugal',
  image: "https://images.unsplash.com/photo-1667636501958-7650ab08c675",
  alt: 'Yellow tram climbing a cobbled hill street in Lisbon with pastel buildings',
  priceFrom: 780,
  bestSeason: 'Apr – Jun',
  rating: 4.8,
  reviews: 2184,
  category: 'City',
  tags: ['Food', 'Walkable', 'Nightlife'],
  blurb: 'Tiled facades, custard tarts and sunset miradouros.'
},
{
  id: 'dest-kyoto',
  name: 'Kyoto',
  country: 'Japan',
  image: "https://images.unsplash.com/photo-1686346902253-c9da55aa336f",
  alt: 'Red torii gates lining a forested path at a Kyoto shrine',
  priceFrom: 1320,
  bestSeason: 'Mar – May',
  rating: 4.9,
  reviews: 3410,
  category: 'Culture',
  tags: ['Temples', 'Tea', 'Gardens'],
  blurb: 'Quiet temples, tea houses and lantern-lit alleys.'
},
{
  id: 'dest-amalfi',
  name: 'Amalfi Coast',
  country: 'Italy',
  image: "https://images.unsplash.com/photo-1652216275699-c1d5a30b7986",
  alt: 'Colorful cliffside village overlooking the Mediterranean on the Amalfi Coast',
  priceFrom: 1480,
  bestSeason: 'May – Sep',
  rating: 4.7,
  reviews: 1720,
  category: 'Beach',
  tags: ['Coastal', 'Romantic', 'Seafood'],
  blurb: 'Cliffside villages and lemon-scented ferry rides.'
},
{
  id: 'dest-banff',
  name: 'Banff',
  country: 'Canada',
  image: "https://images.unsplash.com/photo-1703902573403-0f9810dffd2a",
  alt: 'Turquoise glacial lake surrounded by snow-capped Canadian Rockies',
  priceFrom: 1150,
  bestSeason: 'Jun – Sep',
  rating: 4.8,
  reviews: 1385,
  category: 'Mountain',
  tags: ['Hiking', 'Lakes', 'Wildlife'],
  blurb: 'Glacier lakes, alpine trails and mountain lodges.'
},
{
  id: 'dest-bali',
  name: 'Ubud, Bali',
  country: 'Indonesia',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1519724f0-1773141710407.png",
  alt: 'Terraced green rice fields with palm trees in Ubud, Bali',
  priceFrom: 690,
  bestSeason: 'Apr – Oct',
  rating: 4.6,
  reviews: 2950,
  category: 'Culture',
  tags: ['Wellness', 'Rice terraces', 'Budget'],
  blurb: 'Rice terraces, wellness retreats and temple mornings.'
},
{
  id: 'dest-mexico',
  name: 'Mexico City',
  country: 'Mexico',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_17e60b7b9-1772891260905.png",
  alt: 'Colorful street in Mexico City with colonial buildings and a church tower',
  priceFrom: 640,
  bestSeason: 'Mar – May',
  rating: 4.7,
  reviews: 2240,
  category: 'City',
  tags: ['Street food', 'Art', 'Markets'],
  blurb: 'Taco crawls, muralists and Sunday markets.'
},
{
  id: 'dest-santorini',
  name: 'Santorini',
  country: 'Greece',
  image: "https://images.unsplash.com/photo-1662121783914-9ee843f21504",
  alt: 'White washed buildings with blue domes above the Aegean Sea in Santorini',
  priceFrom: 1390,
  bestSeason: 'May – Oct',
  rating: 4.6,
  reviews: 1960,
  category: 'Beach',
  tags: ['Sunsets', 'Romantic', 'Islands'],
  blurb: 'Whitewashed domes, caldera views and volcanic beaches.'
},
{
  id: 'dest-queenstown',
  name: 'Queenstown',
  country: 'New Zealand',
  image: "https://images.unsplash.com/photo-1609301751354-b1d4e7850f6f",
  alt: 'Mountains reflected in a calm lake near Queenstown New Zealand at dusk',
  priceFrom: 1620,
  bestSeason: 'Dec – Feb',
  rating: 4.9,
  reviews: 1130,
  category: 'Mountain',
  tags: ['Adventure', 'Scenic', 'Wine'],
  blurb: 'Bungee, lake cruises and alpine wine country.'
}];


export type TripStatus = 'Draft' | 'Planned' | 'Booked' | 'Completed';

export type Trip = {
  id: string;
  destination: string;
  country: string;
  image: string;
  alt: string;
  startDate: string;
  endDate: string;
  nights: number;
  travelers: number;
  budget: number;
  estimated: number;
  status: TripStatus;
  pace: 'Relaxed' | 'Balanced' | 'Packed';
  style: string;
  interests: string[];
  readiness: number;
  daysToGo: number | null;
  notes: string;
};

export const initialTrips: Trip[] = [
{
  id: 'trip-001',
  destination: 'Lisbon',
  country: 'Portugal',
  image: "https://images.unsplash.com/photo-1733777151865-1fb855e65e65",
  alt: 'Yellow tram on a steep Lisbon street lined with tiled buildings',
  startDate: 'Nov 14, 2026',
  endDate: 'Nov 20, 2026',
  nights: 6,
  travelers: 2,
  budget: 2400,
  estimated: 2187,
  status: 'Booked',
  pace: 'Balanced',
  style: 'Mid-range',
  interests: ['Food', 'History', 'Nightlife'],
  readiness: 92,
  daysToGo: 17,
  notes: 'Sintra day trip on Friday. Reserve Time Out Market lunch.'
},
{
  id: 'trip-002',
  destination: 'Kyoto',
  country: 'Japan',
  image: "https://images.unsplash.com/photo-1553796381-6a08b9937b14",
  alt: 'Red torii gates along a stone path in Kyoto',
  startDate: 'Mar 28, 2027',
  endDate: 'Apr 06, 2027',
  nights: 9,
  travelers: 2,
  budget: 3800,
  estimated: 4215,
  status: 'Planned',
  pace: 'Balanced',
  style: 'Comfort',
  interests: ['Temples', 'Food', 'Photography'],
  readiness: 64,
  daysToGo: 151,
  notes: 'Cherry blossom peak — hotels pricing above estimate.'
},
{
  id: 'trip-003',
  destination: 'Banff',
  country: 'Canada',
  image: "https://images.unsplash.com/photo-1692176048915-b4bbc02ee4ff",
  alt: 'Turquoise lake beneath jagged snowy peaks in Banff National Park',
  startDate: 'Jul 09, 2027',
  endDate: 'Jul 15, 2027',
  nights: 6,
  travelers: 4,
  budget: 5200,
  estimated: 4630,
  status: 'Draft',
  pace: 'Packed',
  style: 'Adventure',
  interests: ['Hiking', 'Wildlife', 'Photography'],
  readiness: 38,
  daysToGo: 254,
  notes: 'Need rental SUV quote and Lake Louise shuttle times.'
},
{
  id: 'trip-004',
  destination: 'Amalfi Coast',
  country: 'Italy',
  image: "https://images.unsplash.com/photo-1631220989759-50d282f48387",
  alt: 'Cliffside pastel houses stacked above the sea on the Amalfi Coast',
  startDate: 'Jun 02, 2027',
  endDate: 'Jun 08, 2027',
  nights: 6,
  travelers: 2,
  budget: 4100,
  estimated: 3890,
  status: 'Planned',
  pace: 'Relaxed',
  style: 'Luxury',
  interests: ['Beaches', 'Seafood', 'Romance'],
  readiness: 71,
  daysToGo: 217,
  notes: 'Anniversary trip. Book Positano dinner two months ahead.'
},
{
  id: 'trip-005',
  destination: 'Mexico City',
  country: 'Mexico',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_17e60b7b9-1772891260905.png",
  alt: 'Vibrant colonial street in Mexico City with a church in the background',
  startDate: 'Feb 11, 2026',
  endDate: 'Feb 16, 2026',
  nights: 5,
  travelers: 3,
  budget: 1900,
  estimated: 1744,
  status: 'Completed',
  pace: 'Balanced',
  style: 'Budget',
  interests: ['Street food', 'Art', 'Markets'],
  readiness: 100,
  daysToGo: null,
  notes: 'Loved Casa Azul. Skip Xochimilco on weekends.'
},
{
  id: 'trip-006',
  destination: 'Ubud, Bali',
  country: 'Indonesia',
  image: "https://images.unsplash.com/photo-1677123631118-cbc2d39dddd8",
  alt: 'Lush rice terraces cascading down a hillside in Ubud',
  startDate: 'Sep 20, 2027',
  endDate: 'Sep 30, 2027',
  nights: 10,
  travelers: 1,
  budget: 1800,
  estimated: 1520,
  status: 'Draft',
  pace: 'Relaxed',
  style: 'Budget',
  interests: ['Wellness', 'Temples', 'Cooking'],
  readiness: 22,
  daysToGo: 326,
  notes: 'Solo trip. Look at yoga retreat packages.'
},
{
  id: 'trip-007',
  destination: 'Santorini',
  country: 'Greece',
  image: "https://images.unsplash.com/photo-1504823956878-c6b5df020d49",
  alt: 'Blue domed churches on the cliffs of Santorini overlooking the sea',
  startDate: 'May 12, 2027',
  endDate: 'May 17, 2027',
  nights: 5,
  travelers: 2,
  budget: 3300,
  estimated: 3210,
  status: 'Booked',
  pace: 'Relaxed',
  style: 'Comfort',
  interests: ['Sunsets', 'Wine', 'Beaches'],
  readiness: 85,
  daysToGo: 196,
  notes: 'Oia sunset table confirmed. Ferry from Athens booked.'
}];


export const statusStyles: Record<TripStatus, string> = {
  Draft: 'bg-muted text-muted-foreground',
  Planned: 'bg-primary/10 text-primary',
  Booked: 'bg-success/10 text-success',
  Completed: 'bg-secondary text-secondary-foreground'
};

export type Activity = {
  id: string;
  time: string;
  title: string;
  category: 'Food' | 'Culture' | 'Outdoors' | 'Transit' | 'Leisure';
  duration: string;
  cost: number;
  note: string;
};

export type ItineraryDay = {
  id: string;
  day: number;
  date: string;
  theme: string;
  activities: Activity[];
};

export const sampleItinerary: ItineraryDay[] = [
{
  id: 'day-1',
  day: 1,
  date: 'Sat, Nov 14',
  theme: 'Arrival & Alfama',
  activities: [
  { id: 'd1-a1', time: '12:30', title: 'Check in at Casa do Barrio', category: 'Leisure', duration: '45 min', cost: 0, note: 'Early bag drop confirmed with host' },
  { id: 'd1-a2', time: '14:00', title: 'Lunch at Taberna da Rua das Flores', category: 'Food', duration: '1 h 30', cost: 46, note: 'Order the pica-pau and grilled sardines' },
  { id: 'd1-a3', time: '16:30', title: 'Alfama walking tour & São Jorge Castle', category: 'Culture', duration: '3 h', cost: 38, note: 'Castle closes 18:00 in winter' },
  { id: 'd1-a4', time: '20:00', title: 'Fado dinner at Clube de Fado', category: 'Food', duration: '2 h 30', cost: 112, note: 'Reserved table for two' }]

},
{
  id: 'day-2',
  day: 2,
  date: 'Sun, Nov 15',
  theme: 'Belém & River',
  activities: [
  { id: 'd2-a1', time: '09:00', title: 'Pastéis de Belém breakfast', category: 'Food', duration: '1 h', cost: 14, note: 'Arrive before 09:30 to skip the line' },
  { id: 'd2-a2', time: '10:30', title: 'Jerónimos Monastery & Belém Tower', category: 'Culture', duration: '3 h', cost: 36, note: 'Combined ticket saves €6' },
  { id: 'd2-a3', time: '14:30', title: 'LX Factory market & lunch', category: 'Leisure', duration: '2 h 30', cost: 52, note: 'Sunday market runs until 17:00' },
  { id: 'd2-a4', time: '18:30', title: 'Sunset sail on the Tagus', category: 'Outdoors', duration: '2 h', cost: 84, note: 'Welcome drink included' }]

},
{
  id: 'day-3',
  day: 3,
  date: 'Mon, Nov 16',
  theme: 'Sintra Day Trip',
  activities: [
  { id: 'd3-a1', time: '08:15', title: 'Train to Sintra from Rossio', category: 'Transit', duration: '40 min', cost: 12, note: 'Departs every 20 minutes' },
  { id: 'd3-a2', time: '09:30', title: 'Pena Palace guided visit', category: 'Culture', duration: '2 h 30', cost: 68, note: 'Timed entry 09:45' },
  { id: 'd3-a3', time: '13:00', title: 'Lunch in Sintra village', category: 'Food', duration: '1 h 15', cost: 58, note: 'Try the travesseiros pastry' },
  { id: 'd3-a4', time: '15:00', title: 'Quinta da Regaleira gardens', category: 'Outdoors', duration: '2 h 30', cost: 34, note: 'Bring grippy shoes for the initiation well' }]

},
{
  id: 'day-4',
  day: 4,
  date: 'Tue, Nov 17',
  theme: 'Bairro Alto & Baixa',
  activities: [
  { id: 'd4-a1', time: '10:00', title: 'Tile Museum (Museu do Azulejo)', category: 'Culture', duration: '2 h', cost: 22, note: 'Café in the cloister is worth a stop' },
  { id: 'd4-a2', time: '13:00', title: 'Time Out Market tasting lunch', category: 'Food', duration: '1 h 45', cost: 64, note: 'Split dishes across three stalls' },
  { id: 'd4-a3', time: '16:00', title: 'Tram 28 & Miradouro da Graça', category: 'Leisure', duration: '2 h', cost: 18, note: 'Ride before 11:00 or after 16:00 to avoid crowds' },
  { id: 'd4-a4', time: '21:00', title: 'Bairro Alto bar crawl', category: 'Food', duration: '3 h', cost: 96, note: 'Start at Park rooftop' }]

},
{
  id: 'day-5',
  day: 5,
  date: 'Wed, Nov 18',
  theme: 'Cascais Coast',
  activities: [
  { id: 'd5-a1', time: '09:30', title: 'Train to Cascais', category: 'Transit', duration: '40 min', cost: 10, note: 'Sit on the sea side' },
  { id: 'd5-a2', time: '11:00', title: 'Boca do Inferno cliff walk', category: 'Outdoors', duration: '1 h 30', cost: 0, note: 'Free; windy so bring a layer' },
  { id: 'd5-a3', time: '13:30', title: 'Seafood lunch at Mar do Inferno', category: 'Food', duration: '1 h 45', cost: 118, note: 'Reserve the terrace table' },
  { id: 'd5-a4', time: '16:30', title: 'Guincho beach sunset', category: 'Leisure', duration: '2 h', cost: 0, note: 'Take the 405 bus from Cascais' }]

}];


export type Hotel = {
  id: string;
  name: string;
  area: string;
  image: string;
  alt: string;
  rating: number;
  reviews: number;
  nightly: number;
  perks: string[];
  tag: string;
};

export const sampleHotels: Hotel[] = [
{
  id: 'hotel-001',
  name: 'Casa do Barrio Boutique',
  area: 'Alfama',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c89cefbc-1773213126262.png",
  alt: 'Boutique hotel room with white linens and a window overlooking old town rooftops',
  rating: 4.7,
  reviews: 842,
  nightly: 148,
  perks: ['Breakfast included', 'Rooftop terrace', 'Free cancellation'],
  tag: 'Best value'
},
{
  id: 'hotel-002',
  name: 'Memmo Príncipe Real',
  area: 'Príncipe Real',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_135989ca4-1771897944922.png",
  alt: 'Elegant hotel exterior at dusk with warm lit windows and a tiled facade',
  rating: 4.9,
  reviews: 1276,
  nightly: 236,
  perks: ['Infinity pool', 'Spa access', 'Late checkout'],
  tag: 'Top rated'
},
{
  id: 'hotel-003',
  name: 'Lisboa Pure Hostel & Suites',
  area: 'Baixa',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_10a0f4ace-1767530147750.png",
  alt: 'Bright modern private room with wooden floors and large windows in a city hotel',
  rating: 4.4,
  reviews: 2013,
  nightly: 92,
  perks: ['Private rooms', 'Metro 2 min', 'Shared kitchen'],
  tag: 'Lowest price'
}];


export const destinationOptions = [
'Lisbon, Portugal',
'Kyoto, Japan',
'Amalfi Coast, Italy',
'Banff, Canada',
'Ubud, Bali',
'Mexico City, Mexico',
'Santorini, Greece',
'Queenstown, New Zealand'];


export const interestOptions = [
'Food',
'Culture',
'Nature',
'Nightlife',
'Beaches',
'Adventure',
'Wellness',
'Photography'];