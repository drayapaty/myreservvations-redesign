export type Hotel = {
  id: string;
  name: string;
  area: string;
  address: string;
  stars: number;
  image: string;
  gallery: string[];
  tags: string[];
  reviewScore: number;
  reviewLabel: string;
  reviewCount: number;
  pricePerNight: number;
  cashbackPerNight: number;
  nights: number;
  taxes: number;
  rooms: Room[];
  lat: number;
  lng: number;
};

export type Room = {
  id: string;
  name: string;
  beds: string;
  size: string;
  view: string;
  sleeps: number;
  best?: boolean;
  rates: Rate[];
};

export type Rate = {
  id: string;
  name: string;
  sub: string;
  refundable: boolean;
  pricePerNight: number;
  cashbackPerNight: number;
};

export const HOTELS: Hotel[] = [
  {
    id: "faena-miami-beach",
    name: "Faena Hotel Miami Beach",
    area: "Mid-Beach",
    address: "3201 Collins Avenue, Miami Beach, FL 33140",
    stars: 5,
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=900&h=700&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=900&h=700&fit=crop",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=500&h=350&fit=crop",
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=500&h=350&fit=crop",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=500&h=350&fit=crop",
      "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=500&h=350&fit=crop",
    ],
    tags: ["Beachfront", "Infinity pool", "Spa", "Fine dining", "Valet"],
    reviewScore: 9.4,
    reviewLabel: "Exceptional",
    reviewCount: 1842,
    pricePerNight: 489,
    cashbackPerNight: 56,
    nights: 3,
    taxes: 258,
    lat: 30,
    lng: 42,
    rooms: [
      {
        id: "ocean-view-king",
        name: "Ocean View King",
        beds: "1 King Bed",
        size: "450 sq ft",
        view: "Ocean View · Balcony",
        sleeps: 2,
        best: true,
        rates: [
          {
            id: "flex",
            name: "Flexible rate · Breakfast included",
            sub: "Fully refundable until Sep 2",
            refundable: true,
            pricePerNight: 489,
            cashbackPerNight: 56,
          },
          {
            id: "std",
            name: "Standard rate · Room only",
            sub: "Lower daily rate",
            refundable: false,
            pricePerNight: 449,
            cashbackPerNight: 51,
          },
        ],
      },
      {
        id: "oceanfront-two-queens",
        name: "Oceanfront Two Queens",
        beds: "2 Queen Beds",
        size: "520 sq ft",
        view: "Direct Ocean View",
        sleeps: 4,
        rates: [
          {
            id: "flex",
            name: "Flexible rate",
            sub: "Refundable until Sep 2",
            refundable: true,
            pricePerNight: 579,
            cashbackPerNight: 64,
          },
        ],
      },
      {
        id: "penthouse-suite",
        name: "Penthouse Suite",
        beds: "1 King Bed",
        size: "980 sq ft",
        view: "Living Room · Wraparound terrace",
        sleeps: 2,
        rates: [
          {
            id: "adv",
            name: "Advance purchase",
            sub: "Pay now and save",
            refundable: false,
            pricePerNight: 1249,
            cashbackPerNight: 120,
          },
        ],
      },
    ],
  },
  {
    id: "the-setai",
    name: "The Setai Miami Beach",
    area: "South Beach",
    address: "2001 Collins Avenue, Miami Beach, FL",
    stars: 5,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&h=700&fit=crop",
    gallery: [],
    tags: ["Beachfront", "3 Pools", "Spa", "Restaurant"],
    reviewScore: 9.1,
    reviewLabel: "Wonderful",
    reviewCount: 1210,
    pricePerNight: 419,
    cashbackPerNight: 31,
    nights: 3,
    taxes: 220,
    lat: 38,
    lng: 58,
    rooms: [],
  },
  {
    id: "1-hotel-south-beach",
    name: "1 Hotel South Beach",
    area: "South Beach",
    address: "2341 Collins Avenue, Miami Beach, FL",
    stars: 5,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900&h=700&fit=crop",
    gallery: [],
    tags: ["Beachfront", "4 Pools", "Eco-luxe", "Spa"],
    reviewScore: 9.0,
    reviewLabel: "Wonderful",
    reviewCount: 2134,
    pricePerNight: 389,
    cashbackPerNight: 31,
    nights: 3,
    taxes: 204,
    lat: 52,
    lng: 52,
    rooms: [],
  },
  {
    id: "loews-miami-beach",
    name: "Loews Miami Beach Hotel",
    area: "South Beach",
    address: "1601 Collins Avenue, Miami Beach, FL",
    stars: 4,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=900&h=700&fit=crop",
    gallery: [],
    tags: ["Beachfront", "Family friendly", "Pool"],
    reviewScore: 8.4,
    reviewLabel: "Very good",
    reviewCount: 3412,
    pricePerNight: 289,
    cashbackPerNight: 23,
    nights: 3,
    taxes: 152,
    lat: 60,
    lng: 66,
    rooms: [],
  },
  {
    id: "kimpton-surfcomber",
    name: "Kimpton Surfcomber Hotel",
    area: "South Beach",
    address: "1717 Collins Avenue, Miami Beach, FL",
    stars: 4,
    image: "https://images.unsplash.com/photo-1455587734955-081b22074882?w=900&h=700&fit=crop",
    gallery: [],
    tags: ["Beachfront", "Pool", "Pet friendly"],
    reviewScore: 8.6,
    reviewLabel: "Excellent",
    reviewCount: 2856,
    pricePerNight: 249,
    cashbackPerNight: 18,
    nights: 3,
    taxes: 131,
    lat: 64,
    lng: 40,
    rooms: [],
  },
  {
    id: "catalina-hotel",
    name: "Catalina Hotel & Beach Club",
    area: "South Beach",
    address: "1732 Collins Avenue, Miami Beach, FL",
    stars: 3,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=900&h=700&fit=crop",
    gallery: [],
    tags: ["Rooftop bar", "Pool", "Free breakfast"],
    reviewScore: 7.8,
    reviewLabel: "Good",
    reviewCount: 1124,
    pricePerNight: 189,
    cashbackPerNight: 18,
    nights: 3,
    taxes: 99,
    lat: 76,
    lng: 48,
    rooms: [],
  },
];

export function getHotel(id: string): Hotel | undefined {
  return HOTELS.find((h) => h.id === id);
}
