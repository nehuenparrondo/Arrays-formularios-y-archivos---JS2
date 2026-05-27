import { FILE_NAMES, MAX_NUMBERS, MIN_NUMBERS } from "./config.js";
import { elements } from "./dom.js";
import { clearDownloadLink, downloadPreparedFile, prepareDownloadLink } from "./downloads.js";
import { processTxtContent } from "./fileProcessor.js";
import { setMessage } from "./messages.js";
import { renderFilterResult, resetFilterView, updateLoadedNumbersView } from "./render.js";
import { state } from "./state.js";
import { isTxtFile, isValidIntegerText, sanitizeIntegerText } from "./validation.js";

const buildOriginalFileContent = () => state.loadedNumbers.join("\n");

const resetOriginalDownload = () => {
  state.originalFileUrl = clearDownloadLink(elements.originalDownloadLink, state.originalFileUrl);
};

const resetFilterState = () => {
  state.filteredNumbers = [];
  state.lastFilterReport = "";
  state.filteredFileUrl = clearDownloadLink(elements.filteredDownloadLink, state.filteredFileUrl);
  resetFilterView(elements);
};

const saveFilterResult = (result) => {
  state.filteredNumbers = result.usefulNumbers;
  state.lastFilterReport = result.report;
  renderFilterResult(elements, result);
};

const readTxtFile = (file) => {
  const reader = new FileReader();

  reader.onload = () => {
    try {
      const result = processTxtContent(String(reader.result));
      saveFilterResult(result);
      setMessage(elements.filterStatus, "Archivo leido y filtrado correctamente.");
    } catch (error) {
      resetFilterState();
      setMessage(elements.fileError, error.message);
    }
  };

  reader.onerror = () => {
    resetFilterState();
    setMessage(elements.fileError, "No se pudo leer el archivo seleccionado.");
  };

  reader.readAsText(file);
};

const handleTxtFile = (file) => {
  setMessage(elements.fileError);
  setMessage(elements.filterStatus);
  resetFilterState();

  if (!file) {
    elements.dropZoneFileName.textContent = "Solo archivos .txt";
    return;
  }

  if (!isTxtFile(file)) {
    elements.txtFile.value = "";
    elements.dropZoneFileName.textContent = "Solo archivos .txt";
    setMessage(elements.fileError, "El archivo debe ser de tipo TXT.");
    return;
  }

  elements.dropZoneFileName.textContent = file.name;
  readTxtFile(file);
};

const bindNumberFormEvents = () => {
  elements.numberInput.addEventListener("input", () => {
    const sanitizedValue = sanitizeIntegerText(elements.numberInput.value);

    if (elements.numberInput.value !== sanitizedValue) {
      setMessage(elements.numberError, "Solo se permiten numeros enteros sin letras ni simbolos.");
    } else {
      setMessage(elements.numberError);
    }

    elements.numberInput.value = sanitizedValue;
  });

  elements.numberForm.addEventListener("submit", (event) => {
    event.preventDefault();
    setMessage(elements.downloadStatus);

    const value = elements.numberInput.value.trim();

    if (!isValidIntegerText(value)) {
      setMessage(elements.numberError, "Ingresa un numero entero valido.");
      return;
    }

    if (state.loadedNumbers.length >= MAX_NUMBERS) {
      setMessage(elements.numberError, `Ya cargaste el maximo permitido de ${MAX_NUMBERS} numeros.`);
      return;
    }

    state.loadedNumbers.push(Number(value));
    elements.numberInput.value = "";
    setMessage(elements.numberError);
    resetOriginalDownload();
    updateLoadedNumbersView(elements, state.loadedNumbers);
  });

  elements.clearNumbers.addEventListener("click", () => {
    state.loadedNumbers.splice(0, state.loadedNumbers.length);
    setMessage(elements.numberError);
    setMessage(elements.downloadStatus);
    resetOriginalDownload();
    updateLoadedNumbersView(elements, state.loadedNumbers);
  });

  elements.downloadOriginal.addEventListener("click", () => {
    if (state.loadedNumbers.length < MIN_NUMBERS) {
      setMessage(elements.numberError, `Para terminar necesitas cargar al menos ${MIN_NUMBERS} numeros.`);
      return;
    }

    state.originalFileUrl = prepareDownloadLink(
      elements.originalDownloadLink,
      FILE_NAMES.original,
      buildOriginalFileContent(),
      state.originalFileUrl,
    );
    downloadPreparedFile(elements.originalDownloadLink);
    setMessage(elements.downloadStatus, "Archivo TXT generado. Si no se descargo automaticamente, usa el enlace que aparece debajo.");
  });
};

const bindFileEvents = () => {
  elements.txtFile.addEventListener("change", () => {
    handleTxtFile(elements.txtFile.files[0]);
  });

  elements.dropZone.addEventListener("click", () => {
    elements.txtFile.click();
  });

  elements.dropZone.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      elements.txtFile.click();
    }
  });

  elements.dropZone.addEventListener("dragover", (event) => {
    event.preventDefault();
    elements.dropZone.classList.add("is-dragging");
  });

  elements.dropZone.addEventListener("dragleave", () => {
    elements.dropZone.classList.remove("is-dragging");
  });

  elements.dropZone.addEventListener("drop", (event) => {
    event.preventDefault();
    elements.dropZone.classList.remove("is-dragging");
    handleTxtFile(event.dataTransfer.files[0]);
  });

  elements.downloadFiltered.addEventListener("click", () => {
    if (!state.lastFilterReport) {
      setMessage(elements.fileError, "Primero subi y procesa un archivo TXT valido.");
      return;
    }

    state.filteredFileUrl = prepareDownloadLink(
      elements.filteredDownloadLink,
      FILE_NAMES.filtered,
      state.lastFilterReport,
      state.filteredFileUrl,
    );
    downloadPreparedFile(elements.filteredDownloadLink);
    setMessage(elements.filterStatus, "Archivo TXT filtrado generado. Si no se descargo automaticamente, usa el enlace que aparece debajo.");
  });
};

const bindInterfaceEvents = () => {
  elements.themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDarkMode = document.body.classList.contains("dark-mode");
    elements.themeLabel.textContent = isDarkMode ? "Modo dia" : "Modo noche";
  });

  elements.backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    elements.backToTop.classList.toggle("is-visible", window.scrollY > 260);
  });
};

const initApp = () => {
  bindNumberFormEvents();
  bindFileEvents();
  bindInterfaceEvents();
  updateLoadedNumbersView(elements, state.loadedNumbers);
  resetFilterState();
};

initApp();
