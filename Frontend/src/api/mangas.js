import { api } from './client'

export async function listMangas() {
  const { data } = await api.get('/mangas')
  return data
}

export async function createManga(payload) {
  const { data } = await api.post('/mangas', payload)
  return data
}

export async function updateManga(id, payload) {
  const { data } = await api.put(`/mangas/${id}`, payload)
  return data
}

export async function deleteManga(id) {
  await api.delete(`/mangas/${id}`)
}

