export type Language = "FR" | "EN";

export interface TransgabonaisStation {
  id: string;
  name: string;
  pk: number; // Point Kilométrique
  description: string;
  descriptionEN: string;
  altitude: string;
  activities: string[];
  coordinates: { x: number; y: number }; // Relative position on the visual map
}

export interface TrainSchedule {
  id: string;
  trainNumber: string;
  name: string;
  days: string[]; // e.g. ["Mon", "Wed", "Fri"]
  daysEN: string[];
  departureTime: string;
  type: "Express" | "Omnibus";
  route: string;
  routeEN: string;
  duration: string;
}

export interface TravelClass {
  id: string;
  name: string;
  nameEN: string;
  price: number; // FCFA
  features: string[];
  featuresEN: string[];
  badgeColor: string;
}

export interface Booking {
  id: string;
  passengerLastName: string;
  passengerFirstName: string;
  passengerPhone: string;
  passengerEmail: string;
  passengerDocId: string;
  fromStation: string;
  toStation: string;
  travelDate: string;
  trainNumber: string;
  travelClass: string;
  seatNumber: string;
  amountPaid: number;
  qrCodeValue: string;
  bookingTime: string;
  status: "CONFIRMED" | "PENDING" | "CANCELLED";
}

export interface CargoTracking {
  trackingId: string;
  type: "MINERAL" | "TIMBER" | "CONTAINER" | "AGRICULTURAL";
  origin: string;
  destination: string;
  currentLocation: string;
  weight: number; // in tons
  wagonsCount: number;
  status: "DEPARTED" | "IN_TRANSIT" | "STATION_STOP" | "ARRIVED";
  statusDescription: string;
  statusDescriptionEN: string;
  eta: string;
  progress: number; // percentage 0-100
  history: Array<{
    date: string;
    location: string;
    description: string;
    descriptionEN: string;
  }>;
}

export interface JobOpening {
  id: string;
  title: string;
  titleEN: string;
  department: string;
  departmentEN: string;
  type: string;
  location: string;
  description: string;
  descriptionEN: string;
  requirements: string[];
  requirementsEN: string[];
}

export interface FAQItem {
  question: string;
  questionEN: string;
  answer: string;
  answerEN: string;
}
