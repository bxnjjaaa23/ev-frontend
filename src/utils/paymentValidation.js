const storageKey = (userId) => `cards_${userId}`;

export const sanitizeCardNumber = (value = "") => value.replace(/\s+/g, "");

const luhnCheck = (value) => {
  const digits = value.replace(/\D/g, "");
  if (digits.length < 13 || digits.length > 19) return false;

  let sum = 0;
  let shouldDouble = false;

  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let digit = parseInt(digits[i], 10);

    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
};

export const validatePayment = ({ nombre, numero, expiracion, cvv }) => {
  if (!nombre || nombre.trim().length < 3) {
    return "Debes ingresar el nombre del titular.";
  }

  const cardSanitized = sanitizeCardNumber(numero);
  if (!luhnCheck(cardSanitized)) {
    return "Número de tarjeta inválido.";
  }

  const expDate = parseExpiration(expiracion);
  if (!expDate) {
    return "La expiración debe tener el formato MM/AA.";
  }

  if (expDate <= new Date()) {
    return "La tarjeta está expirada.";
  }

  const cvvSanitized = String(cvv || "").trim();
  if (!/^\d{3,4}$/.test(cvvSanitized)) {
    return "El CVV debe tener 3 o 4 dígitos.";
  }

  return null;
};

export const maskCardNumber = (numero = "") => {
  const digits = sanitizeCardNumber(numero);
  const last4 = digits.slice(-4);
  return `**** **** **** ${last4}`;
};

export const formatExpirationInput = (value = "") => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) {
    return digits;
  }
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
};

export const loadSavedCards = (userId) => {
  if (!userId || typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(storageKey(userId));
    const parsed = stored ? JSON.parse(stored) : [];
    const validCards = parsed.filter((card) => !isExpired(card.expiracion));
    if (validCards.length !== parsed.length) {
      saveSavedCards(userId, validCards);
    }
    return validCards;
  } catch (err) {
    console.warn("No se pudieron cargar las tarjetas guardadas:", err);
    return [];
  }
};

export const saveSavedCards = (userId, cards) => {
  if (!userId || typeof window === "undefined") return;
  localStorage.setItem(storageKey(userId), JSON.stringify(cards));
};

export const addSavedCard = (userId, card) => {
  const cards = loadSavedCards(userId);
  const next = [...cards, card];
  saveSavedCards(userId, next);
  return next;
};

export const removeSavedCard = (userId, id) => {
  const cards = loadSavedCards(userId).filter((c) => c.id !== id);
  saveSavedCards(userId, cards);
  return cards;
};
const parseExpiration = (exp) => {
  const match = exp?.match(/^(\d{2})\/(\d{2}|\d{4})$/);
  if (!match) return null;
  const month = parseInt(match[1], 10);
  let year = parseInt(match[2], 10);
  if (month < 1 || month > 12) return null;
  if (year < 100) year += 2000;
  const date = new Date(year, month - 1, 1);
  date.setMonth(date.getMonth() + 1);
  return date;
};

const isExpired = (exp) => {
  const expDate = parseExpiration(exp);
  if (!expDate) return true;
  return expDate <= new Date();
};
