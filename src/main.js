import { getImagesByQuery, PER_PAGE } from './js/pixabay-api.js';
import {
  form,
  input,
  clearGallery,
  setLoading,
  renderImages,
  noImages,
  showError,
  endOfResults,
  scrollGallery,
} from './js/render-functions.js';

const loadMore = document.querySelector('.load-more');
let query = '';
let page = 1;
let loading = false;

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const term = input.value.trim();
  if (!term || loading) return;
  query = term;
  page = 1;
  clearGallery();
  loadPage();
});

loadMore.addEventListener('click', loadPage);

async function loadPage() {
  if (loading) return;
  loading = true;
  loadMore.hidden = true;
  setLoading(true);
  try {
    const { hits, totalHits } = await getImagesByQuery(query, page);
    if (!hits.length) {
      if (page === 1) noImages();
      else endOfResults();
      return;
    }
    renderImages(hits, query);
    if (page > 1) scrollGallery();
    if (hits.length < PER_PAGE || page * PER_PAGE >= totalHits) {
      endOfResults();
    } else {
      page++;
      loadMore.hidden = false;
    }
  } catch (error) {
    showError(error);
    loadMore.hidden = page === 1;
  } finally {
    loading = false;
    setLoading(false);
  }
}
