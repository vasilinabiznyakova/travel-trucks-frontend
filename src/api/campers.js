import axios from 'axios';

const api = axios.create({
  baseURL: 'https://66b1f8e71ca8ad33d4f5f63e.mockapi.io',
});

export async function getCampers(params = {}) {
  const { data } = await api.get('/campers', { params });
  return data;
}

export async function getCamperById(id) {
  const { data } = await api.get(`/campers/${id}`);
  return data;
}
