import type { LiveEvent } from "../../types/interfaces/user/liveEvent";

export const liveEvents: LiveEvent[] = [
  {
    id: 1,
    title: "Kolkata Music Carnival 2026",
    category: "Music Shows",
    date: "22 Nov 2026",
    time: "6:00 PM",
    location: "Eco Park, Kolkata",
    venue: "Eco Park Open Air Theatre",
    price: 999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800",
    description:
      "Experience an unforgettable evening of live music, amazing artists and energetic crowds.",
    detailsDescription:
      "Get ready for an exciting musical celebration at Kolkata Music Carnival 2026. Enjoy an evening filled with live performances, energetic music, spectacular stage visuals and an amazing festival atmosphere. Whether you love pop, rock or indie music, this carnival promises an unforgettable experience.",
    highlights: [
      "Live performances by talented music artists",
      "High-energy stage performances and sound production",
      "Outdoor festival atmosphere at Eco Park",
      "Food stalls and entertainment zones",
      "An exciting evening for music lovers",
    ],
    organizer: "EVNIVA Live Experiences",
    performers: [
      {
        name: "Arjun Sen",
        role: "Lead Vocalist",
      },
      {
        name: "The Midnight Echo",
        role: "Indie Music Band",
      },
      {
        name: "Riya Kapoor",
        role: "Guest Performer",
      },
    ],
    availability: "Few Left",
  },
  {
    id: 2,
    title: "The Big Comedy Night",
    category: "Comedy Shows",
    date: "18 Nov 2026",
    time: "7:30 PM",
    location: "Phoenix Marketcity, Mumbai",
    venue: "Phoenix Marketcity Event Arena",
    price: 499,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=800",
    description:
      "Enjoy an entertaining evening filled with stand-up comedy and unforgettable laughter.",
    detailsDescription:
      "Take a break from your everyday routine and enjoy The Big Comedy Night. Featuring hilarious stand-up performances, relatable stories and spontaneous audience interactions, this event is designed to keep you laughing throughout the evening.",
    highlights: [
      "Live stand-up comedy performances",
      "Relatable stories and observational humour",
      "Interactive audience moments",
      "An entertaining evening with friends",
    ],
    organizer: "EVNIVA Comedy Club",
    performers: [
      {
        name: "Kabir Mehta",
        role: "Stand-up Comedian",
      },
      {
        name: "Ananya Roy",
        role: "Guest Comedian",
      },
    ],
    availability: "Available",
  },
  {
    id: 3,
    title: "India Cultural Festival",
    category: "Festivals",
    date: "28 Nov 2026",
    time: "4:00 PM",
    location: "JLN Stadium, New Delhi",
    venue: "Jawaharlal Nehru Stadium",
    price: 799,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800",
    description:
      "Celebrate music, culture, food and creativity at this vibrant city festival.",
    detailsDescription:
      "India Cultural Festival brings together different traditions, art forms, music and food under one roof. Explore cultural performances, discover local creativity and enjoy a lively celebration inspired by India's diversity.",
    highlights: [
      "Cultural dance and music performances",
      "Traditional food and regional flavours",
      "Art and craft display areas",
      "Interactive cultural activities",
      "A celebration of India's diversity",
    ],
    organizer: "India Cultural Collective",
    performers: [
      {
        name: "Rhythm of India",
        role: "Cultural Dance Group",
      },
      {
        name: "Swar Ensemble",
        role: "Live Music Group",
      },
    ],
    availability: "Available",
  },
  {
    id: 4,
    title: "Creative Photography Workshop",
    category: "Workshops",
    date: "20 Nov 2026",
    time: "11:00 AM",
    location: "Indiranagar, Bengaluru",
    venue: "Creative Studio, Indiranagar",
    price: 799,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800",
    description:
      "Learn photography techniques, composition and creative storytelling from experienced photographers.",
    detailsDescription:
      "Explore the art of photography through a hands-on creative workshop. Learn how to work with lighting, composition and camera settings while developing your own visual storytelling style. Suitable for photography enthusiasts who want to improve their skills.",
    highlights: [
      "Introduction to photography fundamentals",
      "Lighting and composition techniques",
      "Practical photography sessions",
      "Creative storytelling exercises",
      "Guidance from experienced photographers",
    ],
    organizer: "Creative Lens Studio",
    performers: [
      {
        name: "Rahul Verma",
        role: "Photography Mentor",
      },
      {
        name: "Meera Nair",
        role: "Creative Photography Instructor",
      },
    ],
    availability: "Few Left",
  },
  {
    id: 5,
    title: "Future of Technology Summit",
    category: "Conferences",
    date: "25 Nov 2026",
    time: "10:00 AM",
    location: "HITEX Exhibition Centre, Hyderabad",
    venue: "HITEX Convention Centre",
    price: 1499,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
    description:
      "Explore emerging technologies, industry insights and innovation with professionals and experts.",
    detailsDescription:
      "The Future of Technology Summit brings together technology enthusiasts, professionals and industry experts to discuss emerging trends and innovations. Explore topics such as artificial intelligence, digital transformation and the future of technology through informative sessions and discussions.",
    highlights: [
      "Expert-led technology discussions",
      "Sessions on AI and emerging technologies",
      "Industry networking opportunities",
      "Innovation and startup showcases",
      "Knowledge-sharing sessions",
    ],
    organizer: "TechForward Events",
    performers: [
      {
        name: "Amit Sharma",
        role: "Technology Speaker",
      },
      {
        name: "Neha Kapoor",
        role: "Innovation Panelist",
      },
      {
        name: "Rohan Das",
        role: "Industry Expert",
      },
    ],
    availability: "Available",
  },
  {
    id: 6,
    title: "Entrepreneurs Networking Meetup",
    category: "Meetups",
    date: "27 Nov 2026",
    time: "5:00 PM",
    location: "Koregaon Park, Pune",
    venue: "The Social Hub, Koregaon Park",
    price: 399,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800",
    description:
      "Connect with entrepreneurs, exchange ideas and build meaningful professional relationships.",
    detailsDescription:
      "Join fellow entrepreneurs, startup founders and professionals for an evening of meaningful conversations. Share ideas, discuss business challenges and discover opportunities to build valuable professional connections.",
    highlights: [
      "Meet startup founders and entrepreneurs",
      "Business networking opportunities",
      "Idea-sharing and group discussions",
      "Professional relationship building",
      "A relaxed and collaborative environment",
    ],
    organizer: "Startup Connect Pune",
    performers: [
      {
        name: "Siddharth Rao",
        role: "Startup Mentor",
      },
      {
        name: "Priya Malhotra",
        role: "Business Networking Host",
      },
    ],
    availability: "Few Left",
  },
  {
    id: 7,
    title: "Contemporary Art Exhibition",
    category: "Exhibitions",
    date: "30 Nov 2026",
    time: "12:00 PM",
    location: "Government Museum, Chennai",
    venue: "Government Museum Art Gallery",
    price: 199,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=800",
    description:
      "Discover contemporary artworks, creative installations and inspiring artistic expressions.",
    detailsDescription:
      "Step into a creative space showcasing contemporary artworks and artistic installations. Explore different styles, discover new perspectives and experience the ideas and expressions of emerging and established artists.",
    highlights: [
      "Contemporary paintings and artworks",
      "Creative art installations",
      "Works from emerging artists",
      "An inspiring artistic environment",
      "Explore different styles and expressions",
    ],
    organizer: "Chennai Art Collective",
    performers: [
      {
        name: "Ananya Krishnan",
        role: "Featured Artist",
      },
      {
        name: "Vikram Iyer",
        role: "Exhibition Curator",
      },
    ],
    availability: "Available",
  },
  {
    id: 8,
    title: "Leadership & Motivation Talk",
    category: "Talks & Seminars",
    date: "21 Nov 2026",
    time: "3:00 PM",
    location: "Science City, Kolkata",
    venue: "Science City Auditorium",
    price: 599,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800",
    description:
      "Gain valuable insights on leadership, personal growth and professional development.",
    detailsDescription:
      "Discover new perspectives on leadership, personal growth and professional development. This motivational session brings together inspiring speakers who share practical insights, experiences and ideas to help you grow personally and professionally.",
    highlights: [
      "Inspiring keynote sessions",
      "Leadership and personal growth discussions",
      "Practical professional development insights",
      "Interactive audience Q&A",
      "Networking with fellow attendees",
    ],
    organizer: "Inspire Connect",
    performers: [
      {
        name: "Arindam Bose",
        role: "Keynote Speaker",
      },
      {
        name: "Sneha Mukherjee",
        role: "Leadership Coach",
      },
    ],
    availability: "Few Left",
  },
  {
    id: 9,
    title: "Indie Music Live Night",
    category: "Music Shows",
    date: "29 Nov 2026",
    time: "8:00 PM",
    location: "Cyber Hub, Gurugram",
    venue: "Cyber Hub Open Stage",
    price: 699,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800",
    description:
      "Enjoy an exciting night of independent music, talented artists and great energy.",
    detailsDescription:
      "Celebrate independent music at Indie Music Live Night. Enjoy performances from emerging musicians and bands, discover fresh sounds and spend an energetic evening surrounded by fellow music lovers.",
    highlights: [
      "Live indie music performances",
      "Discover emerging artists and bands",
      "Energetic live stage atmosphere",
      "A night of diverse musical styles",
      "Connect with fellow music enthusiasts",
    ],
    organizer: "Indie Stage Productions",
    performers: [
      {
        name: "The Blue Notes",
        role: "Indie Music Band",
      },
      {
        name: "Aarav Khanna",
        role: "Lead Vocalist",
      },
      {
        name: "Maya Sen",
        role: "Guest Performer",
      },
    ],
    availability: "Available",
  },
  {
    id: 10,
    title: "Startup & Innovation Meetup",
    category: "Meetups",
    date: "5 Dec 2026",
    time: "4:30 PM",
    location: "BKC, Mumbai",
    venue: "BKC Business Centre",
    price: 349,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800",
    description:
      "Meet startup enthusiasts, share innovative ideas and explore exciting opportunities.",
    detailsDescription:
      "Connect with startup enthusiasts, founders and creative thinkers at this innovation-focused meetup. Exchange ideas, explore new business possibilities and take part in conversations around entrepreneurship and emerging opportunities.",
    highlights: [
      "Connect with startup communities",
      "Share innovative ideas and experiences",
      "Explore collaboration opportunities",
      "Interactive networking sessions",
      "Discussions around entrepreneurship",
    ],
    organizer: "Mumbai Startup Network",
    performers: [
      {
        name: "Karan Malhotra",
        role: "Startup Founder",
      },
      {
        name: "Ishita Shah",
        role: "Innovation Speaker",
      },
    ],
    availability: "Sold Out",
  },
];
