export const isValidEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());

export const isValidPhone = (value) =>
  /^\d{10}$/.test(String(value).replace(/\D/g, ""));

export const isValidPostalCode = (value) =>
  /^\d{5,6}$/.test(String(value).trim());

export const isValidCardNumber = (value) =>
  /^\d{16}$/.test(String(value).replace(/\s/g, ""));

export const isValidExpiry = (value) =>
  /^(0[1-9]|1[0-2])\/\d{2}$/.test(String(value).trim());

export const isValidCvv = (value) =>
  /^\d{3,4}$/.test(String(value).trim());
