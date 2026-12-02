import type { Payment } from "@/types";

export const payments: Payment[] = [
  { id: "PAY-LSK-1001", bookingId: "LSK-1001", amount: 300000, method: "transfer", providerRef: "DEMO-LSK-1001", paidAt: "2026-11-08T10:00:00.000Z" },
  { id: "PAY-LSK-1002", bookingId: "LSK-1002", amount: 600000, method: "transfer", providerRef: "DEMO-LSK-1002", paidAt: "2026-11-09T10:00:00.000Z" },
  { id: "PAY-LSK-1003", bookingId: "LSK-1003", amount: 75000, method: "transfer", providerRef: "DEMO-LSK-1003", paidAt: "2026-11-12T10:00:00.000Z" },
  { id: "PAY-LSK-1004", bookingId: "LSK-1004", amount: 180000, method: "transfer", providerRef: "DEMO-LSK-1004", paidAt: "2026-11-13T10:00:00.000Z" },
  { id: "PAY-LSK-1006", bookingId: "LSK-1006", amount: 250000, method: "transfer", providerRef: "DEMO-LSK-1006", paidAt: "2026-11-16T10:00:00.000Z" },
  { id: "PAY-LSK-1007", bookingId: "LSK-1007", amount: 150000, method: "transfer", providerRef: "DEMO-LSK-1007", paidAt: "2026-11-17T10:00:00.000Z" },
];
