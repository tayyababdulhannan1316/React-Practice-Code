import { createContext, useContext, useState } from 'react'

const Auth = createContext()
const AuthContext = ({children}) => {
    const [isAuth , setIsAuth] = useState(false)
  return (
    <Auth.Provider value={{isAuth , setIsAuth}}>
      {children}
    </Auth.Provider>
  )
}

export default AuthContext

// export const useAuthContext = () => {return useContext(Auth)}
export const useAuthContext = () => useContext(Auth)