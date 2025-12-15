import { Link, useNavigate } from 'react-router'
import Tokens from '../../../utils/tokens'
import AuthApi from '../../../api/AuthApi'

import styles from './index.module.css'

function NavBar() {
  const user = Tokens.getUser()
  const navigate = useNavigate()

  const logOutHandler = async() => {
    const data = await AuthApi.logout(Tokens.getAccess())
    if (!data) return;

    Tokens.clearUser()
    navigate('/')
  }

  return (
    <nav className={styles.nav}>
      <h3>Hello, {user ? user.username : 'guest'}!</h3>
      <Link to={'/'}>Home</Link>

      <Link to={'/question'}>Questions</Link>

      {user ? (
        <>
          <Link to={'/auth'}>Log In At Another Accaunt</Link>        
          <button onClick={logOutHandler}>Log Out</button>
        </>
      ) : (
        <>
          <Link to={'/register'}>Sing In</Link>
          <Link to={'/auth'}>Log In</Link>
        </>
      )}
    </nav>
  )
}

export default NavBar