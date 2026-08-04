export const CITIES = [
  'New York (Manhattan CineMax)',
  'Los Angeles (Hollywood Dolby Studio)',
  'Chicago (Grand IMAX Arena)',
  'London (Piccadilly Filmhouse)',
  'Tokyo (Shinjuku CyberPlex)',
  'Mumbai (Iconic Central Multiplex)'
];

export const SCREENS = [
  {
    id: 'scr-1',
    name: 'Screen 1: IMAX 3D Dolby Atmos',
    type: 'IMAX 3D',
    isAC: true,
    acLabel: 'AC (Air-Conditioned)',
    environmentDescription: 'Climate Controlled (21°C), Laser 4K & Dolby Surround 7.1',
    sound: 'Dolby Atmos 7.1',
    seatsRows: ['A', 'B', 'C', 'D', 'E', 'F'],
    seatsCols: 10,
    badgeColor: 'from-cyan-500 to-blue-600',
    extraFee: 4
  },
  {
    id: 'scr-2',
    name: 'Screen 2: Grand Recliner Lounge',
    type: 'Dolby Cinema',
    isAC: true,
    acLabel: 'AC (Air-Conditioned)',
    environmentDescription: 'Full AC Recliner Experience with Ambient LED Lighting',
    sound: 'Spatial Audio 360',
    seatsRows: ['A', 'B', 'C', 'D', 'E'],
    seatsCols: 8,
    badgeColor: 'from-purple-500 to-pink-600',
    extraFee: 6
  },
  {
    id: 'scr-3',
    name: 'Screen 3: Classic CineHall (Non-AC)',
    type: 'Standard 2D',
    isAC: false,
    acLabel: 'Non-AC (Natural Ventilation)',
    environmentDescription: 'Classic Open Ventilation Hall with High-Capacity Ceiling Fans',
    sound: 'Digital Stereo 5.1',
    seatsRows: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
    seatsCols: 10,
    badgeColor: 'from-amber-500 to-orange-600',
    extraFee: 0
  },
  {
    id: 'scr-4',
    name: 'Screen 4: Executive Air-Conditioned Suite',
    type: 'VIP Gold Class',
    isAC: true,
    acLabel: 'AC (Air-Conditioned)',
    environmentDescription: 'Ultra-Comfort AC Suite with Heated Seats & Butler Service',
    sound: 'THX Certified Surround',
    seatsRows: ['A', 'B', 'C', 'D'],
    seatsCols: 8,
    badgeColor: 'from-emerald-500 to-teal-600',
    extraFee: 8
  }
];

export const SHOWTIMES = [
  '10:30 AM',
  '01:45 PM',
  '04:30 PM',
  '07:15 PM',
  '10:00 PM'
];

export const GENRES = ['All', 'Action', 'Sci-Fi', 'Thriller', 'Animation', 'Drama', 'Horror'];

export const MOVIES = [
  {
    id: 'm-1',
    title: 'Cyberpulse: Neon City 2099',
    genre: 'Sci-Fi',
    rating: 4.9,
    reviewsCount: '24.5k',
    duration: '2h 35m',
    ageRating: 'PG-13',
    language: 'English (Subbed)',
    releaseYear: 2026,
    director: 'Denis Villeneuve Jr.',
    cast: ['Ryan Gosling', 'Ana de Armas', 'Keanu Reeves'],
    description: 'In a rain-soaked futuristic metropolis, a rogue cyberpunk mercenary discovers a truth that threatens the line between human consciousness and synthetic AI.',
    poster: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1600&auto=format&fit=crop',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
    basePrice: 15,
    availableScreens: ['scr-1', 'scr-2', 'scr-3'],
    featured: true,
    tagline: 'The Future is Chromatic.'
  },
  {
    id: 'm-2',
    title: 'Shadow Realm: The Astral Ring',
    genre: 'Action',
    rating: 4.7,
    reviewsCount: '18.2k',
    duration: '2h 18m',
    ageRating: 'R',
    language: 'English',
    releaseYear: 2026,
    director: 'Chad Stahelski',
    cast: ['Hiroyuki Sanada', 'Donnie Yen', 'Florence Pugh'],
    description: 'An ancient order of martial shadow warriors emerge from hiding to defend the last sanctum against an invading extra-dimensional legion.',
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
    basePrice: 14,
    availableScreens: ['scr-1', 'scr-3', 'scr-4'],
    featured: true,
    tagline: 'Fight in the Shadows, Die in the Light.'
  },
  {
    id: 'm-3',
    title: 'Starlight Symphony & The Moon',
    genre: 'Animation',
    rating: 4.8,
    reviewsCount: '31.1k',
    duration: '1h 50m',
    ageRating: 'G',
    language: 'English / Japanese',
    releaseYear: 2026,
    director: 'Makoto Shinkai',
    cast: ['Aoi Yuki', 'Kamiki Ryunosuke', 'Zendaya'],
    description: 'A breathtaking animated journey of a young violinist who discovers her melodies can illuminate distant constellations and restore cosmic harmony.',
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
 basePrice: 12,
    availableScreens: ['scr-2', 'scr-3'],
    featured: false,
    tagline: 'Every Star Has a Song.'
  },
  {
    id: 'm-4',
    title: 'Apex Abyss: Deep Trench',
    genre: 'Thriller',
    rating: 4.5,
    reviewsCount: '12.8k',
    duration: '2h 05m',
    ageRating: 'PG-13',
    language: 'English',
    releaseYear: 2026,
    director: 'James Cameron',
    cast: ['Sam Worthington', 'Zoe Saldana', 'Sigourney Weaver'],
    description: 'Deep below the ocean floor, a deep-sea research station triggers a seismic breach that awakens leviathans thought extinct for millions of years.',
    poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
    basePrice: 16,
    availableScreens: ['scr-1', 'scr-4'],
    featured: false,
    tagline: 'Down Here, No One Hears You Breathe.'
  },
  {
    id: 'm-5',
    title: 'The Last Monarch of Verona',
    genre: 'Drama',
    rating: 4.6,
    reviewsCount: '9.4k',
    duration: '2h 40m',
    ageRating: 'PG-13',
    language: 'English / Italian',
    releaseYear: 2025,
    director: 'Ridley Scott',
    cast: ['Adam Driver', 'Lady Gaga', 'Jeremy Irons'],
    description: 'An opulent historical drama capturing the dramatic rise and betrayal within the royal dynasties of Renaissance Northern Italy.',
    poster: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1600&auto=format&fit=crop',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
    basePrice: 13,
    availableScreens: ['scr-2', 'scr-3', 'scr-4'],
    featured: false,
    tagline: 'Crowns are Forged in Blood.'
  },
  {
    id: 'm-6',
    title: 'Haunted Echoes: House 404',
    genre: 'Horror',
    rating: 4.4,
    reviewsCount: '15.9k',
    duration: '1h 45m',
    ageRating: 'R',
    language: 'English',
    releaseYear: 2026,
    director: 'James Wan',
    cast: ['Vera Farmiga', 'Patrick Wilson', 'Mia Goth'],
    description: 'A team of digital paranormal investigators check into a abandoned tech billionaire mansion where digital spirits haunt the smart devices.',
    poster: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
    basePrice: 14,
    availableScreens: ['scr-1', 'scr-3'],
    featured: false,
    tagline: 'Your Smart Home Wants You Dead.'
  }
];

export const SNACKS = [
  {
    id: 'snk-1',
    name: 'Caramel Butter Popcorn (Large)',
    category: 'Popcorn',
    price: 7,
    image: '🍿',
    description: 'Freshly popped warm golden kernels drizzled with rich butter & caramel.'
  },
  {
    id: 'snk-2',
    name: 'Cheesy Loaded Nachos',
    category: 'Snacks',
    price: 8,
    image: '🧀',
    description: 'Crispy corn tortilla chips served with warm melted jalapeno cheese dip.'
  },
  {
    id: 'snk-3',
    name: 'Cold Chilled Cola (750ml)',
    category: 'Beverage',
    price: 4,
    image: '🥤',
    description: 'Ice-cold carbonated beverage in a souvenir CineMax cup.'
  },
  {
    id: 'snk-4',
    name: 'Blockbuster Combo Deal',
    category: 'Combos',
    price: 15,
    image: '🎬',
    description: '1 Large Popcorn + 2 Cold Drinks + 1 Loaded Cheese Nachos.'
  }
];

export const SEAT_TIERS = {
  RECLINER: { name: 'AC Recliner Seat', multiplier: 1.4, code: 'R', color: 'bg-purple-600 border-purple-400' },
  PRIME: { name: 'AC Prime Seat', multiplier: 1.2, code: 'P', color: 'bg-blue-600 border-blue-400' },
  CLASSIC: { name: 'Standard Seat', multiplier: 1.0, code: 'C', color: 'bg-slate-700 border-slate-500' }
};

export const INITIAL_BOOKINGS = [
  {
    bookingNo: 'CP-2026-89412X',
    customerName: 'Alex Mercer',
    email: 'alex.mercer@example.com',
    phone: '+1 (555) 019-2834',
    movieTitle: 'Cyberpulse: Neon City 2099',
    poster: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop',
    screenName: 'Screen 1: IMAX 3D Dolby Atmos',
    isAC: true,
    acStatusText: 'AC (Air-Conditioned)',
    environmentDetails: 'Climate Controlled (21°C), Laser 4K & Dolby Surround 7.1',
    date: '2026-08-05',
    time: '07:15 PM',
    seats: ['A4', 'A5'],
    seatTypeDetails: 'AC Recliner Seats (Row A)',
    city: 'New York (Manhattan CineMax)',
    paymentMethod: 'Credit Card (**** 4821)',
    snackItems: [
      { name: 'Caramel Butter Popcorn (Large)', qty: 1, price: 7 },
      { name: 'Cold Chilled Cola (750ml)', qty: 2, price: 4 }
    ],
    pricing: {
      ticketsSubtotal: 38.00,
      snacksSubtotal: 15.00,
      convenienceFee: 3.50,
      tax: 4.28,
      totalAmount: 60.78
    },
    bookedAt: '2026-08-04T14:30:00Z'
  }
];
