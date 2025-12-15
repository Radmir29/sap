import { createBrowserRouter } from 'react-router'
import Layout from './Layout/Layout'
import HomePage from '../pages/HomePage/HomePage'
import RegisterPage from '../pages/RegisterPage/RegisterPage'
import AuthPage from '../pages/AuthPage/AuthPage'
import QuestionPage from '../pages/QuestionPage/QuestionPage'
import CategoriesPage from '../pages/CategoriesPage/CategoriesPage'
import NotFoundPage from '../pages/NotFoundPage/NotFoundPage'

export const router = createBrowserRouter([
  {
    Component: Layout,
    path: '/',
    children: [
      {
        Component: HomePage,
        path: '/'
      },
      {
        Component: RegisterPage,
        path: '/register'
      },
      {
        Component: AuthPage,
        path: '/auth'
      },
      {
        Component: QuestionPage,
        path: '/question'
      },
      {
        Component: CategoriesPage,
        path: '/categories'
      },
      {
        Component: NotFoundPage,
        path: '*'
      },
    ]
  }
])