"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { bookingService, menuService, messageService, paymentService, publicDataService, staffService } from "@/services/store";
import type { ClientMessage, InquiryBookingInput, PaymentMethod, PublicBookingInput, StaffRole } from "@/types";

export const queryKeys = {
  spaces: ["spaces"] as const, menu: ["menu"] as const, categories: ["menu-categories"] as const,
  events: ["events"] as const, weeklyEvents: ["weekly-events"] as const, gallery: ["gallery"] as const,
  bookings: ["bookings"] as const, payments: ["payments"] as const, messages: ["messages"] as const,
  staff: ["staff"] as const, session: ["staff-session"] as const,
};

export function useSpaces() { return useQuery({ queryKey: queryKeys.spaces, queryFn: publicDataService.spaces }); }
export function useMenuCategories() { return useQuery({ queryKey: queryKeys.categories, queryFn: publicDataService.menuCategories }); }
export function useMenu() { return useQuery({ queryKey: queryKeys.menu, queryFn: menuService.getAll }); }
export function useEvents() { return useQuery({ queryKey: queryKeys.events, queryFn: publicDataService.events }); }
export function useWeeklyEvents() { return useQuery({ queryKey: queryKeys.weeklyEvents, queryFn: publicDataService.weeklyEvents }); }
export function useGallery() { return useQuery({ queryKey: queryKeys.gallery, queryFn: publicDataService.gallery }); }
export function useBookings() { return useQuery({ queryKey: queryKeys.bookings, queryFn: bookingService.getAll }); }
export function usePayments() { return useQuery({ queryKey: queryKeys.payments, queryFn: paymentService.getAll }); }
export function useMessages() { return useQuery({ queryKey: queryKeys.messages, queryFn: messageService.getAll }); }
export function useStaff() { return useQuery({ queryKey: queryKeys.staff, queryFn: staffService.getAll }); }
export function useStaffSession() { return useQuery({ queryKey: queryKeys.session, queryFn: staffService.getSession }); }

export function useCreateBooking() {
  const client = useQueryClient();
  return useMutation({ mutationFn: (input: PublicBookingInput) => bookingService.create(input), onSuccess: async () => { await Promise.all([client.invalidateQueries({ queryKey: queryKeys.bookings }), client.invalidateQueries({ queryKey: queryKeys.payments })]); } });
}
export function useCreateInquiry() {
  const client = useQueryClient();
  return useMutation({ mutationFn: (input: InquiryBookingInput) => bookingService.createInquiry(input), onSuccess: () => client.invalidateQueries({ queryKey: queryKeys.bookings }) });
}
export function useConfirmBooking() {
  const client = useQueryClient();
  return useMutation({ mutationFn: bookingService.confirm, onSuccess: () => client.invalidateQueries({ queryKey: queryKeys.bookings }) });
}
export function useRecordPayment() {
  const client = useQueryClient();
  return useMutation({ mutationFn: ({ id, amount, method }: { id: string; amount: number; method: PaymentMethod }) => paymentService.record(id, amount, method), onSuccess: async () => { await Promise.all([client.invalidateQueries({ queryKey: queryKeys.bookings }), client.invalidateQueries({ queryKey: queryKeys.payments })]); } });
}
export function useSetSoldOut() {
  const client = useQueryClient();
  return useMutation({ mutationFn: ({ id, soldOut }: { id: string; soldOut: boolean }) => menuService.setSoldOut(id, soldOut), onSuccess: () => client.invalidateQueries({ queryKey: queryKeys.menu }) });
}
export function useCreateMessage() {
  const client = useQueryClient();
  return useMutation({ mutationFn: (input: Omit<ClientMessage, "id" | "createdAt" | "readAt">) => messageService.create(input), onSuccess: () => client.invalidateQueries({ queryKey: queryKeys.messages }) });
}
export function useMarkMessageRead() {
  const client = useQueryClient();
  return useMutation({ mutationFn: messageService.markRead, onSuccess: () => client.invalidateQueries({ queryKey: queryKeys.messages }) });
}
export function useStaffSignIn() {
  const client = useQueryClient();
  return useMutation({ mutationFn: (role: StaffRole) => staffService.signIn(role), onSuccess: () => client.invalidateQueries({ queryKey: queryKeys.session }) });
}
export function useStaffSignOut() {
  const client = useQueryClient();
  return useMutation({ mutationFn: staffService.signOut, onSuccess: () => client.invalidateQueries({ queryKey: queryKeys.session }) });
}
export function useUpdateStaffRole() {
  const client = useQueryClient();
  return useMutation({ mutationFn: ({ id, role }: { id: string; role: StaffRole }) => staffService.updateRole(id, role), onSuccess: () => client.invalidateQueries({ queryKey: queryKeys.staff }) });
}
export function useRequestPinReset() {
  const client = useQueryClient();
  return useMutation({ mutationFn: staffService.requestPinReset, onSuccess: () => client.invalidateQueries({ queryKey: queryKeys.staff }) });
}
