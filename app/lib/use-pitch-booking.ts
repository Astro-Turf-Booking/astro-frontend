"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  DEFAULT_SELECTED_SLOTS,
  formatMatchInvite,
  generateBookingId,
  saveBooking,
  type Booking,
  type Pitch,
} from "./turfs";

export function usePitchBooking(onNotify: (msg: string) => void) {
  const [selectedSlots, setSelectedSlots] = useState<Record<string, string>>(
    DEFAULT_SELECTED_SLOTS,
  );

  const bookingDialog = useRef<HTMLDialogElement>(null);
  const [activePitchForBooking, setActivePitchForBooking] =
    useState<Pitch | null>(null);
  const [bookingDate, setBookingDate] = useState<string>("Tonight");
  const [bookingSlot, setBookingSlot] = useState<string>("");
  const [matchName, setMatchName] = useState<string>("");
  const [captainName, setCaptainName] = useState<string>("");
  const [squadSize, setSquadSize] = useState<number>(10);
  const [bookingSuccess, setBookingSuccess] = useState<Booking | null>(null);

  function selectSlot(pitchId: string, slot: string) {
    setSelectedSlots((prev) => ({ ...prev, [pitchId]: slot }));
  }

  function openBookingModal(pitch: Pitch) {
    setActivePitchForBooking(pitch);
    const chosenSlot = selectedSlots[pitch.id] || pitch.slots[0] || "19:00";
    setBookingSlot(chosenSlot);
    setBookingDate("Tonight");
    setMatchName(`${pitch.format[0]} Match`);
    setCaptainName("");
    setSquadSize(
      pitch.format.includes("11-a-side")
        ? 22
        : pitch.format.includes("7-a-side")
          ? 14
          : 10,
    );
    setBookingSuccess(null);
    bookingDialog.current?.showModal();
  }

  function handleBookingSubmit(e: FormEvent) {
    e.preventDefault();
    if (!activePitchForBooking) return;

    const newBooking: Booking = {
      id: generateBookingId(),
      pitchId: activePitchForBooking.id,
      pitchName: activePitchForBooking.name,
      location: activePitchForBooking.location,
      date: bookingDate,
      slot: bookingSlot,
      matchName: matchName.trim() || `${activePitchForBooking.name} Match`,
      captain: captainName.trim() || "Squad Captain",
      price: activePitchForBooking.pricePerHour,
      format: activePitchForBooking.format[0],
      createdAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    saveBooking(newBooking);
    setBookingSuccess(newBooking);
    onNotify(`Pitch reserved: ${activePitchForBooking.name} at ${bookingSlot}!`);
  }

  function copyMatchInvite(booking: Booking) {
    const inviteText = formatMatchInvite(booking, squadSize);
    navigator.clipboard?.writeText(inviteText);
    onNotify("Match invite copied to clipboard for your WhatsApp squad!");
  }

  return {
    selectedSlots,
    selectSlot,
    bookingDialog,
    activePitchForBooking,
    bookingDate,
    setBookingDate,
    bookingSlot,
    setBookingSlot,
    matchName,
    setMatchName,
    captainName,
    setCaptainName,
    squadSize,
    setSquadSize,
    bookingSuccess,
    openBookingModal,
    handleBookingSubmit,
    copyMatchInvite,
  };
}
