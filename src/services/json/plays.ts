import type { Play } from "../../types/interfaces/user/play";

export const plays: Play[] = [
  {
    id: 1,
    title: "The Mousetrap",
    category: "Mystery",
    rating: 4.8,
    duration: "2h 15m",
    language: "English",
    location: "Kolkata",
    price: 599,
    image:
      "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=900&q=85",
    badge: "Popular",
    description:
      "A thrilling murder mystery where every guest has a secret and nobody is above suspicion.",
    detailsDescription:
      "Set in a remote guesthouse during a snowstorm, The Mousetrap follows a group of strangers who find themselves trapped together after a shocking murder. As suspicion grows and hidden secrets begin to surface, everyone becomes a potential suspect. Experience a gripping theatrical mystery filled with suspense, unexpected revelations and a memorable twist.",
    highlights: [
      "A gripping murder mystery filled with unexpected twists.",
      "Suspenseful storytelling with an intriguing set of characters.",
      "An immersive theatre experience with atmospheric stage design.",
      "A memorable mystery that keeps the audience guessing.",
    ],
    date: "22 Nov 2026",
    venue: "Academy of Fine Arts",
    director: "Arindam Mukherjee",
    playwright: "Agatha Christie",
    cast: [
      { name: "Rohan Sen", role: "Detective" },
      { name: "Mira Das", role: "Mollie Ralston" },
      { name: "Anirban Roy", role: "Giles Ralston" },
      { name: "Sohini Bose", role: "Miss Casewell" },
    ],
  },
  {
    id: 2,
    title: "The Importance of Being Earnest",
    category: "Comedy",
    rating: 4.7,
    duration: "2h",
    language: "English",
    location: "Mumbai",
    price: 799,
    image:
      "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=900&q=85",
    badge: "Trending",
    description:
      "A delightful comedy of mistaken identities, romance and unexpected revelations.",
    detailsDescription:
      "The Importance of Being Earnest is a witty comedy about two friends who create imaginary identities to escape their social responsibilities. Their clever deceptions lead to romantic confusion, unexpected encounters and hilarious misunderstandings. Enjoy a charming theatrical production filled with sharp dialogue, humour and entertaining characters.",
    highlights: [
      "A classic comedy filled with witty dialogue and humour.",
      "Hilarious misunderstandings and mistaken identities.",
      "A charming story of romance and social expectations.",
      "Engaging performances with elegant stage presentation.",
    ],
    date: "28 Nov 2026",
    venue: "Prithvi Theatre",
    director: "Karan Mehta",
    playwright: "Oscar Wilde",
    cast: [
      { name: "Aarav Kapoor", role: "Jack Worthing" },
      { name: "Riya Sharma", role: "Gwendolen Fairfax" },
      { name: "Kabir Malhotra", role: "Algernon Moncrieff" },
      { name: "Ananya Roy", role: "Cecily Cardew" },
    ],
  },
  {
    id: 3,
    title: "The Last Letter",
    category: "Drama",
    rating: 4.6,
    duration: "1h 45m",
    language: "Hindi",
    location: "Delhi",
    price: 499,
    image:
      "https://images.unsplash.com/photo-1507924538820-ede94a04019d?auto=format&fit=crop&w=900&q=85",
    description:
      "An emotional story of love, memories and the words left unsaid.",
    detailsDescription:
      "The Last Letter is an emotional theatrical story about relationships, memories and the feelings that remain unspoken. Through heartfelt conversations and powerful moments, the play explores how a single letter can reconnect people and reveal truths hidden for years.",
    highlights: [
      "An emotional story exploring love and relationships.",
      "Powerful performances and heartfelt conversations.",
      "A thoughtful exploration of memories and unspoken feelings.",
      "An intimate theatrical experience with meaningful storytelling.",
    ],
    date: "30 Nov 2026",
    venue: "Kamani Auditorium",
    director: "Neha Verma",
    playwright: "Rahul Sinha",
    cast: [
      { name: "Ishaan Khanna", role: "Aman" },
      { name: "Meera Joshi", role: "Naina" },
      { name: "Rajiv Kapoor", role: "Father" },
    ],
  },
  {
    id: 4,
    title: "A Midsummer Night's Dream",
    category: "Fantasy",
    rating: 4.9,
    duration: "2h 20m",
    language: "English",
    location: "Bengaluru",
    price: 899,
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85",
    badge: "Top Rated",
    description:
      "A magical Shakespearean tale of love, mischief and enchantment.",
    detailsDescription:
      "Enter a magical forest where love, mischief and fantasy come together. A Midsummer Night's Dream follows four young lovers whose lives become entangled with playful fairies and magical transformations. This theatrical adaptation brings Shakespeare's enchanting comedy to life through imaginative performances and captivating stage visuals.",
    highlights: [
      "A magical adaptation of Shakespeare's beloved comedy.",
      "Enchanting characters, fairies and unexpected transformations.",
      "Creative stage visuals and imaginative storytelling.",
      "A delightful blend of romance, fantasy and humour.",
    ],
    date: "05 Dec 2026",
    venue: "Ranga Shankara",
    director: "Vikram Rao",
    playwright: "William Shakespeare",
    cast: [
      { name: "Dev Patel", role: "Lysander" },
      { name: "Tara Menon", role: "Hermia" },
      { name: "Arjun Nair", role: "Puck" },
      { name: "Ira Sen", role: "Titania" },
    ],
  },
  {
    id: 5,
    title: "The Silent Room",
    category: "Thriller",
    rating: 4.5,
    duration: "1h 50m",
    language: "Bengali",
    location: "Kolkata",
    price: 399,
    image:
      "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=900&q=85",
    description:
      "A suspense-filled theatrical experience that reveals a different truth at every turn.",
    detailsDescription:
      "The Silent Room is a suspenseful Bengali theatrical production set around a mysterious room where every silence hides a secret. As the characters confront their past and question each other's intentions, the truth slowly unfolds through unexpected discoveries and dramatic revelations.",
    highlights: [
      "A suspense-filled Bengali theatrical thriller.",
      "Unexpected revelations and intriguing character secrets.",
      "Atmospheric stage presentation and dramatic storytelling.",
      "A gripping plot that keeps the audience engaged.",
    ],
    date: "08 Dec 2026",
    venue: "Madhusudan Mancha",
    director: "Sourav Ghosh",
    playwright: "Sourav Ghosh",
    cast: [
      { name: "Ritwick Dey", role: "Arun" },
      { name: "Srija Mitra", role: "Maya" },
      { name: "Debashish Paul", role: "Inspector" },
    ],
  },
  {
    id: 6,
    title: "Love in the Time of Chaos",
    category: "Romance",
    rating: 4.7,
    duration: "2h",
    language: "Hindi",
    location: "Mumbai",
    price: 699,
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85",
    description:
      "A heartwarming romantic play about finding love in the most unexpected moments.",
    detailsDescription:
      "Love in the Time of Chaos is a heartwarming romantic play about two people navigating unexpected challenges in their lives. As their paths cross, they discover that love can emerge even in the most uncertain moments. The story combines humour, emotion and relatable relationships.",
    highlights: [
      "A heartwarming story about unexpected love.",
      "Relatable characters and emotional performances.",
      "A beautiful blend of romance, humour and drama.",
      "An engaging story about relationships and second chances.",
    ],
    date: "12 Dec 2026",
    venue: "NCPA Experimental Theatre",
    director: "Aditi Mehra",
    playwright: "Aditi Mehra",
    cast: [
      { name: "Vihaan Shah", role: "Kabir" },
      { name: "Sara Khan", role: "Tara" },
      { name: "Manav Joshi", role: "Rohan" },
    ],
  },
  {
    id: 7,
    title: "The Glass Menagerie",
    category: "Drama",
    rating: 4.8,
    duration: "2h 10m",
    language: "English",
    location: "Chennai",
    price: 749,
    image:
      "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=900&q=85",
    badge: "Editor's Pick",
    description:
      "A moving family drama exploring dreams, memories and fragile relationships.",
    detailsDescription:
      "The Glass Menagerie explores the delicate relationships within a family struggling between dreams and reality. Through the memories of its narrator, the play reveals the hopes, disappointments and emotional struggles of its characters in a deeply moving theatrical experience.",
    highlights: [
      "A powerful family drama about dreams and reality.",
      "Emotionally rich characters and memorable performances.",
      "Thought-provoking storytelling and intimate stage presentation.",
      "A moving exploration of family relationships and memories.",
    ],
    date: "15 Dec 2026",
    venue: "Museum Theatre",
    director: "Thomas Mathew",
    playwright: "Tennessee Williams",
    cast: [
      { name: "Aditya Kumar", role: "Tom Wingfield" },
      { name: "Nisha Rao", role: "Laura Wingfield" },
      { name: "Priya Menon", role: "Amanda Wingfield" },
    ],
  },
  {
    id: 8,
    title: "Laugh Out Loud",
    category: "Comedy",
    rating: 4.4,
    duration: "1h 30m",
    language: "Bengali",
    location: "Kolkata",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=900&q=85",
    description:
      "An entertaining comedy packed with hilarious situations and unexpected twists.",
    detailsDescription:
      "Laugh Out Loud is a lively Bengali comedy featuring amusing situations, quirky characters and unexpected twists. The play brings everyday experiences to the stage with humour and entertaining performances, creating a fun-filled evening for theatre lovers.",
    highlights: [
      "A light-hearted Bengali comedy for an entertaining evening.",
      "Funny situations and unexpected comic twists.",
      "Energetic performances and engaging characters.",
      "An enjoyable theatrical experience with plenty of laughter.",
    ],
    date: "20 Dec 2026",
    venue: "Girish Mancha",
    director: "Anupam Dutta",
    playwright: "Anupam Dutta",
    cast: [
      { name: "Suman Ghosh", role: "Bapi" },
      { name: "Moumita Roy", role: "Rina" },
      { name: "Sayan Das", role: "Montu" },
    ],
  },
];
