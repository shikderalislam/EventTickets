import { create } from 'zustand';

export const useBookingsStore = create((set) => ({
  bookings: [],
  currentBooking: null,
  isLoading: false,

  setBookings: (bookings) => set({ bookings }),
  setCurrentBooking: (booking) => set({ currentBooking: booking }),
  setIsLoading: (isLoading) => set({ isLoading }),
}));
