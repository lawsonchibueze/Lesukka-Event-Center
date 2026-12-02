import type { Booking } from "@/types";

export const bookings: Booking[] = [
  { id: "LSK-1001", clientName: "Mrs. Adaeze Obi", phone: "0803 111 2233", eventType: "Wedding Reception", spaceId: "main-event-hall", date: "2026-12-12", guests: 250, total: 600000, status: "Confirmed", createdBy: "staff", createdAt: "2026-11-08T10:00:00.000Z" },
  { id: "LSK-1002", clientName: "Pastor Ibim Briggs", phone: "0802 444 5566", eventType: "Thanksgiving Service", spaceId: "main-event-hall", date: "2026-12-06", guests: 180, total: 600000, status: "Confirmed", createdBy: "staff", createdAt: "2026-11-09T10:00:00.000Z" },
  { id: "LSK-1003", clientName: "Tamuno E.", phone: "0805 123 4567", eventType: "30th Birthday", spaceId: "lounge-sports-bar", date: "2026-12-19", guests: 70, total: 250000, status: "Tentative", createdBy: "public", createdAt: "2026-11-12T10:00:00.000Z" },
  { id: "LSK-1004", clientName: "Delta Logistics Ltd", phone: "0809 777 2211", eventType: "Year-End Party", spaceId: "main-event-hall", date: "2026-12-18", guests: 300, total: 600000, status: "Tentative", createdBy: "public", createdAt: "2026-11-13T10:00:00.000Z" },
  { id: "LSK-1005", clientName: "Ebiye N.", phone: "0701 555 8899", eventType: "Naming Ceremony", spaceId: "garden-live-band-area", date: "2026-12-20", guests: 100, total: 300000, status: "Inquiry", createdBy: "staff", createdAt: "2026-11-15T10:00:00.000Z" },
  { id: "LSK-1006", clientName: "Lesukaa (in-house)", phone: "0818 859 1010", eventType: "NYE Countdown Party", spaceId: "lounge-sports-bar", date: "2026-12-31", guests: 150, total: 250000, status: "Confirmed", createdBy: "staff", createdAt: "2026-11-16T10:00:00.000Z" },
  { id: "LSK-1007", clientName: "Mr. & Mrs. Amadi", phone: "0806 888 9900", eventType: "Wedding Reception", spaceId: "garden-live-band-area", date: "2026-12-26", guests: 180, total: 300000, status: "Confirmed", createdBy: "staff", createdAt: "2026-11-17T10:00:00.000Z" },
];
