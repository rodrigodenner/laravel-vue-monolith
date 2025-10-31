import { apiGet, apiPost, apiPut, apiDelete } from '@/infra/http/ApiClient'

export const getUsers = () => apiGet('/users')

export const getUser = (id) => apiGet(`/users/${id}`)

export const createUser = (userData) => apiPost('/users', userData)

export const updateUser = (id, userData) => apiPut(`/users/${id}`, userData)

export const deleteUser = (id) => apiDelete(`/users/${id}`)
