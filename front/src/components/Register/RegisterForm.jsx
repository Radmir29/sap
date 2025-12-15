import React, { useState } from 'react'
import AuthApi from '../../api/AuthApi'
import { useNavigate } from 'react-router'


function RegisterForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rpassword, setRpassword] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const onSubmitHandler = async(e) => {
    e.preventDefault()

    if (name.trim() === '' | email.trim() === '' | password.trim() === '' | rpassword.trim() === '') {
      setError('Некоторые поля пустые!')
      return;
    }

    if (password !== rpassword) {
      setError('Пароли не совпадают!')
      return;
    }

    const data = await AuthApi.registration({
      username: name,
      email: email,
      password: password
    })

    // if (data.errors | data.error) {     Напишите сами логику принятия ошибок с реквеста, мне лень(
    //   return;
    // }

    setError(null)
    setName('')
    setEmail('')
    setPassword('')
    setRpassword('')
    navigate('/auth')
  } 

  return (
    <>
      {error && <h3>{error}</h3>}
      <form onSubmit={onSubmitHandler}>

        <label>Name
          <input type="text" name="name" value={name} onChange={e => setName(e.target.value)} />
        </label>

        <label>Email
          <input type="email" autoComplete="username"  name="email" value={email} onChange={e => setEmail(e.target.value)} />
        </label>

        <label>Password
          <input type="password" autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} />
        </label>

        <label>Repeat Password
          <input type="password" autoComplete="new-password" value={rpassword} onChange={e => setRpassword(e.target.value)} />
        </label>
        
        <button type="submit">Submit</button>
      </form>    
    </>

  )
}

export default RegisterForm