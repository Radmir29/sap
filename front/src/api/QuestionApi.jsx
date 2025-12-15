export default class QuestionApi {
  static URL = import.meta.env.VITE_URL + '/questions'

  static async get() {
    const res = await fetch(QuestionApi.URL)
    return await res.json()
  }

  static async create(question, token) {
    const res = await fetch(QuestionApi.URL, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(question)
    })
    return await res.json()
  }

  static async update(question, id, token) {
    const res = await fetch(QuestionApi.URL + `/${id}`, {
      method: 'PUT',
      headers: {
        'content-type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(question)
    })
    return await res.json()
  }

  static async delete(id, token) {
    const res = await fetch(QuestionApi.URL + `/${id}`, {
      method: 'DELETE',
      headers: {
        'content-type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    })
    return res.status === 200 ? true : false
  }
}