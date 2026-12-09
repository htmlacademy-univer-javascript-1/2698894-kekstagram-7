const DEFAULT_DEBOUNCE_DELAY = 500;
const ESCAPE_KEY = 'Escape';

const isEscapeKey = (evt) => evt.key === ESCAPE_KEY;

const debounce = (callback, timeoutDelay = DEFAULT_DEBOUNCE_DELAY) => {
  let timeoutId;
  return (...parameters) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...parameters), timeoutDelay);
  };
};

export { isEscapeKey, debounce };
