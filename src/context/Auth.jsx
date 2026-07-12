import { createContext, useContext, useState , useEffect } from 'react'

const Auth = createContext()
const AuthContext = ({children}) => {
    const [isAuth , setIsAuth] = useState(false)
    const [user , setUser] = useState({})
     useEffect(()=>{
               const user = JSON.parse(localStorage.getItem("user"))
               if(user){
                 setIsAuth(true)}
                setUser(user)
      },[])
      const handleLogout = () => {
        setIsAuth(false)
        setUser({})
        localStorage.removeItem("user")
      }
  return (
    <Auth.Provider value={{isAuth , setIsAuth , user , setUser , handleLogout}}>
      {children}
    </Auth.Provider>
  )
}

export default AuthContext

// export const useAuthContext = () => {return useContext(Auth)}
export const useAuthContext = () => useContext(Auth)