export type BookingStatus = "Inquiry" | "Tentative" | "Confirmed";
export type PaymentMethod = "card" | "transfer" | "cash";
export type StaffRole = "Manager" | "Front desk" | "Accountant";
export type StaffSection = "dash" | "cal" | "book" | "pay" | "msg" | "cli" | "menu" | "team";
export type GalleryCategory = "Events" | "Venue" | "Food";

export type Space = {
  id: string;
  name: string;
  image: string;
  price: number;
  description: string;
  features: string[];
};

export type MenuItem = {
  id: string;
  category: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  soldOut: boolean;
};

export type MenuCategory = {
  id: string;
  title: string;
  image: string;
};

export type LesukaaEvent = {
  id: string;
  title: string;
  dateLabel: string;
  date: string;
  description: string;
  image: string;
};

export type WeeklyEvent = {
  id: string;
  day: string;
  title: string;
  description: string;
  startTime: string;
};

export type GalleryItem = {
  id: string;
  image: string;
  category: GalleryCategory;
  caption: string;
};

export type Booking = {
  id: string;
  clientName: string;
  phone: string;
  email?: string;
  eventType: string;
  spaceId: string;
  date: string;
  guests: number;
  total: number;
  status: BookingStatus;
  notes?: string;
  createdBy: "public" | "staff";
  createdAt: string;
};

export type Payment = {
  id: string;
  bookingId: string;
  amount: number;
  method: PaymentMethod;
  providerRef: string;
  paidAt: string;
};

export type ClientMessage = {
  id: string;
  name: string;
  phone: string;
  text: string;
  createdAt: string;
  readAt: string | null;
};

export type StaffMember = {
  id: string;
  name: string;
  role: StaffRole;
  status: "Active" | "On leave";
  pinResetRequested?: boolean;
};

export type DemoStore = {
  bookings: Booking[];
  payments: Payment[];
  messages: ClientMessage[];
  menu: MenuItem[];
  staff: StaffMember[];
  gallery: GalleryItem[];
  activeRole: StaffRole | null;
};

export type PublicBookingInput = {
  clientName: string;
  phone: string;
  email?: string;
  eventType: string;
  spaceId: string;
  date: string;
  guests: number;
  notes?: string;
};

export type InquiryBookingInput = Omit<PublicBookingInput, "email">;
