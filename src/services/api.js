import axios from 'axios'

const api = axios.create({
  baseURL: 'https://dummyjson.com',
})

export async function fetchMockJobs() {
  const response = await api.get('/products')
  return response.data.products || []
}