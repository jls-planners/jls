// Client side checks for the consultation form. Messages come from i18n/strings.js in the visitor's language.
import { STRINGS } from '../i18n/strings';

export const RULES = {
  name: (v) => v.trim().length >= 2,
  phone: (v) => /^[6-9]\d{9}$/.test(v.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')),
  email: (v) => v.trim() === '' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
  service: (v) => v !== '',
  area: (v) => v.trim().length >= 2,
};


/** Returns an error message in the given language, or null when the value is valid. */
export const validateField = (name, value, lang = 'en') =>
  (RULES[name] && !RULES[name](value) ? (STRINGS[lang] || STRINGS.en).contact.errors[name] : null);
