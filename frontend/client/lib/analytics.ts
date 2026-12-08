declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/** Tells Google Tag Manager a booking was created. Never pass customer details here. */
export function trackBookingSubmitted(booking: {
  transactionId?: string;
  value?: number;
  bookingType: string;
}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "booking_submitted",
    transaction_id: booking.transactionId,
    value: Number(booking.value) || 0,
    currency: "INR",
    booking_type: booking.bookingType,
  });
}

/** The visitor was handed to WhatsApp or email; we cannot know whether they pressed send. */
export function trackContactOpened(channel: "whatsapp" | "email") {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "contact_opened", contact_channel: channel });
}
