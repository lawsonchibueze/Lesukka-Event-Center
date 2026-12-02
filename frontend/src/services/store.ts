import { bookings as initialBookings } from "@/mocks/bookings";
import { gallery } from "@/mocks/gallery";
import { menuItems } from "@/mocks/menu";
import { messages } from "@/mocks/messages";
import { payments } from "@/mocks/payments";
import { spaces } from "@/mocks/spaces";
import { staff } from "@/mocks/staff";
import type { Booking, ClientMessage, DemoStore, InquiryBookingInput, PaymentMethod, PublicBookingInput, StaffRole } from "@/types";

const STORAGE_KEY = "lesukaa-demo-store-v1";

function seedStore(): DemoStore {
  return {
    bookings: initialBookings.map((booking) => ({ ...booking })),
    payments: payments.map((payment) => ({ ...payment })),
    messages: messages.map((message) => ({ ...message })),
    menu: menuItems.map((item) => ({ ...item })),
    staff: staff.map((member) => ({ ...member })),
    gallery: gallery.map((item) => ({ ...item })),
    activeRole: null,
  };
}

let memoryStore: DemoStore | undefined;
function readStore(): DemoStore {
  if (memoryStore) return memoryStore;
  if (typeof window !== "undefined") {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) memoryStore = JSON.parse(saved) as DemoStore;
    } catch { /* Use fresh sample data if browser storage is unavailable. */ }
  }
  memoryStore ??= seedStore();
  return memoryStore;
}

function saveStore(store: DemoStore): DemoStore {
  memoryStore = store;
  if (typeof window !== "undefined") {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch { /* The current session still works in memory. */ }
  }
  return store;
}

export const storeService = {
  get: () => readStore(),
  reset: () => saveStore(seedStore()),
  addBooking(input: PublicBookingInput | InquiryBookingInput, createdBy: Booking["createdBy"]): Booking {
    const store = readStore();
    const id = `LSK-${Math.max(1000, ...store.bookings.map((booking) => Number(booking.id.replace("LSK-", "")) || 0)) + 1}`;
    const price = spaces.find((space) => space.id === input.spaceId)?.price;
    if (!price) throw new Error("Choose one of the available spaces.");
    const publicBooking = createdBy === "public";
    const booking: Booking = {
      ...input,
      id,
      ...(publicBooking && "email" in input ? { email: input.email } : {}),
      total: price,
      status: publicBooking ? "Tentative" : "Inquiry",
      createdBy,
      createdAt: new Date().toISOString(),
    };
    const payment = publicBooking ? [{ id: `PAY-${id}`, bookingId: id, amount: Math.round(price * 0.3), method: "transfer" as const, providerRef: `DEMO-${id}`, paidAt: new Date().toISOString() }] : [];
    saveStore({ ...store, bookings: [booking, ...store.bookings], payments: [...payment, ...store.payments] });
    return booking;
  },
  confirmBooking(id: string): Booking {
    const store = readStore();
    const booking = store.bookings.find((item) => item.id === id);
    if (!booking) throw new Error("Booking not found.");
    if (booking.status !== "Tentative") throw new Error("A deposit is required before a booking can be confirmed.");
    const conflict = store.bookings.some((item) => item.id !== id && item.status === "Confirmed" && item.spaceId === booking.spaceId && item.date === booking.date);
    if (conflict) throw new Error("That space already has a confirmed booking on this date.");
    const confirmed = { ...booking, status: "Confirmed" as const };
    saveStore({ ...store, bookings: store.bookings.map((item) => item.id === id ? confirmed : item) });
    return confirmed;
  },
  recordPayment(id: string, amount: number, method: PaymentMethod): void {
    const store = readStore();
    const booking = store.bookings.find((item) => item.id === id);
    if (!booking || amount <= 0) throw new Error("Enter a valid payment amount.");
    const paid = store.payments.filter((payment) => payment.bookingId === id).reduce((sum, payment) => sum + payment.amount, 0);
    if (paid + amount > booking.total) throw new Error("Payment cannot be greater than the remaining balance.");
    const depositThreshold = Math.round(booking.total * 0.3);
    saveStore({ ...store, payments: [{ id: `PAY-${Date.now()}`, bookingId: id, amount, method, providerRef: `DEMO-${Date.now()}`, paidAt: new Date().toISOString() }, ...store.payments], bookings: store.bookings.map((item) => item.id === id && item.status === "Inquiry" && paid + amount >= depositThreshold ? { ...item, status: "Tentative" } : item) });
  },
  addMessage(input: Omit<ClientMessage, "id" | "createdAt" | "readAt">): ClientMessage {
    const store = readStore();
    const message: ClientMessage = { ...input, id: `MSG-${Date.now()}`, createdAt: new Date().toISOString(), readAt: null };
    saveStore({ ...store, messages: [message, ...store.messages] });
    return message;
  },
  markMessageRead(id: string): void {
    const store = readStore();
    saveStore({ ...store, messages: store.messages.map((item) => item.id === id ? { ...item, readAt: item.readAt ?? new Date().toISOString() } : item) });
  },
  setSoldOut(id: string, soldOut: boolean): void {
    const store = readStore();
    saveStore({ ...store, menu: store.menu.map((item) => item.id === id ? { ...item, soldOut } : item) });
  },
  signIn(role: StaffRole): void { saveStore({ ...readStore(), activeRole: role }); },
  signOut(): void { saveStore({ ...readStore(), activeRole: null }); },
  updateStaffRole(id: string, role: StaffRole): void { const store = readStore(); saveStore({ ...store, staff: store.staff.map((member) => member.id === id ? { ...member, role } : member) }); },
  requestPinReset(id: string): void { const store = readStore(); saveStore({ ...store, staff: store.staff.map((member) => member.id === id ? { ...member, pinResetRequested: true } : member) }); },
};

export const publicDataService = {
  spaces: async () => (await import("@/mocks/spaces")).spaces,
  menuCategories: async () => (await import("@/mocks/menu")).menuCategories,
  events: async () => (await import("@/mocks/events")).events,
  weeklyEvents: async () => (await import("@/mocks/events")).weeklyEvents,
  gallery: async () => readStore().gallery,
};

export const bookingService = { getAll: async () => readStore().bookings, create: async (input: PublicBookingInput) => storeService.addBooking(input, "public"), createInquiry: async (input: InquiryBookingInput) => storeService.addBooking(input, "staff"), confirm: async (id: string) => storeService.confirmBooking(id) };
export const menuService = { getAll: async () => readStore().menu, setSoldOut: async (id: string, soldOut: boolean) => storeService.setSoldOut(id, soldOut) };
export const paymentService = { getAll: async () => readStore().payments, record: async (id: string, amount: number, method: PaymentMethod) => storeService.recordPayment(id, amount, method) };
export const messageService = { getAll: async () => readStore().messages, create: async (input: Omit<ClientMessage, "id" | "createdAt" | "readAt">) => storeService.addMessage(input), markRead: async (id: string) => storeService.markMessageRead(id) };
export const staffService = { getAll: async () => readStore().staff, getSession: async () => readStore().activeRole, signIn: async (role: StaffRole) => storeService.signIn(role), signOut: async () => storeService.signOut(), updateRole: async (id: string, role: StaffRole) => storeService.updateStaffRole(id, role), requestPinReset: async (id: string) => storeService.requestPinReset(id) };
