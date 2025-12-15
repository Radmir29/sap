import { RouterProvider } from 'react-router'
import { router } from '../router.js'

import './App.css'

function App() {

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
