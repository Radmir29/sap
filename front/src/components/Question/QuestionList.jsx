import React, { useEffect, useState } from 'react'
import QuestionApi from '../../api/QuestionApi'
import QuestionCard from './QuestionCard'

function QuestionList() {
  const [questions, setQuestions] = useState([])

  useEffect(() => {
    QuestionApi.get().then(data => setQuestions(data))
    QuestionApi.get().then(data => console.log(data))
  }, [])

  return (
    <div>

      {questions ? (
        <div>
          {questions.map(question => (
            <QuestionCard key={question.id} question={question} setQuestions={setQuestions} />
          ))}
        </div>        
      ) : (
        <div>
          <h2>Opps..Card's count is zero</h2>
        </div>
      )}

    </div>
  )
}

export default QuestionList