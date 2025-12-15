import React from 'react'
import NavBar from './NavBar/NavBar'
import { Outlet } from 'react-router'

function Layout() {
  return (
    <div>
      <NavBar />
      
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default Layout