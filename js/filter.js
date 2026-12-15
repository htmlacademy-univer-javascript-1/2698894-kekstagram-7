const RANDOM_PICTURES_COUNT = 10;
const RANDOM_SORT_OFFSET = 0.5;

const FilterId = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filtersContainerElement = document.querySelector('.img-filters');
const filtersFormElement = filtersContainerElement.querySelector('.img-filters__form');

let currentFilter = FilterId.DEFAULT;
let activeFilterButtonElement = filtersFormElement.querySelector('.img-filters__button--active');
let defaultPictures = [];
let filterCallback = null;

const sortByComments = (pictureA, pictureB) => pictureB.comments.length - pictureA.comments.length;

const sortRandomly = () => Math.random() - RANDOM_SORT_OFFSET;

const getFilteredPictures = () => {
  switch (currentFilter) {
    case FilterId.RANDOM:
      return defaultPictures.slice().sort(sortRandomly).slice(0, RANDOM_PICTURES_COUNT);
    case FilterId.DISCUSSED:
      return defaultPictures.slice().sort(sortByComments);
    case FilterId.DEFAULT:
    default:
      return defaultPictures.slice();
  }
};

const onFiltersFormClick = (evt) => {
  const filterButtonElement = evt.target.closest('.img-filters__button');
  if (!filterButtonElement || (filterButtonElement.id === currentFilter && filterButtonElement.id !== FilterId.RANDOM)) {
    return;
  }

  activeFilterButtonElement.classList.remove('img-filters__button--active');
  filterButtonElement.classList.add('img-filters__button--active');
  activeFilterButtonElement = filterButtonElement;

  currentFilter = filterButtonElement.id;
  if (filterCallback) {
    filterCallback(getFilteredPictures());
  }
};

filtersFormElement.addEventListener('click', onFiltersFormClick);

const initFilters = (pictures, cb) => {
  defaultPictures = pictures.slice();
  filterCallback = cb;
  filtersContainerElement.classList.remove('img-filters--inactive');

  if (currentFilter !== FilterId.DEFAULT) {
    filterCallback(getFilteredPictures());
  }
};

export { initFilters };
