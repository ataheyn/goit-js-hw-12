import SimpleLightbox from 'simplelightbox';
import 'simplelightbox/dist/simple-lightbox.min.css';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const title = document.querySelector('.results-title');
const suggestions = document.querySelector('.suggestions');
const lightbox = new SimpleLightbox('.gallery a', {
  captionsData: 'alt',
  captionDelay: 250,
});
export const form = document.querySelector('.form');
export const input = form.elements['search-text'];

suggestions.addEventListener('click', (event) => {
  const button = event.target.closest('[data-query]');
  if (!button) return;
  input.value = button.dataset.query;
  form.requestSubmit();
});

export function clearGallery() {
  gallery.replaceChildren();
  title.hidden = true;
  suggestions.hidden = true;
}

export function setLoading(loading) {
  loader.hidden = !loading;
  form.querySelector('button').disabled = loading;
}

export function renderImages(images, query) {
  const fragment = document.createDocumentFragment();
  for (const {
    webformatURL,
    largeImageURL,
    tags,
    likes,
    views,
    comments,
    downloads,
  } of images) {
    const item = document.createElement('li');
    item.className = 'gallery-item';
    const link = document.createElement('a');
    link.className = 'gallery-link';
    link.href = largeImageURL;
    const photo = document.createElement('img');
    photo.src = webformatURL;
    photo.alt = tags;
    photo.className = 'gallery-image';
    link.append(photo);
    const stats = document.createElement('dl');
    stats.className = 'stats';
    for (const [name, value] of Object.entries({
      Likes: likes,
      Views: views,
      Comments: comments,
      Downloads: downloads,
    })) {
      const pair = document.createElement('div');
      const label = document.createElement('dt');
      const count = document.createElement('dd');
      label.textContent = name;
      count.textContent = value;
      pair.append(label, count);
      stats.append(pair);
    }
    item.append(link, stats);
    fragment.append(item);
  }
  gallery.append(fragment);
  lightbox.refresh();
  title.textContent = `Results for “${query}”`;
  title.hidden = false;
}

export function noImages() {
  iziToast.error({
    message:
      'Sorry, there are no images matching your search query. Please try again!',
    position: 'topRight',
  });
}

export function showError(error) {
  iziToast.error({
    message:
      error.message === 'Missing API key'
        ? 'Set VITE_PIXABAY_API_KEY and rebuild the app.'
        : 'Could not load photos. Please try again.',
    position: 'topRight',
  });
}

export function endOfResults() {
  iziToast.info({
    message: "We're sorry, but you've reached the end of search results",
    position: 'topRight',
  });
}

export function scrollGallery() {
  const { height } = gallery.firstElementChild.getBoundingClientRect();
  window.scrollBy({ top: height * 2, behavior: 'smooth' });
}
