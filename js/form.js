import { isEscapeKey } from './util.js';
import { initScale, resetScale } from './scale.js';
import { initEffects, resetEffects } from './effects.js';
import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './message.js';

const MAX_HASHTAGS_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[a-zа-яё0-9]{1,19}$/i;
const FILE_TYPES = ['gif', 'jpg', 'jpeg', 'png'];
const DEFAULT_PREVIEW_SRC = 'img/upload-default-image.jpg';

const SubmitButtonText = {
  IDLE: 'Опубликовать',
  SENDING: 'Публикую...',
};

const ValidationErrorText = {
  TOO_MANY_HASHTAGS: 'Нельзя указать больше пяти хэш-тегов',
  DUPLICATE_HASHTAGS: 'Один и тот же хэш-тег не может быть использован дважды',
  INVALID_HASHTAG: 'Введён невалидный хэш-тег',
  LONG_COMMENT: 'Длина комментария не может составлять больше 140 символов',
};

const ValidatorPriority = {
  COUNT: 3,
  UNIQUE: 2,
  FORMAT: 1,
};

const formElement = document.querySelector('.img-upload__form');
const overlayElement = formElement.querySelector('.img-upload__overlay');
const fileFieldElement = formElement.querySelector('.img-upload__input');
const cancelButtonElement = formElement.querySelector('.img-upload__cancel');
const hashtagsFieldElement = formElement.querySelector('.text__hashtags');
const commentFieldElement = formElement.querySelector('.text__description');
const submitButtonElement = formElement.querySelector('.img-upload__submit');
const previewImageElement = formElement.querySelector('.img-upload__preview img');
const effectsPreviewElements = formElement.querySelectorAll('.effects__preview');

let currentPreviewUrl = null;

const pristine = new Pristine(formElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
});

const normalizeTags = (tagString) => {
  const trimmedTagString = tagString.trim();
  return trimmedTagString ? trimmedTagString.split(/\s+/) : [];
};

const validateHashtagsCount = (value) => normalizeTags(value).length <= MAX_HASHTAGS_COUNT;

const validateHashtagsUnique = (value) => {
  const lowerCaseTags = normalizeTags(value).map((tag) => tag.toLowerCase());
  return lowerCaseTags.length === new Set(lowerCaseTags).size;
};

const validateHashtagsFormat = (value) => {
  const tags = normalizeTags(value);
  return tags.every((tag) => HASHTAG_PATTERN.test(tag));
};

const validateCommentLength = (value) => value.length <= MAX_COMMENT_LENGTH;

const initValidation = () => {
  pristine.addValidator(
    hashtagsFieldElement,
    validateHashtagsCount,
    ValidationErrorText.TOO_MANY_HASHTAGS,
    ValidatorPriority.COUNT,
    true
  );

  pristine.addValidator(
    hashtagsFieldElement,
    validateHashtagsUnique,
    ValidationErrorText.DUPLICATE_HASHTAGS,
    ValidatorPriority.UNIQUE,
    true
  );

  pristine.addValidator(
    hashtagsFieldElement,
    validateHashtagsFormat,
    ValidationErrorText.INVALID_HASHTAG,
    ValidatorPriority.FORMAT,
    true
  );

  pristine.addValidator(
    commentFieldElement,
    validateCommentLength,
    ValidationErrorText.LONG_COMMENT
  );
};

const blockSubmitButton = () => {
  submitButtonElement.disabled = true;
  submitButtonElement.textContent = SubmitButtonText.SENDING;
};

const unblockSubmitButton = () => {
  submitButtonElement.disabled = false;
  submitButtonElement.textContent = SubmitButtonText.IDLE;
};

const isValidFileType = (file) => {
  const fileName = file.name.toLowerCase();
  return FILE_TYPES.some((fileType) => fileName.endsWith(fileType));
};

const revokePreviewUrl = () => {
  if (currentPreviewUrl) {
    URL.revokeObjectURL(currentPreviewUrl);
    currentPreviewUrl = null;
  }
};

const openForm = () => {
  overlayElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
  resetScale();
  resetEffects();
  document.addEventListener('keydown', onDocumentKeydown);
};

const closeForm = () => {
  formElement.reset();
  pristine.reset();
  resetScale();
  resetEffects();
  revokePreviewUrl();
  previewImageElement.src = DEFAULT_PREVIEW_SRC;
  effectsPreviewElements.forEach((previewElement) => {
    previewElement.style.backgroundImage = '';
  });
  overlayElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
};

const isTextFieldFocused = () =>
  document.activeElement === hashtagsFieldElement || document.activeElement === commentFieldElement;

const isErrorMessageShown = () => Boolean(document.querySelector('.error'));

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt) && !isTextFieldFocused() && !isErrorMessageShown()) {
    evt.preventDefault();
    closeForm();
  }
}

const onFileFieldChange = () => {
  const file = fileFieldElement.files[0];
  if (file && isValidFileType(file)) {
    revokePreviewUrl();
    currentPreviewUrl = URL.createObjectURL(file);
    previewImageElement.src = currentPreviewUrl;
    effectsPreviewElements.forEach((previewElement) => {
      previewElement.style.backgroundImage = `url(${currentPreviewUrl})`;
    });
  }

  openForm();
};

const onCancelButtonClick = (evt) => {
  evt.preventDefault();
  closeForm();
};

const onFormSubmit = (evt) => {
  evt.preventDefault();
  const isValid = pristine.validate();

  if (isValid) {
    pristine.reset();
    blockSubmitButton();
    sendData(new FormData(evt.target))
      .then(() => {
        closeForm();
        showSuccessMessage();
      })
      .catch(() => {
        showErrorMessage();
      })
      .finally(unblockSubmitButton);
  }
};

const initForm = () => {
  initValidation();
  initScale();
  initEffects();
  fileFieldElement.addEventListener('change', onFileFieldChange);
  cancelButtonElement.addEventListener('click', onCancelButtonClick);
  formElement.addEventListener('submit', onFormSubmit);
};

export { initForm };
