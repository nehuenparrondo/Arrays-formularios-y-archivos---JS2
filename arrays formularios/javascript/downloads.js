// Los enlaces blob permiten descargar TXT sin depender de un servidor backend.
// Tambien quedan visibles como respaldo si el navegador bloquea el click automatico.
export const clearDownloadLink = (linkElement, url) => {
  if (url) {
    URL.revokeObjectURL(url);
  }

  linkElement.hidden = true;
  linkElement.removeAttribute("href");
  linkElement.removeAttribute("download");
  return "";
};

export const prepareDownloadLink = (linkElement, filename, content, previousUrl) => {
  if (previousUrl) {
    URL.revokeObjectURL(previousUrl);
  }

  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  linkElement.href = url;
  linkElement.download = filename;
  linkElement.hidden = false;
  return url;
};

export const downloadPreparedFile = (linkElement) => {
  linkElement.click();
};
