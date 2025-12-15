import React, { useEffect, useState } from 'react'
import CategoriesApi from '../../api/CategoriesApi'
import QuestionApi from '../../api/QuestionApi'
import Tokens from '../../utils/tokens'

function QuestionCard({question, setQuestions}) {
  const [categories, setCategories] = useState([])
  const [isShow, setIsShow] = useState(false)
  const [error, setError] = useState(null)
  
  useEffect(() => {
    CategoriesApi.get().then(data => setCategories(data))
  }, [])

  const deleteHandler = async() => {
    setIsShow(false)
    const isDelete = await QuestionApi.delete(question.id, Tokens.getAccess())

    if (!isDelete) {
      setError('Удаление не удалось')
      return;
    }

    setQuestions(prev => prev.filter(el => el.id !== question.id))
  }

  const updateHandler = () => setIsShow(prev => !prev)

  const onSubmitHandler = async(e) => {
    e.preventDefaullt()

    
  }

  return (
    <div>
      {error && <h3>{error}</h3>}
      <h2>{question.text}</h2>
      <h3>{question.options.join(' | ')}</h3>
      <p>{question.topic.name}</p>

      <button onClick={deleteHandler}>Delete Card</button>
      <button onClick={updateHandler}>Update Card</button>

      {isShow && (
        <>
          {error && <h3>{error}</h3>}
          <form onSubmit={onSubmitHandler}>

          </form>        
        </>

      )}
    </div>
  )
}

export default QuestionCard