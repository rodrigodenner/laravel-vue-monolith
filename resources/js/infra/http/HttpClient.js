export class HttpClient {
    constructor(baseURL = '') {
        this.baseURL = baseURL
    }

    async get(endpoint, options = {}) {
        const response = await axios.get(this.buildUrl(endpoint), options)
        return response.data
    }

    async post(endpoint, data = {}, options = {}) {
        const response = await axios.post(this.buildUrl(endpoint), data, options)
        return response.data
    }

    async put(endpoint, data = {}, options = {}) {
        const response = await axios.put(this.buildUrl(endpoint), data, options)
        return response.data
    }

    async patch(endpoint, data = {}, options = {}) {
        const response = await axios.patch(this.buildUrl(endpoint), data, options)
        return response.data
    }

    async delete(endpoint, options = {}) {
        const response = await axios.delete(this.buildUrl(endpoint), options)
        return response.data
    }

    buildUrl(endpoint) {
        return `${this.baseURL}${endpoint}`
    }
}
