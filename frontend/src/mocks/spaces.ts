import type { Space } from "@/types";

export const spaces: Space[] = [
  {
    id: "main-event-hall",
    name: "Main Event Hall",
    image: "hall.jpg",
    price: 600_000,
    description: "Weddings, receptions, corporate events and thanksgivings, with our own restaurant on site.",
    features: ["On-site restaurant", "Security & parking", "POS payments"],
  },
  {
    id: "restaurant-dining-room",
    name: "Restaurant & Dining Room",
    image: "room.jpg",
    price: 200_000,
    description: "A bright dining room with plush booth seating, made for lunches, small celebrations and private dining.",
    features: ["Booth seating", "Full menu", "Private dining"],
  },
  {
    id: "lounge-sports-bar",
    name: "Lounge & Sports Bar",
    image: "sign.jpg",
    price: 250_000,
    description: "Big-screen match days, birthdays and private parties around our bush bar and dance bar.",
    features: ["Sports viewing", "Bush & dance bar", "Karaoke"],
  },
  {
    id: "garden-live-band-area",
    name: "Garden & Live Band Area",
    image: "flowers.jpg",
    price: 300_000,
    description: "An open-air sit-out with live band music, grills and easy evening energy.",
    features: ["Live band", "Outdoor seating", "Grills"],
  },
];
