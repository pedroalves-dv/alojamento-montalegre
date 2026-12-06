import type { LocalizedString, LocalizedStringArray } from "./common";

export interface PropertyBooking {
  url: string | null;
  score: string | null;
  reviewCount: number | null;
}

export type ReviewPlatform = "Google" | "Booking.com" | "TripAdvisor" | "Airbnb" | "Facebook";

export interface PropertyReview {
  /** Store as "First L." — the full surname is never shown (enforced at render time too). */
  author: string;
  country?: LocalizedString;
  /** The author's own words in `lang`; the other language is our translation, marked on the card. */
  text: LocalizedString;
  /** The language the guest wrote in. */
  lang: "pt" | "es" | "fr";
  platform: ReviewPlatform;
  /** Out of 5. null: no score, only a recommendation (Facebook). */
  rating: number | null;
}

export interface PropertyReviewsConfig {
  /** Newest first (the legal page says so). Only authors the owner recognises as customers. */
  items: PropertyReview[];
  allReviewsUrl: string | null;
}

export interface PropertyGoogleScore {
  score: string;
  reviewCount: number | null;
  url: string | null;
}

export interface Property {
  slug: string;
  name: LocalizedString;
  tagline: LocalizedString;
  /** Colour class of the house icon beside its name: on dark backgrounds (phone menu, footer) and light ones (dropdown). */
  iconColor: { onDark: string; onLight: string };
  description: LocalizedString;
  capacity: number;
  rooms: number;
  /** The rooms fact with the bed type, once confirmed (e.g. "5 quartos de casal"); omitted: "5 quartos". */
  roomsLabel?: LocalizedString;
  bathrooms: number;
  sqm: number | null;
  location: LocalizedString;
  coordinates: { lat: number; lng: number };
  amenities: LocalizedStringArray;
  booking: PropertyBooking;
  airbnbUrl: string | null;
  facebookUrl: string | null;
  instagramUrl: string | null;
  phone?: string;
  /** null: bookings by phone only (no WhatsApp buttons on this house). */
  whatsappMessage: LocalizedString | null;
  seasonal: LocalizedString;
  /** Show the date of the next Friday the 13th under the seasonal note (the town's busiest night). */
  showNextFriday13?: boolean;
  priceFrom: number | null;
  /** Whole house, or room by room (Casa de Campo O Castelo): sets the page's wording and what priceFrom buys. */
  rentedBy: "house" | "room";
  currency: string;
  minStay: number;
  minStayPeakSeason: number | null;
  checkinTime: string;
  checkoutTime: string;
  noPartiesNote: LocalizedString | null;
  /** null: not stated on the site. */
  petsAllowed: boolean | null;
  reviews: PropertyReviewsConfig | null;
  licenseNumber: string | null;
  languagesSpoken: string[] | null;
  /** Listed nearest first, walks before drives. */
  nearby: { label: LocalizedString; distance: LocalizedString; mode: "walk" | "car" }[];
  address: LocalizedString;
  /** Search result title (used as-is, no site name appended) and meta description, ~150 characters. */
  seo: { title: LocalizedString; description: LocalizedString };
  google?: PropertyGoogleScore;
  restaurantInfo?: {
    name: LocalizedString;
    description: LocalizedString;
  };
  gettingHereNote: LocalizedString | null;
  images: string[];
  /** Photo for the home page card; defaults to the first of `images`. Set when the first
   *  photo is already the home hero, so the page doesn't show it twice. */
  cardImage?: string;
}
