import React, { createContext, useContext, useState, useEffect } from 'react'
import jwtDecode from 'jwt-decode'
import api from '../lib/api'

const AuthContext = createContext()

export function AuthProvider({ children }){
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(()=> localStorage.getItem('token'))

  useEffect(()=>{
    if(token){
      try{
        const decoded = jwtDecode(token)
        setUser({ id: decoded.sub, email: decoded.email, role: decoded.role })
        api.setToken(token)
      }catch(err){
        console.error('Invalid token', err)
        logout()
      }
    }
  }, [token])

  function login(token){
    localStorage.setItem('token', token)
    setToken(token)
  }
  function logout(){
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
    api.setToken(null)
  }

  return <AuthContext.Provider value={{ user, token, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth(){ return useContext(AuthContext) }
