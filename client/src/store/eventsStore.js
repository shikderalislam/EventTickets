import { create } from 'zustand';

export const useEventsStore = create((set) => ({
  events: [],
  currentEvent: null,
  ticketTypes: [],
  isLoading: false,

  setEvents: (events) => set({ events }),
  setCurrentEvent: (event) => set({ currentEvent: event }),
  setTicketTypes: (ticketTypes) => set({ ticketTypes }),
  setIsLoading: (isLoading) => set({ isLoading }),
}));
