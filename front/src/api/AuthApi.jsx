export default class AuthApi {
  static URL = import.meta.env.VITE_URL + '/auth'

  static async registration(user) {
    const res = await fetch(AuthApi.URL + '/register', {
      method: 'POST',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify(user)
    })

    return await res.json()
  }

  static async authorithaion(user) {
    const res = await fetch(AuthApi.URL + '/login', {
      method: 'POST',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify(user)
    })
    return await res.json()
  }

  static async refresh() {
    // я честно хз что тут, но наверное PUT и замена пользователя 
  }

  static async logout(token) {
    const res = await fetch(AuthApi.URL + '/logout', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    })
    return res.status === 200 ? true : false
  }

}