import React, {useState} from 'react'
import { useNavigate } from 'react-router'
import AuthApi from '../../api/AuthApi'
import Tokens from '../../utils/tokens'

function AuthForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const onSubmitHandler = async(e) => {
    e.preventDefault()

    if (email.trim() === '' | password.trim() === '') {
      setError('Некоторые поля пустые!')
      return;
    }

    const data = await AuthApi.authorithaion({
      email: email,
      password: password
    })

    // if (data.errors) {     Напишите сами логику принятия ошибок с реквеста, мне лень(
    //   setError('')
    // }

    setError(null)
    setEmail('')
    setPassword('')

    data.accessToken && Tokens.setAccess(data.accessToken)
    data.refreshToken && Tokens.setRefresh(data.refreshToken)
    data.user && Tokens.setUser(data.user)
    navigate('/question')
  } 

  return (
    <>
      {error && <h3>{error}</h3>}
      <form onSubmit={onSubmitHandler}>

        <label>Email
          <input type="email" autoComplete="username" name="email" value={email} onChange={e => setEmail(e.target.value)} />
        </label>

        <label>Password
          <input type="password" autoComplete="new-password" name="password" value={password} onChange={e => setPassword(e.target.value)} />
        </label>
        
        <button type="submit">Submit</button>
      </form>    
    </>
  )
}

export default AuthForm