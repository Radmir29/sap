export default class CategoriesApi {
  static URL = import.meta.env.VITE_URL + '/topics'

  static async get() {
    const res = await fetch(CategoriesApi.URL)
    return await res.json()
  }

  static async create(category, token) {
    const res = await fetch(CategoriesApi.URL, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(category)
    })
    return await res.json()
  }

  static async update(category, id, token) {
    const res = await fetch(CategoriesApi.URL + `/${id}`, {
      method: 'PUT',
      headers: {
        'content-type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(category)
    })
    return await res.json()
  }

  static async delete(id, token) {
    const res = await fetch(CategoriesApi.URL + `/${id}`, {
      method: 'DELETE',
      headers: {
        'content-type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    })
    return res.status === 200 ? true : false
  }
}