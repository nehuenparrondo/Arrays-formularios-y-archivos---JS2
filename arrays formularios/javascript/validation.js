// Sanitiza mientras el usuario escribe: conserva solo digitos.
export const sanitizeIntegerText = (value) => value.replace(/[^\d]/g, "");

// Valida numeros enteros positivos escritos como texto.
export const isValidIntegerText = (value) => /^\d+$/.test(value);

// Regla central del Punto 2: el primer y ultimo digito deben coincidir.
export const startsAndEndsWithSameDigit = (numberText) => {
  const normalized = String(Number(numberText));
  return normalized[0] === normalized[normalized.length - 1];
};

export const isTxtFile = (file) => {
  return file.name.toLowerCase().endsWith(".txt") || file.type === "text/plain";
};
