export default class Tokens {
  
  static setAccess(token) {
    localStorage.setItem('tokenAccess', token)
    return token
  }
  
  static getAccess() {
    return localStorage.getItem('tokenAccess')
  }
  
  static setRefresh(token) {
    localStorage.setItem('tokenRefresh', token)
    return token
  }
  
  static getRefresh() {
    return localStorage.getItem('tokenRefresh')
  }

  static setUser(user) {
    localStorage.setItem('stats', JSON.stringify(user))
    return JSON.stringify(user)
  }

  static getUser() {
    return JSON.parse(localStorage.getItem('stats'))
  }

  static clearUser() {
    localStorage.clear()
    return true;
  }
}