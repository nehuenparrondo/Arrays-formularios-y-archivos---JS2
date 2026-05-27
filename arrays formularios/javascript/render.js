import { MAX_NUMBERS, MIN_NUMBERS } from "./config.js";

// Renderiza arrays numericos en pantalla usando forEach(), otro metodo pedido
// por el tema del TP y adecuado para crear elementos DOM.
export const renderNumberList = (listElement, emptyElement, numbers) => {
  listElement.innerHTML = "";
  emptyElement.hidden = numbers.length > 0;

  numbers.forEach((number) => {
    const item = document.createElement("li");
    item.className = "number-chip";
    item.textContent = number;
    listElement.appendChild(item);
  });
};

export const updateLoadedNumbersView = (elements, loadedNumbers) => {
  elements.loadCounter.textContent = `${loadedNumbers.length}/${MAX_NUMBERS}`;
  elements.downloadOriginal.disabled = loadedNumbers.length < MIN_NUMBERS || loadedNumbers.length > MAX_NUMBERS;
  renderNumberList(elements.loadedNumbersList, elements.emptyLoaded, loadedNumbers);
};

export const renderFilterResult = (elements, result) => {
  elements.validCount.textContent = result.usefulNumbers.length;
  elements.invalidCount.textContent = result.notUsefulCount;
  elements.validPercent.textContent = `${result.usefulPercent.toFixed(2)}%`;
  elements.usefulCounter.textContent = `${result.usefulNumbers.length} utiles`;
  elements.downloadFiltered.disabled = false;
  renderNumberList(elements.filteredNumbersList, elements.emptyFiltered, result.usefulNumbers);
};

export const resetFilterView = (elements) => {
  elements.validCount.textContent = "0";
  elements.invalidCount.textContent = "0";
  elements.validPercent.textContent = "0%";
  elements.usefulCounter.textContent = "0 utiles";
  elements.downloadFiltered.disabled = true;
  renderNumberList(elements.filteredNumbersList, elements.emptyFiltered, []);
};
