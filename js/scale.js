const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const DEFAULT_SCALE = 100;
const DECIMAL_BASE = 10;

const scaleSmallerButtonElement = document.querySelector('.scale__control--smaller');
const scaleBiggerButtonElement = document.querySelector('.scale__control--bigger');
const scaleValueElement = document.querySelector('.scale__control--value');
const previewImageElement = document.querySelector('.img-upload__preview img');

const scaleImage = (value) => {
  scaleValueElement.value = `${value}%`;
  scaleValueElement.setAttribute('value', `${value}%`);
  previewImageElement.style.transform = `scale(${value / MAX_SCALE})`;
};

const onSmallerButtonClick = () => {
  const currentValue = parseInt(scaleValueElement.value, DECIMAL_BASE);
  const newValue = Math.max(currentValue - SCALE_STEP, MIN_SCALE);
  if (newValue !== currentValue) {
    scaleImage(newValue);
  }
};

const onBiggerButtonClick = () => {
  const currentValue = parseInt(scaleValueElement.value, DECIMAL_BASE);
  const newValue = Math.min(currentValue + SCALE_STEP, MAX_SCALE);
  if (newValue !== currentValue) {
    scaleImage(newValue);
  }
};

const resetScale = () => {
  scaleImage(DEFAULT_SCALE);
};

const initScale = () => {
  scaleSmallerButtonElement.addEventListener('click', onSmallerButtonClick);
  scaleBiggerButtonElement.addEventListener('click', onBiggerButtonClick);
};

export { initScale, resetScale };
