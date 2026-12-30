// Centralized EmailJS configuration — single source of truth for service/template IDs.
// Previously these constants were duplicated separately inside Booking.jsx and
// Contact.jsx; keeping them here means updating a key in one place instead of two.

export const EMAILJS_SERVICE_ID = 'service_1udk87c';
export const EMAILJS_PUBLIC_KEY = 'e5A6FdMkGSbqfNHIj';

// The internal template links to the client template in EmailJS's Auto-Reply
// settings. Both templates must have reCAPTCHA verification enabled.
export const EMAILJS_CLIENT_TEMPLATE_ID = 'template_auto8810';
export const EMAILJS_INTERNAL_TEMPLATE_ID = 'template_note70981!';
