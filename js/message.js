import { isEscapeKey } from './util.js';

const ALERT_SHOW_TIME = 5000;

const successTemplateElement = document.querySelector('#success')
  .content
  .querySelector('.success');
const errorTemplateElement = document.querySelector('#error')
  .content
  .querySelector('.error');

const showMessage = (templateElement, closeButtonSelector) => {
  const messageElement = templateElement.cloneNode(true);
  document.body.append(messageElement);

  const closeButtonElement = messageElement.querySelector(closeButtonSelector);

  const closeMessage = () => {
    messageElement.remove();
    document.removeEventListener('keydown', onDocumentKeydown);
  };

  const onCloseButtonClick = () => {
    closeMessage();
  };

  const onOverlayClick = (evt) => {
    if (evt.target === messageElement) {
      closeMessage();
    }
  };

  function onDocumentKeydown(evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      closeMessage();
    }
  }

  closeButtonElement.addEventListener('click', onCloseButtonClick);
  messageElement.addEventListener('click', onOverlayClick);
  document.addEventListener('keydown', onDocumentKeydown);
};

const showSuccessMessage = () => {
  showMessage(successTemplateElement, '.success__button');
};

const showErrorMessage = () => {
  showMessage(errorTemplateElement, '.error__button');
};

const showAlert = (message) => {
  const alertElement = document.createElement('div');
  alertElement.classList.add('data-error');
  alertElement.textContent = message;

  document.body.append(alertElement);

  setTimeout(() => {
    alertElement.remove();
  }, ALERT_SHOW_TIME);
};

export { showSuccessMessage, showErrorMessage, showAlert };
