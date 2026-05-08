import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { Welcome } from '../feature/welcome/pages/welcome'
import { Login } from '../feature/auth/page/login'

export const RouterApp = () => {
  return (
    <Routes>
      <Route path='/' element={<Welcome />} />
      <Route path='/login' element={<Login />} />
    </Routes>
  )
}
