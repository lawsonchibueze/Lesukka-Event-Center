import type { LesukaaEvent, WeeklyEvent } from "@/types";

export const weeklyEvents: WeeklyEvent[] = [
  { id: "unplugged-tuesday", day: "Tue", title: "Unplugged Tuesday", description: "7 PM · Live acoustic sets with a featured artist", startTime: "7 PM" },
  { id: "live-band-friday", day: "Fri", title: "Live Band Friday", description: "8 PM · Full band on the outdoor sit-out", startTime: "8 PM" },
  { id: "weekend-live-night", day: "Sat", title: "Weekend Live Night", description: "8 PM · Live band, then the dance bar takes over", startTime: "8 PM" },
  { id: "sunday-chill", day: "Sun", title: "Sunday Chill", description: "4 PM · Relaxed sets with grills", startTime: "4 PM" },
];

export const events: LesukaaEvent[] = [
  { id: "unplugged-dec-8", title: "Unplugged Tuesday", dateLabel: "Tue 8 Dec", date: "2026-12-08", description: "Featured artist to be announced", image: "flowers.jpg" },
  { id: "band-dec-11", title: "Live Band Friday", dateLabel: "Fri 11 Dec", date: "2026-12-11", description: "The Delta Groove", image: "flowers.jpg" },
  { id: "weekend-dec-12", title: "Weekend Live Night", dateLabel: "Sat 12 Dec", date: "2026-12-12", description: "Garden Kings", image: "sign.jpg" },
  { id: "year-end-dec-18", title: "Year-End Live Party", dateLabel: "Fri 18 Dec", date: "2026-12-18", description: "Guest artist to be announced", image: "hall.jpg" },
];
