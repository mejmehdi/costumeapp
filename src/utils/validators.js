// Email validation
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Phone validation (French format)
export const isValidPhone = (phone) => {
  const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
  const cleaned = phone.replace(/\s/g, '');
  return /^0[1-9]\d{8}$/.test(cleaned) || phoneRegex.test(phone);
};

// Password validation
export const isValidPassword = (password) => {
  // At least 6 characters
  return password && password.length >= 6;
};

export const isStrongPassword = (password) => {
  // At least 8 characters, one uppercase, one lowercase, one number
  const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
  return strongRegex.test(password);
};

// URL validation
export const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

// Date validation
export const isValidDate = (date) => {
  return date instanceof Date && !isNaN(date);
};

export const isFutureDate = (date) => {
  if (!isValidDate(date)) return false;
  return new Date(date) > new Date();
};

export const isPastDate = (date) => {
  if (!isValidDate(date)) return false;
  return new Date(date) < new Date();
};

// Number validation
export const isPositiveNumber = (value) => {
  const num = parseFloat(value);
  return !isNaN(num) && num > 0;
};

export const isInteger = (value) => {
  return Number.isInteger(Number(value));
};

// String validation
export const isNotEmpty = (value) => {
  return value !== null && value !== undefined && String(value).trim().length > 0;
};

export const hasMinLength = (value, minLength) => {
  return value && String(value).length >= minLength;
};

export const hasMaxLength = (value, maxLength) => {
  return value && String(value).length <= maxLength;
};

// Credit card validation (Luhn algorithm)
export const isValidCreditCard = (cardNumber) => {
  const cleaned = cardNumber.replace(/\s/g, '');
  if (!/^\d+$/.test(cleaned)) return false;
  
  let sum = 0;
  let isEven = false;
  
  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i]);
    
    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    
    sum += digit;
    isEven = !isEven;
  }
  
  return sum % 10 === 0;
};

export default {
  isValidEmail,
  isValidPhone,
  isValidPassword,
  isStrongPassword,
  isValidUrl,
  isValidDate,
  isFutureDate,
  isPastDate,
  isPositiveNumber,
  isInteger,
  isNotEmpty,
  hasMinLength,
  hasMaxLength,
  isValidCreditCard,
};

