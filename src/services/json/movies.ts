import type { Movie } from "../../types/interfaces/user/movie";

const allLocations = [
  "Kolkata",
  "Mumbai",
  "Delhi",
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Ahmedabad",
];

export const movies: Movie[] = [
  // NOW SHOWING
  {
    id: 1,
    title: "Ramayana: Rise of a Legend",
    genre: "Adventure",
    rating: 8.5,
    duration: "2h 45m",
    language: "Hindi",
    locations: [...allLocations],
    price: 250,
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&h=900&q=85",
    badge: "Trending",
    description: "The first chapter of a mythological cinematic epic.",
    detailsDescription:
      "Step into a grand mythological journey inspired by the legendary tale of Ramayana. Experience a world of courage, loyalty, adventure and the eternal battle between good and evil, brought to life through powerful storytelling and spectacular visuals.",
    highlights: [
      "Epic Mythological Story",
      "Stunning Visual Effects",
      "Grand Cinematic Experience",
      "Adventure and Action",
    ],
    status: "now-showing",
    director: "Nitesh Tiwari",
    producer: "Namit Malhotra",
    cast: [
      {
        name: "Ranbir Kapoor",
        role: "Lord Rama",
        image:
          "https://miro.medium.com/v2/resize%3Afit%3A1200/1%2A-sF_HapF0CmJDRr0E0QuMA.jpeg",
      },
      {
        name: "Yash",
        role: "Ravana",
        image:
          "https://images.plex.tv/photo?scale=2&size=large-720&url=https%3A%2F%2Fmetadata-static.plex.tv%2Fd%2Fpeople%2Fdd0b830dff546dfa8d5b3dc14b084ba4.jpg",
      },
      {
        name: "Sai Pallavi",
        role: "Sita",
        image: "https://www.inquilab.com/images/2026/Feb/Saipallavi_d.jpg",
      },
      { name: "Ravi Dubey", role: "Lakshman" },
      { name: "Sunny Deol", role: "Hanuman" },
    ],
  },
  {
    id: 2,
    title: "Mookuthi Amman 2",
    genre: "Fantasy",
    rating: 8.0,
    duration: "2h 15m",
    language: "Tamil",
    locations: [...allLocations],
    price: 200,
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&h=900&q=85",
    description: "A Tamil fantasy comedy-drama sequel.",
    detailsDescription:
      "Enter a fantasy-filled world where mythology meets comedy and entertainment. Mookuthi Amman 2 brings together humour, interesting characters and supernatural elements to create an enjoyable cinematic experience for audiences.",
    highlights: [
      "Fantasy Storyline",
      "Comedy and Entertainment",
      "Mythological Elements",
      "Family-Friendly Experience",
    ],
    status: "now-showing",
    director: "Sundar C",
    producer: "Ishari K. Ganesh",
    cast: [
      {
        name: "Nayanthara",
        role: "Lead Role",
        image:
          "https://behindwoods-static.s3.ap-south-1.amazonaws.com/tamil-actress/nayanthara/nayanthara-stills-photos-pictures-788.jpg",
      },
      { name: "Duniya Vijay", role: "Supporting Role" },
      { name: "Regina Cassandra", role: "Supporting Role" },
      { name: "Yogi Babu", role: "Supporting Role" },
    ],
  },
  {
    id: 3,
    title: "Scene",
    genre: "Drama",
    rating: 7.8,
    duration: "2h 05m",
    language: "Tamil",
    locations: [...allLocations],
    price: 180,
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=600&h=900&q=85",
    description: "A Tamil theatrical release from November 2026.",
    detailsDescription:
      "Discover an engaging Tamil drama that explores human emotions, relationships and everyday experiences. With relatable moments and character-driven storytelling, the film offers an emotional journey that keeps viewers connected to the story.",
    highlights: [
      "Emotional Storytelling",
      "Strong Character Development",
      "Relatable Moments",
      "Engaging Drama",
    ],
    status: "now-showing",
  },
  {
    id: 4,
    title: "Bhogi",
    genre: "Drama",
    rating: 7.9,
    duration: "2h 20m",
    language: "Telugu",
    locations: [...allLocations],
    price: 200,
    image:
      "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=600&h=900&q=85",
    description: "A Telugu theatrical release scheduled for November 2026.",
    detailsDescription:
      "Experience a Telugu drama featuring cultural elements, emotional moments and powerful performances. Its engaging storyline explores personal struggles and relationships while bringing meaningful themes to the screen.",
    highlights: [
      "Powerful Drama",
      "Cultural Elements",
      "Emotional Performances",
      "Engaging Storyline",
    ],
    status: "now-showing",
  },

  // COMING SOON
  {
    id: 5,
    title: "The Hunger Games: Sunrise on the Reaping",
    genre: "Action",
    rating: 8.4,
    duration: "2h 25m",
    language: "English",
    locations: [...allLocations],
    price: 250,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=600&h=900&q=85",
    badge: "Coming Soon",
    description: "A new chapter in The Hunger Games film franchise.",
    detailsDescription:
      "Return to the dystopian world of Panem in a new chapter of The Hunger Games franchise. This action-packed adventure explores survival, difficult choices and the challenges faced by those caught in a powerful system of control.",
    highlights: [
      "Dystopian Adventure",
      "Intense Action Sequences",
      "Survival Challenges",
      "Thrilling Storyline",
    ],
    status: "coming-soon",
    releaseDate: "20 Nov 2026",
    director: "Francis Lawrence",
    producer: "Nina Jacobson, Brad Simpson, Francis Lawrence",
    cast: [
      {
        name: "Joseph Zada",
        role: "Haymitch Abernathy",
        image:
          "https://s.yimg.com/ny/api/res/1.2/NuMq429cI79uz_dLGufG0A--/YXBwaWQ9aGlnaGxhbmRlcjt3PTI0MDA7aD0xMzUwO2NmPXdlYnA-/https%3A/media.zenfs.com/en/brit_co_650/f92592145c1fe9598ef54e6ad70fcff8",
      },
      { name: "Elle Fanning", role: "Effie Trinket" },
      { name: "Jesse Plemons", role: "Plutarch Heavensbee" },
      { name: "Mckenna Grace", role: "Maysilee Donner" },
      { name: "Ralph Fiennes", role: "President Snow" },
      { name: "Maya Hawke", role: "Wiress" },
    ],
  },
  {
    id: 6,
    title: "Godzilla Minus Zero",
    genre: "Sci-Fi",
    rating: 8.3,
    duration: "2h 10m",
    language: "Japanese",
    locations: [...allLocations],
    price: 260,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&h=900&q=85",
    badge: "Coming Soon",
    description: "The next instalment in the Godzilla film series.",
    detailsDescription:
      "Get ready for another cinematic encounter with the legendary giant monster Godzilla. Combining science-fiction elements, large-scale destruction and intense action, this upcoming instalment promises a dramatic monster movie experience.",
    highlights: [
      "Giant Monster Action",
      "Spectacular Visual Effects",
      "Sci-Fi Adventure",
      "Intense Cinematic Moments",
    ],
    status: "coming-soon",
    releaseDate: "20 Nov 2026",
  },
  {
    id: 7,
    title: "Hexed",
    genre: "Animation",
    rating: 8.0,
    duration: "1h 45m",
    language: "English",
    locations: [...allLocations],
    price: 220,
    image:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&h=900&q=85",
    badge: "Coming Soon",
    description: "An upcoming animated fantasy film.",
    detailsDescription:
      "Explore a magical fantasy world filled with mystery, imagination and unexpected adventures. This animated experience brings colourful visuals and entertaining characters together in a story designed for audiences who enjoy magical adventures.",
    highlights: [
      "Magical Fantasy World",
      "Animated Adventure",
      "Colorful Visuals",
      "Family Entertainment",
    ],
    status: "coming-soon",
    releaseDate: "27 Nov 2026",
    director: "Fawn Veerasunthorn, Jason Hand",
    producer: "Roy Conli, Yvett Merino",
    cast: [
      { name: "Hailee Steinfeld", role: "Voice Cast" },
      { name: "Rashida Jones", role: "Voice Cast" },
      { name: "Jodie Foster", role: "Voice Cast" },
      { name: "Walton Goggins", role: "Voice Cast" },
      { name: "Tracey Ullman", role: "Voice Cast" },
    ],
  },
  {
    id: 8,
    title: "Bokshi",
    genre: "Horror",
    rating: 7.8,
    duration: "2h 00m",
    language: "Hindi",
    locations: [...allLocations],
    price: 190,
    image:
      "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=600&h=900&q=85",
    badge: "Coming Soon",
    description: "An upcoming Indian horror film.",
    detailsDescription:
      "Enter a mysterious world filled with supernatural elements, dark secrets and unexpected events. This horror experience builds suspense through an eerie atmosphere and an engaging storyline that keeps audiences guessing.",
    highlights: [
      "Supernatural Horror",
      "Dark Atmosphere",
      "Suspenseful Storyline",
      "Mystery and Thrills",
    ],
    status: "coming-soon",
    releaseDate: "4 Dec 2026",
  },
  {
    id: 9,
    title: "Maatrubhumi: May War Rest in Peace",
    genre: "Drama",
    rating: 8.1,
    duration: "2h 20m",
    language: "Hindi",
    locations: [...allLocations],
    price: 220,
    image:
      "https://images.unsplash.com/photo-1509100194014-d49809396dae?auto=format&fit=crop&w=600&h=900&q=85",
    badge: "Coming Soon",
    description: "An upcoming Hindi war drama.",
    detailsDescription:
      "Experience a powerful war drama that explores the human side of conflict, courage and sacrifice. Through emotional storytelling and patriotic themes, the film focuses on the challenges and personal experiences of people affected by war.",
    highlights: [
      "War-Based Storyline",
      "Patriotic Themes",
      "Emotional Storytelling",
      "Powerful Drama",
    ],
    status: "coming-soon",
    releaseDate: "4 Dec 2026",
    director: "Apoorva Lakhia",
    cast: [
      {
        name: "Salman Khan",
        role: "Lead Role",
        image:
          "https://media.assettype.com/thequint/2015-12/4a556885-eee1-480d-9a3e-15b6f4bd4765/HEO%20IMAGE%20Being%20Salman%20.jpg?auto=format%2Ccompress&dpr=1.0&fmt=webp&format=webp&h=900&w=1200",
      },
      { name: "Chitrangada Singh", role: "Lead Role" },
      { name: "Zeyn Shaw", role: "Supporting Role" },
      { name: "Abhilash Chaudhary", role: "Supporting Role" },
    ],
  },
  {
    id: 10,
    title: "Avengers: Doomsday",
    genre: "Action",
    rating: 9.0,
    duration: "2h 30m",
    language: "English",
    locations: [...allLocations],
    price: 300,
    image:
      "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=600&h=900&q=85",
    badge: "Coming Soon",
    description: "An upcoming Marvel Studios superhero film.",
    detailsDescription:
      "Get ready for a major superhero adventure set in the Marvel Cinematic Universe. Bringing together powerful characters, high-stakes challenges and large-scale action, this upcoming film promises an exciting cinematic experience for superhero fans.",
    highlights: [
      "Superhero Adventure",
      "Epic Action Sequences",
      "Marvel Cinematic Universe",
      "Large-Scale Visual Effects",
    ],
    status: "coming-soon",
    releaseDate: "17 Dec 2026",
    director: "Anthony Russo, Joe Russo",
    producer: "Kevin Feige, Louis D’Esposito, Jonathan Schwartz",
    cast: [
      {
        name: "Robert Downey Jr.",
        role: "Doctor Doom",
        image:
          "https://assets.hautehorlogerie.org/xl/65676bc3-fe5d-af75-7174-a55d0a35ded0.jpg",
      },
      { name: "Chris Evans", role: "Cast" },
      {
        name: "Chris Hemsworth",
        role: "Thor",
        image:
          "https://image.tmdb.org/t/p/original/gu5DKMwWC0JgPC1eZhYnNAD55EM.jpg",
      },
      { name: "Pedro Pascal", role: "Cast" },
      { name: "Paul Rudd", role: "Ant-Man" },
      { name: "Anthony Mackie", role: "Captain America" },
      { name: "Florence Pugh", role: "Yelena Belova" },
    ],
  },
  {
    id: 11,
    title: "Dune: Part Three",
    genre: "Sci-Fi",
    rating: 8.8,
    duration: "2h 35m",
    language: "English",
    locations: [...allLocations],
    price: 280,
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=600&h=900&q=85",
    badge: "Coming Soon",
    description: "The next chapter in the Dune cinematic saga.",
    detailsDescription:
      "Return to the vast and mysterious universe of Dune, where powerful forces, political conflicts and difficult decisions shape the future. This science-fiction adventure offers an immersive world of dramatic landscapes and complex storytelling.",
    highlights: [
      "Epic Sci-Fi Universe",
      "Desert Landscapes",
      "Political Intrigue",
      "Immersive Visual Experience",
    ],
    status: "coming-soon",
    releaseDate: "18 Dec 2026",
    director: "Denis Villeneuve",
    producer:
      "Mary Parent, Cale Boyter, Denis Villeneuve, Tanya Lapointe, Joe Caracciolo",
    cast: [
      {
        name: "Timothée Chalamet",
        role: "Paul Atreides",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/8/80/Timoth%C3%A9e_Chalamet_in_London_2025_%28cropped%29.jpg",
      },
      {
        name: "Zendaya",
        role: "Chani",
        image:
          "https://public-cdn-s3-us-west-2.oss-us-east-1.aliyuncs.com/talkie-user-img/208187116200080/332120556466301.jpeg?x-oss-process=image%2Fresize%2Cw_1024%2Fformat%2Cwebp",
      },
      { name: "Jason Momoa", role: "Duncan Idaho" },
      { name: "Florence Pugh", role: "Princess Irulan" },
      { name: "Rebecca Ferguson", role: "Lady Jessica" },
      { name: "Anya Taylor-Joy", role: "Alia Atreides" },
      { name: "Robert Pattinson", role: "Scytale" },
    ],
  },
  {
    id: 12,
    title: "King",
    genre: "Action",
    rating: 8.5,
    duration: "2h 25m",
    language: "Hindi",
    locations: [...allLocations],
    price: 250,
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=600&h=900&q=85",
    badge: "Coming Soon",
    description: "An upcoming Hindi action film.",
    detailsDescription:
      "Prepare for an action-packed cinematic experience featuring intense moments, dramatic situations and high-energy sequences. This upcoming Hindi film brings together action and entertainment for audiences who enjoy thrilling stories.",
    highlights: [
      "High-Energy Action",
      "Stylish Cinematic Sequences",
      "Thrilling Storyline",
      "Action-Packed Adventure",
    ],
    status: "coming-soon",
    releaseDate: "24 Dec 2026",
  },
  {
    id: 13,
    title: "Jumanji: Open World",
    genre: "Adventure",
    rating: 8.0,
    duration: "2h 05m",
    language: "English",
    locations: [...allLocations],
    price: 240,
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=600&h=900&q=85",
    badge: "Coming Soon",
    description: "A new adventure in the Jumanji film franchise.",
    detailsDescription:
      "Step into an exciting adventure inspired by the Jumanji universe, where a mysterious game world brings unexpected challenges. With fantasy, comedy and action, this story promises an entertaining journey full of surprises.",
    highlights: [
      "Fantasy Adventure",
      "Action and Comedy",
      "Mysterious Game World",
      "Exciting Challenges",
    ],
    status: "coming-soon",
    releaseDate: "25 Dec 2026",
    director: "Jake Kasdan",
    producer:
      "Matt Tolmach, Jake Kasdan, Dwayne Johnson, Dany Garcia, Hiram Garcia",
    cast: [
      {
        name: "Dwayne Johnson",
        role: "Dr. Smolder Bravestone",
        image:
          "https://cdn.regnum.ru/uploads/pictures/news/2019/08/22/regnum_picture_1566444793182919_big.jpg",
      },
      {
        name: "Jack Black",
        role: "Professor Sheldon Oberon",
        image: "https://celeb-heights.com/cache/b/jack_black_640.jpg",
      },
      {
        name: "Kevin Hart",
        role: "Franklin Finbar",
        image:
          "https://a.storyblok.com/f/163258/1440x1620/1caa5b8ed9/kevin-hart.jpg",
      },
      { name: "Karen Gillan", role: "Ruby Roundhouse" },
      { name: "Alex Wolff", role: "Spencer Gilpin" },
    ],
  },
  {
    id: 14,
    title: "The Angry Birds Movie 3",
    genre: "Animation",
    rating: 7.9,
    duration: "1h 45m",
    language: "English",
    locations: [...allLocations],
    price: 200,
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&h=900&q=85",
    badge: "Coming Soon",
    description: "The next animated adventure featuring the Angry Birds.",
    detailsDescription:
      "Join the colourful Angry Birds characters in another fun-filled animated adventure. Packed with comedy, lively characters and exciting situations, this upcoming film aims to bring entertainment for the whole family.",
    highlights: [
      "Fun Animated Characters",
      "Comedy and Adventure",
      "Colorful Animation",
      "Family Entertainment",
    ],
    status: "coming-soon",
    releaseDate: "1 Jan 2027",
    director: "John Rice",
    producer: "John Cohen, Dan Chuba, Carla Connor, Namit Malhotra",
    cast: [
      {
        name: "Jason Sudeikis",
        role: "Red",
        image:
          "https://images.squarespace-cdn.com/content/v1/63126ea1e247b3652b89ef28/88ef8c26-9ed9-4176-b314-f14b2463a692/Jason%2BSudeikis%2BWebsite%2BArt.png",
      },
      {
        name: "Josh Gad",
        role: "Chuck",
        image:
          "https://www.tribuneindia.com/sortd-service/imaginary/v22-01/jpg/large/high?url=dGhldHJpYnVuZS1zb3J0ZC1wcm8tcHJvZC1zb3J0ZC9tZWRpYWMzNGY2OGMwLWQ3ZDItMTFlZi04ZGU2LTkzNGIzY2M4YTM2NC5qcGc%3D",
      },
      { name: "Danny McBride", role: "Bomb" },
      { name: "Rachel Bloom", role: "Silver" },
      { name: "Emma Myers", role: "Voice Cast" },
      { name: "Keke Palmer", role: "Voice Cast" },
    ],
  },
  {
    id: 15,
    title: "The Beekeeper 2",
    genre: "Action",
    rating: 8.1,
    duration: "2h 00m",
    language: "English",
    locations: [...allLocations],
    price: 230,
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=600&h=900&q=85",
    badge: "Coming Soon",
    description: "The upcoming sequel to The Beekeeper.",
    detailsDescription:
      "Get ready for another intense action experience following the world of The Beekeeper. With high-stakes missions, challenging situations and thrilling sequences, the upcoming sequel is aimed at fans of action-packed storytelling.",
    highlights: [
      "Intense Action",
      "High-Stakes Missions",
      "Thrilling Sequences",
      "Action-Packed Sequel",
    ],
    status: "coming-soon",
    releaseDate: "15 Jan 2027",
  },
  {
    id: 16,
    title: "Golmaal 5",
    genre: "Comedy",
    rating: 8.2,
    duration: "2h 20m",
    language: "Hindi",
    locations: [...allLocations],
    price: 240,
    image:
      "https://images.unsplash.com/photo-1527224857830-43a7acc85260?auto=format&fit=crop&w=600&h=900&q=85",
    badge: "Coming Soon",
    description: "The next instalment in the Golmaal comedy franchise.",
    detailsDescription:
      "Get ready for another round of comedy and entertaining chaos inspired by the Golmaal franchise. With lively characters, funny situations and unexpected moments, this upcoming film aims to deliver a fun cinematic experience.",
    highlights: [
      "Comedy and Entertainment",
      "Fun Group Dynamics",
      "Situational Humour",
      "Family Entertainment",
    ],
    status: "coming-soon",
    releaseDate: "8 Jan 2027",
  },
];
