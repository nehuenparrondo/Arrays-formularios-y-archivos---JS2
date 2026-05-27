// Todos los avisos se escriben en pantalla, porque la consigna pide errores
// y mensajes visibles dentro de la pagina.
export const setMessage = (element, message = "") => {
  element.textContent = message;
};
