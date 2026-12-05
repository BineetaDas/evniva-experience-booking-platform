import type { Activity } from "../../types/interfaces/user/activity";
import kayakingImage from "../../assets/images/kayaking.jpg";

export const activities: Activity[] = [
  {
    id: 1,
    title: "Sunrise Kayaking Experience",
    category: "Adventure",
    rating: 4.8,
    duration: "2 Hours",
    language: "English, Bengali",
    participants: "1–8 People",
    ageLimit: "12+ Years",
    location: "Kolkata",
    price: 799,
    image: kayakingImage,
    badge: "Popular",
    description: "Enjoy a peaceful kayaking experience during sunrise.",
    detailsDescription:
      "Experience a peaceful sunrise as you paddle through calm waters. Enjoy beautiful natural views, fresh morning air and a refreshing escape from the busy city. This guided kayaking session is perfect for adventure lovers and anyone looking to try something new.",
    highlights: [
      "Paddle through peaceful waters during sunrise.",
      "Enjoy beautiful natural surroundings.",
      "Suitable for small groups.",
      "A refreshing outdoor adventure.",
    ],
    extraDetails: [
      {
        label: "What to Bring",
        value: "Extra clothes, towel and waterproof bag",
      },
      {
        label: "Weather",
        value: "Subject to weather conditions",
      },
    ],
    date: "22 November 2026",
    availability: "available",
  },
  {
    id: 2,
    title: "Pottery Making Workshop",
    category: "Creative Workshops",
    rating: 4.7,
    duration: "3 Hours",
    language: "English, Hindi",
    participants: "1–12 People",
    ageLimit: "8+ Years",
    location: "Mumbai",
    price: 999,
    image:
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=900&q=85",
    badge: "Trending",
    description: "Explore your creativity with a hands-on pottery workshop.",
    detailsDescription:
      "Discover your creative side in this hands-on pottery workshop. Learn basic pottery techniques, shape your own creations and enjoy a relaxing artistic experience with guidance throughout the session.",
    highlights: [
      "Learn basic pottery-making techniques.",
      "Create your own pottery piece.",
      "Enjoy a hands-on creative session.",
      "Suitable for beginners.",
    ],
    extraDetails: [
      {
        label: "What to Bring",
        value: "Apron and comfortable clothes",
      },
    ],
    date: "25 November 2026",
    availability: "available",
  },
  {
    id: 3,
    title: "Mountain Trekking Adventure",
    category: "Adventure",
    rating: 4.9,
    duration: "Full Day",
    language: "English, Hindi",
    participants: "2–10 People",
    ageLimit: "16+ Years",
    location: "Darjeeling",
    price: 1499,
    image:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=85",
    badge: "Top Rated",
    description: "Discover scenic mountain trails and beautiful landscapes.",
    detailsDescription:
      "Explore scenic mountain trails surrounded by breathtaking landscapes. Enjoy an adventurous trek, discover beautiful viewpoints and experience the beauty of nature along the way. A memorable outdoor escape for adventure enthusiasts.",
    highlights: [
      "Explore scenic mountain trails.",
      "Enjoy breathtaking viewpoints.",
      "Experience an exciting outdoor adventure.",
      "Discover beautiful natural landscapes.",
    ],
    extraDetails: [
      {
        label: "What to Bring",
        value: "Trekking shoes, water bottle and backpack",
      },
      {
        label: "Weather",
        value: "Subject to weather conditions",
      },
    ],
    date: "28 November 2026",
    availability: "few-left",
  },
  {
    id: 4,
    title: "Luxury Spa & Wellness Retreat",
    category: "Wellness",
    rating: 4.6,
    duration: "2 Hours",
    language: "English, Hindi",
    participants: "1–2 People",
    ageLimit: "18+ Years",
    location: "Bengaluru",
    price: 1299,
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=85",
    description: "Relax and refresh with a rejuvenating spa experience.",
    detailsDescription:
      "Escape your daily routine with a relaxing wellness retreat. Enjoy soothing treatments, peaceful surroundings and a refreshing experience designed to help you unwind, recharge and take a little time for yourself.",
    highlights: [
      "Enjoy relaxing spa treatments.",
      "Unwind in peaceful surroundings.",
      "Refresh your mind and body.",
      "Take a break from your daily routine.",
    ],
    extraDetails: [
      {
        label: "What to Bring",
        value: "Personal essentials and comfortable clothes",
      },
    ],
    date: "30 November 2026",
    availability: "available",
  },
  {
    id: 5,
    title: "Go Karting Racing Experience",
    category: "Fun & Recreation",
    rating: 4.8,
    duration: "1 Hour",
    language: "English, Hindi",
    participants: "1–2 People",
    ageLimit: "12+ Years",
    location: "Delhi",
    price: 599,
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=85",
    badge: "Popular",
    description: "Experience thrilling racing moments on a professional track.",
    detailsDescription:
      "Feel the excitement of racing on a professional go-kart track. Challenge your friends, test your driving skills and enjoy an action-packed experience filled with speed, competition and fun.",
    highlights: [
      "Race on a professional track.",
      "Enjoy thrilling driving moments.",
      "Challenge your friends.",
      "Experience an exciting racing adventure.",
    ],
    extraDetails: [
      {
        label: "What to Bring",
        value: "Closed-toe shoes and comfortable clothes",
      },
    ],
    date: "2 December 2026",
    availability: "few-left",
  },
  {
    id: 6,
    title: "Street Photography Walk",
    category: "Creative Workshops",
    rating: 4.5,
    duration: "3 Hours",
    language: "English, Bengali",
    participants: "1–10 People",
    ageLimit: "16+ Years",
    location: "Kolkata",
    price: 499,
    image:
      "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=900&q=85",
    description:
      "Capture the stories and culture of the city through photography.",
    detailsDescription:
      "Explore the streets through your camera lens. Capture everyday stories, discover interesting locations and learn photography techniques during this guided walk. Perfect for photography enthusiasts who enjoy exploring urban culture.",
    highlights: [
      "Explore interesting city locations.",
      "Capture everyday street moments.",
      "Learn practical photography techniques.",
      "Discover urban culture through your lens.",
    ],
    extraDetails: [
      {
        label: "What to Bring",
        value: "Camera, extra battery and comfortable shoes",
      },
      {
        label: "Weather",
        value: "Subject to weather conditions",
      },
    ],
    date: "5 December 2026",
    availability: "available",
  },
  {
    id: 7,
    title: "Scuba Diving Experience",
    category: "Adventure",
    rating: 4.9,
    duration: "Half Day",
    language: "English, Hindi",
    participants: "1–6 People",
    ageLimit: "18+ Years",
    location: "Goa",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=85",
    badge: "Trending",
    description:
      "Explore the underwater world with a guided diving experience.",
    detailsDescription:
      "Discover the fascinating underwater world with a guided scuba diving experience. Explore marine surroundings, observe colourful aquatic life and enjoy an unforgettable adventure beneath the surface.",
    highlights: [
      "Explore the underwater world.",
      "Discover fascinating marine life.",
      "Enjoy a guided diving session.",
      "Experience an unforgettable aquatic adventure.",
    ],
    extraDetails: [
      {
        label: "What to Bring",
        value: "Swimwear, towel and extra clothes",
      },
      {
        label: "Weather",
        value: "Subject to weather and sea conditions",
      },
    ],
    date: "8 December 2026",
    availability: "available",
  },
  {
    id: 8,
    title: "Yoga & Meditation Session",
    category: "Wellness",
    rating: 4.7,
    duration: "1 Hour",
    language: "English, Hindi",
    participants: "1–20 People",
    ageLimit: "16+ Years",
    location: "Pune",
    price: 399,
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=85",
    description: "Find balance through a calming yoga and meditation session.",
    detailsDescription:
      "Reconnect with yourself through a calming yoga and meditation session. Practice mindful movements, breathing techniques and relaxation in a peaceful environment. A refreshing experience for both beginners and regular practitioners.",
    highlights: [
      "Practice mindful yoga movements.",
      "Learn breathing and relaxation techniques.",
      "Enjoy a peaceful environment.",
      "Suitable for beginners and regular practitioners.",
    ],
    extraDetails: [
      {
        label: "What to Bring",
        value: "Yoga mat and comfortable workout clothes",
      },
    ],
    date: "10 December 2026",
    availability: "available",
  },
  {
    id: 9,
    title: "Theme Park Adventure",
    category: "Fun & Recreation",
    rating: 4.6,
    duration: "Full Day",
    language: "English, Hindi",
    participants: "1–10 People",
    ageLimit: "3+ Years",
    location: "Hyderabad",
    price: 1199,
    image:
      "https://images.unsplash.com/photo-1513883049090-d0b7439799bf?auto=format&fit=crop&w=900&q=85",
    badge: "Popular",
    description: "Enjoy exciting rides, attractions and entertainment.",
    detailsDescription:
      "Enjoy an exciting day filled with thrilling rides, fun attractions and entertainment. Explore different themed zones, experience exciting activities and make memorable moments with friends and family.",
    highlights: [
      "Enjoy exciting amusement rides.",
      "Explore different themed attractions.",
      "Spend a fun-filled day with family.",
      "Experience entertainment for all ages.",
    ],
    extraDetails: [
      {
        label: "What to Bring",
        value: "Comfortable shoes, sunscreen and water bottle",
      },
      {
        label: "Weather",
        value: "Subject to weather conditions",
      },
    ],
    date: "12 December 2026",
    availability: "sold-out",
  },
  {
    id: 10,
    title: "Coffee Brewing Workshop",
    category: "Creative Workshops",
    rating: 4.8,
    duration: "2 Hours",
    language: "English, Tamil",
    participants: "1–10 People",
    ageLimit: "16+ Years",
    location: "Chennai",
    price: 699,
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=85",
    description: "Learn coffee brewing techniques from experienced baristas.",
    detailsDescription:
      "Explore the art of coffee making in this interactive workshop. Learn different brewing methods, understand coffee flavours and discover techniques used by experienced baristas. A great experience for coffee lovers.",
    highlights: [
      "Learn different coffee brewing methods.",
      "Understand coffee flavours and aromas.",
      "Discover techniques from experienced baristas.",
      "Perfect for coffee enthusiasts.",
    ],
    extraDetails: [
      {
        label: "What to Bring",
        value: "Notebook and comfortable clothes",
      },
    ],
    date: "15 December 2026",
    availability: "available",
  },
  {
    id: 11,
    title: "Paragliding Experience",
    category: "Adventure",
    rating: 4.9,
    duration: "2 Hours",
    language: "English, Hindi",
    participants: "1 Person",
    ageLimit: "18+ Years",
    location: "Manali",
    price: 2999,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNOr7hfliPJCvgcCvA-ZhB-dMXd3BqU9rGbMiwAe3wKAIK7uEP4T6WAOCO&s=10",
    badge: "Top Rated",
    description:
      "Enjoy breathtaking aerial views with a guided paragliding session.",
    detailsDescription:
      "Experience the thrill of flying above beautiful mountain landscapes. Enjoy breathtaking aerial views and an exciting adventure with guidance from experienced professionals. Create unforgettable memories high above the ground.",
    highlights: [
      "Enjoy breathtaking aerial views.",
      "Experience the thrill of flying.",
      "Explore beautiful mountain surroundings.",
      "Fly with guidance from experienced professionals.",
    ],
    extraDetails: [
      {
        label: "What to Bring",
        value: "Sports shoes and comfortable clothes",
      },
      {
        label: "Weather",
        value: "Subject to weather and wind conditions",
      },
    ],
    date: "18 December 2026",
    availability: "few-left",
  },
  {
    id: 12,
    title: "Art & Painting Workshop",
    category: "Creative Workshops",
    rating: 4.6,
    duration: "3 Hours",
    language: "English, Hindi",
    participants: "1–12 People",
    ageLimit: "8+ Years",
    location: "Jaipur",
    price: 799,
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=85",
    description:
      "Discover your artistic side through a guided painting session.",
    detailsDescription:
      "Unleash your creativity in a guided painting workshop. Explore colours, learn artistic techniques and create your own artwork in a relaxing environment. No matter your experience level, enjoy a creative session at your own pace.",
    highlights: [
      "Explore colours and painting techniques.",
      "Create your own artwork.",
      "Enjoy a guided creative session.",
      "Suitable for different skill levels.",
    ],
    extraDetails: [
      {
        label: "What to Bring",
        value: "Apron and comfortable clothes",
      },
    ],
    date: "20 December 2026",
    availability: "available",
  },
];
