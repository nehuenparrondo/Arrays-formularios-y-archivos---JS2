import { isValidIntegerText, startsAndEndsWithSameDigit } from "./validation.js";

// Acepta numeros separados por saltos de linea, espacios, comas o punto y coma.
export const parseTxtNumbers = (content) => {
  return content
    .split(/[\s,;]+/)
    .map((item) => item.trim())
    .filter((item) => item !== "");
};

export const buildFilterReport = (usefulNumbers, notUsefulCount, usefulPercent) => {
  return [
    "Numeros utiles ordenados:",
    usefulNumbers.length > 0 ? usefulNumbers.join("\n") : "No hay numeros utiles.",
    "",
    `Cantidad de numeros utiles: ${usefulNumbers.length}`,
    `Cantidad de numeros no utiles: ${notUsefulCount}`,
    `Porcentaje de numeros utiles: ${usefulPercent.toFixed(2)}%`,
  ].join("\n");
};

export const processTxtContent = (content) => {
  const fileItems = parseTxtNumbers(content);
  const invalidItems = fileItems.filter((item) => !isValidIntegerText(item));

  if (fileItems.length === 0) {
    throw new Error("El archivo esta vacio o no contiene datos para leer.");
  }

  if (invalidItems.length > 0) {
    throw new Error("El archivo contiene datos invalidos. Solo se aceptan numeros enteros sin letras ni simbolos.");
  }

  // map(), filter() y sort() quedan representados de forma directa y verificable.
  const inputNumbers = fileItems.map(Number);
  const usefulNumbers = inputNumbers
    .filter((number) => startsAndEndsWithSameDigit(String(number)))
    .sort((a, b) => a - b);
  const notUsefulCount = inputNumbers.length - usefulNumbers.length;
  const usefulPercent = (usefulNumbers.length * 100) / inputNumbers.length;

  return {
    usefulNumbers,
    notUsefulCount,
    usefulPercent,
    report: buildFilterReport(usefulNumbers, notUsefulCount, usefulPercent),
  };
};
