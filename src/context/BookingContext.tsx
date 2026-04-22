import { createContext, useContext, useState, useCallback } from 'react';
import type { BookingState } from '@/types';

interface BookingCtxType extends BookingState {
  setStep: (s: number) => void;
  setStylistId: (id: string | null) => void;
  toggleService: (id: string) => void;
  setSelectedDate: (d: string | null) => void;
  setSelectedTime: (t: string | null) => void;
  setPhone: (p: string) => void;
  setNotes: (n: string) => void;
  goNext: () => void;
  goBack: () => void;
  reset: () => void;
  canGoNext: boolean;
}

type BookingStateType = { step: number; stylistId: string | null; selectedServices: string[]; selectedDate: string | null; selectedTime: string | null; phone: string; notes: string; };
const init: BookingStateType = { step: 1, stylistId: null, selectedServices: [], selectedDate: null, selectedTime: null, phone: '', notes: '' };

const BookingContext = createContext<BookingCtxType | undefined>(undefined);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<BookingStateType>(init);

  const setStep = useCallback((s: number) => setState(p => ({ ...p, step: s })), []);
  const setStylistId = useCallback((id: string | null) => setState(p => ({ ...p, stylistId: id })), []);
  const setSelectedDate = useCallback((d: string | null) => setState(p => ({ ...p, selectedDate: d })), []);
  const setSelectedTime = useCallback((t: string | null) => setState(p => ({ ...p, selectedTime: t })), []);
  const setPhone = useCallback((p: string) => setState(s => ({ ...s, phone: p })), []);
  const setNotes = useCallback((n: string) => setState(s => ({ ...s, notes: n })), []);
  const toggleService = useCallback((id: string) => setState(s => ({ ...s, selectedServices: s.selectedServices.includes(id) ? s.selectedServices.filter(x => x !== id) : [...s.selectedServices, id] })), []);
  const goNext = useCallback(() => setState(s => ({ ...s, step: Math.min(s.step + 1, 4) })), []);
  const goBack = useCallback(() => setState(s => ({ ...s, step: Math.max(s.step - 1, 1) })), []);
  const reset = useCallback(() => setState(init), []);
  const canGoNext = (state.step === 1 && state.stylistId !== null) || (state.step === 2 && state.selectedServices.length > 0) || (state.step === 3 && state.selectedDate !== null && state.selectedTime !== null) || state.step === 4;

  return <BookingContext.Provider value={{ ...state, setStep, setStylistId, toggleService, setSelectedDate, setSelectedTime, setPhone, setNotes, goNext, goBack, reset, canGoNext }}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const c = useContext(BookingContext);
  if (!c) throw new Error('useBooking must be used within BookingProvider');
  return c;
}
