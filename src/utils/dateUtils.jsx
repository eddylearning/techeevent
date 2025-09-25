// src/utils/dateUtils.js
// /**
//  * Format a date string to a localized date string
//  * @param {string} dateString - ISO date string
//  * @param {string} [locale='en-US'] - Locale for formatting
//  * @returns {string} Formatted date string
//  */
// export const formatDate = (dateString, locale = 'en-US') => {
//   const options = { year: 'numeric', month: 'long', day: 'numeric' };
//   return new Date(dateString).toLocaleDateString(locale, options);
// };

// // /**
// //  * Format a date string to a localized time string
// //  * @param {string} dateString - ISO date string
// //  * @param {string} [locale='en-US'] - Locale for formatting
// //  * @returns {string} Formatted time string
// // //  *
// export const formatTime = (dateString, locale = 'en-US') => {
//   const options = { hour: '2-digit', minute: '2-digit' };
//   return new Date(dateString).toLocaleTimeString(locale, options);
// };

// // /**
// //  * Format a date string to a localized date and time string
// //  * @param {string} dateString - ISO date string
// //  * @param {string} [locale='en-US'] - Locale for formatting
// //  * @returns {string} Formatted date and time string
// //  */
// export const formatDateTime = (dateString, locale = 'en-US') => {
//   const date = formatDate(dateString, locale);
//   const time = formatTime(dateString, locale);
//   return `${date} at ${time}`;
// };

// // /**
// //  * Check if a date is in the past
// //  * @param {string} dateString - ISO date string
// //  * @returns {boolean} True if the date is in the past
// //  */
// export const isPast = (dateString) => {
//   return new Date(dateString) < new Date();
// };

// // /**
// //  * Check if a date is in the future
// //  * @param {string} dateString - ISO date string
// //  * @returns {boolean} True if the date is in the future
// //  */
// export const isFuture = (dateString) => {
//   return new Date(dateString) > new Date();
// };

export const formatDate = (date, options = {}) => {
  const defaultOptions = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  return new Date(date).toLocaleDateString(
    undefined, 
    { ...defaultOptions, ...options }
  );
};

export const formatDateTime = (date) => {
  return new Date(date).toLocaleString();
};

export const formatTime = (date) => {
  return new Date(date).toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });
};

export const isEventUpcoming = (eventDate) => {
  return new Date(eventDate) > new Date();
};

export const isEventPast = (eventDate) => {
  return new Date(eventDate) < new Date();
};

export const getDaysUntilEvent = (eventDate) => {
  const today = new Date();
  const event = new Date(eventDate);
  const diffTime = event - today;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};