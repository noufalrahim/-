export const wedding = {
  bride: {
    english: "Amina Rahman",
    arabic: "أمينة رحمن",
    introduction:
      "Daughter of Mr. & Mrs. Rahman. Amina is known for her quiet grace, devotion, and the warmth she brings to her family and community.",
  },
  groom: {
    english: "Yusuf Ibrahim",
    arabic: "يوسف إبراهيم",
    introduction:
      "Son of Mr. & Mrs. Ibrahim. Yusuf is guided by sincerity, humility, and a steadfast commitment to faith and family.",
  },
  families: "The Rahman & Ibrahim Families",
  date: {
    iso: "2026-10-16T16:00:00",
    display: "16 October 2026",
    dayTime: "Friday, 4:00 in the afternoon",
  },
  venue: {
    name: "The Grand Pavilion",
    location: "Al-Noor Gardens, London",
    address: "128 Crescent Lane, Richmond, London",
    mapsUrl: "https://maps.google.com/?q=Richmond+London",
  },
  verse: {
    arabic:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    translation:
      "And among His signs is that He created for you from yourselves spouses, that you may find tranquility in them; and He placed between you affection and mercy.",
    reference: "Surah Ar-Rum 30:21",
  },
  events: [
    {
      title: "Nikah",
      arabic: "النكاح",
      date: "Friday, 16 October 2026",
      time: "4:00 PM",
      place: "Masjid Al-Noor",
      note: "A solemn gathering for the marriage contract, insha'Allah.",
    },
    {
      title: "Wedding Reception",
      arabic: "الوليمة",
      date: "Saturday, 17 October 2026",
      time: "6:30 PM",
      place: "The Grand Pavilion, Al-Noor Gardens",
      note: "An evening of gratitude, dua, and celebration with family and friends.",
    },
    {
      title: "Family Gathering",
      arabic: "لقاء العائلة",
      date: "Sunday, 18 October 2026",
      time: "12:00 PM",
      place: "Rahman Residence",
      note: "An intimate afternoon for close family, by invitation.",
    },
  ],
  gallery: [
    {
      src: "/gallery/gallery-courtyard.jpg",
      alt: "A quiet courtyard with reflecting water and pale stone arches",
      className: "gallery-item-wide",
    },
    {
      src: "/gallery/gallery-geometry.jpg",
      alt: "Islamic geometric tilework in ivory, sage, and gold",
      className: "",
    },
    {
      src: "/gallery/gallery-lanterns.jpg",
      alt: "Ornate lanterns glowing in a quiet corridor",
      className: "gallery-item-tall",
    },
    {
      src: "/gallery/gallery-roses.jpg",
      alt: "Ivory roses with sage foliage",
      className: "",
    },
    {
      src: "/gallery/gallery-arch.jpg",
      alt: "A carved archway opening onto a garden",
      className: "",
    },
    {
      src: "/gallery/gallery-calligraphy.jpg",
      alt: "Illuminated Arabic calligraphy on cream parchment",
      className: "gallery-item-wide",
    },
  ],
} as const;
