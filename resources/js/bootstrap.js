import axios from 'axios'

window.axios = axios
axios.defaults.baseURL = window.APP_URL + '/api'
axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest'
axios.defaults.withCredentials = true

axios.interceptors.request.use(config => {
    const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content')
    if (token) {
        config.headers['X-CSRF-TOKEN'] = token
    }
    return config
})

axios.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 401) {
            window.location.href = '/login'
        }
        if (error.response?.status === 419) {
            window.location.reload()
        }
        return Promise.reject(error)
    }
)
