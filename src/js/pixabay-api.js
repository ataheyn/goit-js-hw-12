import axios from 'axios';
const key = import.meta.env.VITE_PIXABAY_API_KEY;
export const PER_PAGE = 20;

export async function getImagesByQuery(query, page) {
  if (!key) throw new Error('Missing API key');
  const { data } = await axios.get('https://pixabay.com/api/', {
    params: {
      key,
      q: query,
      image_type: 'photo',
      orientation: 'horizontal',
      safesearch: true,
      page,
      per_page: PER_PAGE,
    },
  });
  return data;
}
