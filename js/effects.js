const DEFAULT_EFFECT_NAME = 'none';
const DECIMAL_PLACES = 1;

const effectToSettings = {
  none: {
    min: 0,
    max: 100,
    step: 1,
    unit: '',
    filter: '',
  },
  chrome: {
    min: 0,
    max: 1,
    step: 0.1,
    unit: '',
    filter: 'grayscale',
  },
  sepia: {
    min: 0,
    max: 1,
    step: 0.1,
    unit: '',
    filter: 'sepia',
  },
  marvin: {
    min: 0,
    max: 100,
    step: 1,
    unit: '%',
    filter: 'invert',
  },
  phobos: {
    min: 0,
    max: 3,
    step: 0.1,
    unit: 'px',
    filter: 'blur',
  },
  heat: {
    min: 1,
    max: 3,
    step: 0.1,
    unit: '',
    filter: 'brightness',
  },
};

const previewImageElement = document.querySelector('.img-upload__preview img');
const effectLevelContainerElement = document.querySelector('.img-upload__effect-level');
const effectLevelSliderElement = document.querySelector('.effect-level__slider');
const effectLevelValueElement = document.querySelector('.effect-level__value');
const effectsListElement = document.querySelector('.effects__list');
const defaultEffectElement = document.querySelector('#effect-none');

let currentEffect = effectToSettings[DEFAULT_EFFECT_NAME];

const isDefaultEffect = () => currentEffect === effectToSettings[DEFAULT_EFFECT_NAME];

const updateSlider = () => {
  if (isDefaultEffect()) {
    effectLevelContainerElement.classList.add('hidden');
    previewImageElement.style.filter = '';
    effectLevelValueElement.value = '';
    return;
  }

  effectLevelContainerElement.classList.remove('hidden');
  effectLevelSliderElement.noUiSlider.updateOptions({
    range: {
      min: currentEffect.min,
      max: currentEffect.max,
    },
    start: currentEffect.max,
    step: currentEffect.step,
  });
};

const onEffectsListChange = (evt) => {
  const effectRadioElement = evt.target.closest('.effects__radio');
  if (!effectRadioElement) {
    return;
  }

  currentEffect = effectToSettings[effectRadioElement.value];
  updateSlider();
};

const onSliderUpdate = () => {
  if (isDefaultEffect()) {
    return;
  }

  const sliderValue = effectLevelSliderElement.noUiSlider.get();
  effectLevelValueElement.value = sliderValue;
  previewImageElement.style.filter = `${currentEffect.filter}(${sliderValue}${currentEffect.unit})`;
};

const resetEffects = () => {
  currentEffect = effectToSettings[DEFAULT_EFFECT_NAME];
  defaultEffectElement.checked = true;
  updateSlider();
};

const initEffects = () => {
  const defaultEffect = effectToSettings[DEFAULT_EFFECT_NAME];

  noUiSlider.create(effectLevelSliderElement, {
    range: {
      min: defaultEffect.min,
      max: defaultEffect.max,
    },
    start: defaultEffect.max,
    step: defaultEffect.step,
    connect: 'lower',
    format: {
      to(value) {
        return String(Number(value.toFixed(DECIMAL_PLACES)));
      },
      from(value) {
        return parseFloat(value);
      },
    },
  });

  effectLevelContainerElement.classList.add('hidden');
  effectsListElement.addEventListener('change', onEffectsListChange);
  effectLevelSliderElement.noUiSlider.on('update', onSliderUpdate);
};

export { initEffects, resetEffects };
