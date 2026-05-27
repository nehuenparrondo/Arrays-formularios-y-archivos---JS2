// Estado central de la aplicacion. Se mantiene separado para que los eventos
// no mezclen datos cargados, resultados filtrados y enlaces temporales.
export const state = {
  loadedNumbers: [],
  filteredNumbers: [],
  lastFilterReport: "",
  originalFileUrl: "",
  filteredFileUrl: "",
};
