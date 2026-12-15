import { showBigPicture } from './big-picture.js';

const pictureTemplateElement = document.querySelector('#picture')
  .content
  .querySelector('.picture');
const picturesContainerElement = document.querySelector('.pictures');

const createThumbnail = (picture) => {
  const { url, description, likes, comments } = picture;
  const thumbnailElement = pictureTemplateElement.cloneNode(true);
  const thumbnailImageElement = thumbnailElement.querySelector('.picture__img');

  thumbnailImageElement.src = url;
  thumbnailImageElement.alt = description;
  thumbnailElement.querySelector('.picture__likes').textContent = likes;
  thumbnailElement.querySelector('.picture__comments').textContent = comments.length;

  const onThumbnailClick = (evt) => {
    evt.preventDefault();
    showBigPicture(picture);
  };

  thumbnailElement.addEventListener('click', onThumbnailClick);

  return thumbnailElement;
};

const renderThumbnails = (pictures) => {
  picturesContainerElement.querySelectorAll('.picture').forEach((pictureElement) => pictureElement.remove());
  const fragment = document.createDocumentFragment();

  pictures.forEach((picture) => {
    fragment.append(createThumbnail(picture));
  });

  picturesContainerElement.append(fragment);
};

export { renderThumbnails };
